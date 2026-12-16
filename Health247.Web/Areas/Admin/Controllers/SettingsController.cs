using Core.Database;
using Core.Database.Models;
using Health247.Web.Areas.Admin.Attributes;
using Health247.Web.Extensions;
using Microsoft.AspNetCore.Mvc;

namespace Health247.Web.Areas.Admin.Controllers;

[Area("Admin"), AdminOnly]
public class SettingsController(AppDbContext db) : Controller
{
    public async Task<IActionResult> Index()
    {
        ViewBag.Reg = await db.FlagAsync("AllowRegistration");
        ViewBag.Ai = await db.FlagAsync("AIEnabled");
        return View();
    }

    [HttpPost, ValidateAntiForgeryToken]
    public async Task<IActionResult> Index(bool reg, bool ai)
    {
        await Put("AllowRegistration", reg); await Put("AIEnabled", ai);
        await db.AuditAsync(User.Identity?.Name, "admin.settings", $"registration={reg}, ai={ai}");
        TempData["Msg"] = "Đã lưu cài đặt.";
        return RedirectToAction(nameof(Index));
    }

    async Task Put(string key, bool on)
    {
        var s = await db.Settings.FindAsync(key);
        if (s == null) db.Settings.Add(new SystemSetting { Key = key, Value = on ? "1" : "0" }); else s.Value = on ? "1" : "0";
        await db.SaveChangesAsync();
    }
}
