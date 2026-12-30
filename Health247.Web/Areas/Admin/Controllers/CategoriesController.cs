using Core.Database;
using Core.Database.Models;
using Health247.Web.Areas.Admin.Attributes;
using Health247.Web.Areas.Admin.Extensions;
using Health247.Web.Extensions;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Health247.Web.Areas.Admin.Controllers;

[Area("Admin"), AdminOnly]
public class CategoriesController(AppDbContext db) : Controller
{
    const int Size = 10;

    // 3 nhóm danh mục; giá trị lạ thì về loại hồ sơ
    static string Norm(string? kind) => kind is "Disease" or "Drug" ? kind : "RecordType";

    IActionResult Back(string kind) => RedirectToAction(nameof(Index), new { kind = kind == "RecordType" ? null : kind });

    public async Task<IActionResult> Index(string? kind, string? q, int page = 1)
    {
        var k = Norm(kind);
        var qs = db.Categories.Where(c => c.Kind == k);
        ViewBag.Total = await qs.CountAsync();
        ViewBag.On = await qs.CountAsync(c => c.Active);
        q = q?.Trim();
        if (!string.IsNullOrEmpty(q)) qs = qs.Where(c => c.Name.Contains(q));
        var found = await qs.CountAsync();
        var pages = Math.Max(1, (found + Size - 1) / Size);
        page = Math.Clamp(page, 1, pages);
        ViewBag.Kind = k; ViewBag.Q = q; ViewBag.Found = found; ViewBag.Page = page; ViewBag.Pages = pages; ViewBag.Size = Size;
        return View(await qs.OrderBy(c => c.Id).Page(page, Size).ToListAsync());
    }

    [HttpPost, ValidateAntiForgeryToken]
    public async Task<IActionResult> Add(string? name, string? kind)
    {
        var k = Norm(kind);
        name = name?.Replace(",", " ").Trim();   // dấu phẩy dùng để ghép danh sách ở giao diện
        if (!string.IsNullOrEmpty(name) && !await db.Categories.AnyAsync(c => c.Kind == k && c.Name == name))
        {
            db.Categories.Add(new Category { Kind = k, Name = name });
            await db.SaveChangesAsync();
            await db.AuditAsync(User.Identity?.Name, "admin.category.add", name);
        }
        else if (!string.IsNullOrEmpty(name)) TempData["Msg"] = $"\"{name}\" đã có trong danh mục.";
        return Back(k);
    }

    [HttpPost, ValidateAntiForgeryToken]
    public async Task<IActionResult> Edit(int id, string? name)
    {
        var c = await db.Categories.FindAsync(id);
        if (c == null) return Back("RecordType");
        name = name?.Replace(",", " ").Trim();
        if (string.IsNullOrEmpty(name) || name == c.Name) return Back(c.Kind);
        if (await db.Categories.AnyAsync(x => x.Id != id && x.Kind == c.Kind && x.Name == name))
        {
            TempData["Msg"] = $"\"{name}\" đã có trong danh mục.";
            return Back(c.Kind);
        }
        var old = c.Name;
        c.Name = name;
        // Hồ sơ lưu loại theo tên nên đổi tên luôn cả hồ sơ cũ, tránh lệch thống kê
        if (c.Kind == "RecordType")
            foreach (var d in await db.Documents.Where(d => d.Type == old).ToListAsync()) d.Type = name;
        await db.SaveChangesAsync();
        await db.AuditAsync(User.Identity?.Name, "admin.category.edit", $"{old} → {name}");
        return Back(c.Kind);
    }

    [HttpPost, ValidateAntiForgeryToken]
    public async Task<IActionResult> Act(int id, string act)
    {
        var c = await db.Categories.FindAsync(id);
        if (c != null)
        {
            if (act == "del") db.Categories.Remove(c); else c.Active = !c.Active;
            await db.SaveChangesAsync();
            await db.AuditAsync(User.Identity?.Name, "admin.category." + act, c.Name);
        }
        return Back(c?.Kind ?? "RecordType");
    }
}
