using System.Text.Json;
using System.Text.RegularExpressions;
using Core.Database;
using Core.Database.Models;
using Health247.Web.Areas.Admin.Attributes;
using Health247.Web.Extensions;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Health247.Web.Areas.Admin.Controllers;

[Area("Admin"), AdminOnly]
public class SettingsController(AppDbContext db, UserManager<User> users) : Controller
{
    static readonly string[] Tabs = ["general", "appearance", "noti", "backup"];
    // Chỉ các khóa này được lưu / khôi phục từ tệp sao lưu
    static readonly Dictionary<string, string> Allowed = new()
    {
        ["AllowRegistration"] = "^[01]$",
        ["AIEnabled"] = "^[01]$",
        ["UI.Mode"] = "^(light|dark|auto)$",
        ["UI.Color"] = "^#[0-9a-fA-F]{6}$",
        ["UI.Bg"] = "^(default|gradient|plain|image)$",
        ["UI.Menu"] = "^(wide|mini)$",
        ["UI.Rounded"] = "^[01]$",
        ["UI.Transition"] = "^[01]$",
        ["UI.LoginBg"] = "^[01]$",
        ["Noti.Login"] = "^[01]$",
        ["Noti.Ai"] = "^[01]$"
    };

    public async Task<IActionResult> Index(string? tab)
    {
        ViewData["Tab"] = Tabs.Contains(tab) ? tab : "general";
        var since = DateTime.UtcNow.AddDays(-1);
        ViewBag.Users = await users.Users.CountAsync();
        ViewBag.Fails = await db.Logs.CountAsync(l => l.At >= since && l.Action == "login.fail");
        ViewBag.Chats = await db.Conversations.CountAsync();
        ViewBag.Docs = await db.Documents.CountAsync();
        ViewBag.Cats = await db.Categories.CountAsync();
        ViewBag.Alerts = await db.Logs.AsNoTracking().Where(l => l.Action == "login.fail" || l.Action == "ai.error").OrderByDescending(l => l.At).Take(8).ToListAsync();
        ViewBag.AiErrors = await db.Logs.CountAsync(l => l.At >= since && l.Action == "ai.error");
        ViewBag.History = await db.Logs.AsNoTracking().Where(l => l.Action == "admin.backup" || l.Action == "admin.restore").OrderByDescending(l => l.At).Take(8).ToListAsync();
        return View(await db.Settings.AsNoTracking().ToDictionaryAsync(s => s.Key, s => s.Value));
    }

    [HttpPost, ValidateAntiForgeryToken]
    public async Task<IActionResult> Index(bool reg, bool ai, string? mode, string? color, string? bg, string? menu,
        bool rounded, bool transition, bool loginBg, bool notiLogin, bool notiAi, bool reset, string? tab)
    {
        static string B(bool v) => v ? "1" : "0";
        if (reset)
        {
            db.Settings.RemoveRange(db.Settings.Where(s => s.Key.StartsWith("UI.") || s.Key.StartsWith("Noti.")));
            await db.SaveChangesAsync();
        }
        else
        {
            await Put(new()
            {
                ["AllowRegistration"] = B(reg),
                ["AIEnabled"] = B(ai),
                ["UI.Mode"] = mode,
                ["UI.Color"] = color,
                ["UI.Bg"] = bg,
                ["UI.Menu"] = menu,
                ["UI.Rounded"] = B(rounded),
                ["UI.Transition"] = B(transition),
                ["UI.LoginBg"] = B(loginBg),
                ["Noti.Login"] = B(notiLogin),
                ["Noti.Ai"] = B(notiAi)
            });
        }
        await db.AuditAsync(User.Identity?.Name, "admin.settings", reset ? "reset" : $"registration={reg}, ai={ai}");
        TempData["Msg"] = reset ? "Đã khôi phục giao diện mặc định." : "Đã lưu cài đặt.";
        return RedirectToAction(nameof(Index), new { tab });
    }

    // Tải bản sao lưu cấu hình và danh mục (không chứa dữ liệu cá nhân)
    public async Task<IActionResult> Export()
    {
        var data = new BackupFile(
            await db.Settings.AsNoTracking().ToDictionaryAsync(s => s.Key, s => s.Value),
            await db.Categories.AsNoTracking().ToListAsync());
        await db.AuditAsync(User.Identity?.Name, "admin.backup");
        return File(JsonSerializer.SerializeToUtf8Bytes(data, new JsonSerializerOptions { WriteIndented = true }),
            "application/json", $"health247-cauhinh-{DateTime.Now:yyyyMMdd-HHmm}.json");
    }

    [HttpPost, ValidateAntiForgeryToken]
    public async Task<IActionResult> Restore(IFormFile? file)
    {
        TempData["Msg"] = "Tệp sao lưu không hợp lệ.";
        if (file is { Length: > 0 and < 1_000_000 })
        {
            try
            {
                await using var stream = file.OpenReadStream();
                var data = await JsonSerializer.DeserializeAsync<BackupFile>(stream);
                if (data?.Settings is { Count: > 0 })
                {
                    await Put(data.Settings.ToDictionary(x => x.Key, x => (string?)x.Value));
                    await db.AuditAsync(User.Identity?.Name, "admin.restore");
                    TempData["Msg"] = "Đã khôi phục cấu hình từ tệp sao lưu.";
                }
            }
            catch (JsonException) { }
        }
        return RedirectToAction(nameof(Index), new { tab = "backup" });
    }

    async Task Put(Dictionary<string, string?> values)
    {
        foreach (var (key, value) in values)
        {
            if (value == null || !Allowed.TryGetValue(key, out var rule) || !Regex.IsMatch(value, rule)) continue;
            var s = await db.Settings.FindAsync(key);
            if (s == null) db.Settings.Add(new SystemSetting { Key = key, Value = value }); else s.Value = value;
        }
        await db.SaveChangesAsync();
    }

    public record BackupFile(Dictionary<string, string> Settings, List<Category> Categories);
}
