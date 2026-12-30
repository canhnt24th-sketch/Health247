using Core.Database;
using Core.Database.Models;
using Health247.Web.Areas.Admin.Attributes;
using Health247.Web.Extensions;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Health247.Web.Areas.Admin.Controllers;

public record PermissionVm(int Total, IList<User> Admins, List<User> Locked, List<AuditLog> Fails,
    string[] Days, int[] Ok, int[] Fail);

[Area("Admin"), AdminOnly]
public class PermissionsController(AppDbContext db, UserManager<User> users) : Controller
{
    public async Task<IActionResult> Index()
    {
        var from = DateTime.Today.AddDays(-6);
        var fromUtc = from.ToUniversalTime();
        var logs = await db.Logs.AsNoTracking()
            .Where(l => l.At >= fromUtc && (l.Action == "login" || l.Action == "login.fail"))
            .Select(l => new { l.At, l.Action }).ToListAsync();
        var days = Enumerable.Range(0, 7).Select(i => from.AddDays(i)).ToArray();
        int[] Count(string action) => days.Select(d => logs.Count(l => l.Action == action
            && DateTime.SpecifyKind(l.At, DateTimeKind.Utc).ToLocalTime().Date == d)).ToArray();

        return View(new PermissionVm(
            await users.Users.CountAsync(),
            await users.GetUsersInRoleAsync("Admin"),
            await users.Users.Where(u => u.LockoutEnd > DateTimeOffset.UtcNow).ToListAsync(),
            await db.Logs.AsNoTracking().Where(l => l.Action == "login.fail").OrderByDescending(l => l.At).Take(8).ToListAsync(),
            days.Select(d => d.ToString("dd/MM")).ToArray(), Count("login"), Count("login.fail")));
    }

    [HttpPost, ValidateAntiForgeryToken]
    public async Task<IActionResult> Unlock(string id)
    {
        var u = await users.FindByIdAsync(id);
        if (u != null)
        {
            await users.SetLockoutEndDateAsync(u, null);
            await users.ResetAccessFailedCountAsync(u);
            await db.AuditAsync(User.Identity?.Name, "admin.unlock", u.Email ?? "");
            TempData["Msg"] = $"Đã mở khóa {u.Email}.";
        }
        return RedirectToAction(nameof(Index));
    }
}