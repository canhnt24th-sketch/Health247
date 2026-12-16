using Core.Database;
using Core.Database.Models;
using Health247.Web.Areas.Admin.Attributes;
using Health247.Web.Extensions;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Health247.Web.Areas.Admin.Controllers;

[Area("Admin"), AdminOnly]
public class CategoriesController(AppDbContext db) : Controller
{
    public async Task<IActionResult> Index() => View(await db.Categories.OrderBy(c => c.Kind).ThenBy(c => c.Id).ToListAsync());

    [HttpPost, ValidateAntiForgeryToken]
    public async Task<IActionResult> Add(string? name)
    {
        name = name?.Replace(",", " ").Trim();   // dấu phẩy dùng để ghép danh sách ở giao diện
        if (!string.IsNullOrEmpty(name) && !await db.Categories.AnyAsync(c => c.Kind == "RecordType" && c.Name == name))
        {
            db.Categories.Add(new Category { Kind = "RecordType", Name = name });
            await db.SaveChangesAsync();
            await db.AuditAsync(User.Identity?.Name, "admin.category.add", name);
        }
        return RedirectToAction(nameof(Index));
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
        return RedirectToAction(nameof(Index));
    }
}
