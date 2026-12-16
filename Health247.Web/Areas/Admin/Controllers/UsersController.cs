using Core.Database;
using Core.Database.Models;
using Health247.Web.Areas.Admin.Attributes;
using Health247.Web.Areas.Admin.Extensions;
using Health247.Web.Areas.Admin.Models;
using Health247.Web.Extensions;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Health247.Web.Areas.Admin.Controllers;

[Area("Admin"), AdminOnly]
public class UsersController(AppDbContext db, UserManager<User> users) : Controller
{
    public async Task<IActionResult> Index(string? q, int page = 1)
    {
        var qs = users.Users.AsQueryable();
        if (!string.IsNullOrWhiteSpace(q)) qs = qs.Where(u => u.Email!.Contains(q) || (u.DisplayName ?? "").Contains(q));
        ViewBag.Total = await qs.CountAsync(); ViewBag.Page = page; ViewBag.Q = q;
        var list = await qs.OrderByDescending(u => u.CreatedAt).Page(page, 20).ToListAsync();
        var rows = new List<UserRow>();
        foreach (var u in list) rows.Add(new UserRow(u, await users.IsInRoleAsync(u, "Admin")));
        return View(rows);
    }

    [HttpPost, ValidateAntiForgeryToken]
    public async Task<IActionResult> Act(string id, string act)
    {
        var u = await users.FindByIdAsync(id);
        var me = await users.GetUserAsync(User);
        if (u == null || me == null || u.Id == me.Id) { TempData["Msg"] = "Không thể thao tác trên chính tài khoản của bạn."; return RedirectToAction(nameof(Index)); }
        switch (act)
        {
            case "lock": await users.SetLockoutEnabledAsync(u, true); await users.SetLockoutEndDateAsync(u, DateTimeOffset.MaxValue); break;
            case "unlock": await users.SetLockoutEndDateAsync(u, null); await users.ResetAccessFailedCountAsync(u); break;
            case "admin": await users.AddToRoleAsync(u, "Admin"); break;
            case "user": await users.RemoveFromRoleAsync(u, "Admin"); break;
            case "delete": await users.DeleteAsync(u); break;
        }
        await db.AuditAsync(me.Email, "admin." + act, u.Email ?? "");
        return RedirectToAction(nameof(Index));
    }
}
