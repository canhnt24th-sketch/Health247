using Core.Database;
using Health247.Web.Areas.Admin.Attributes;
using Health247.Web.Areas.Admin.Extensions;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Health247.Web.Areas.Admin.Controllers;

[Area("Admin"), AdminOnly]
public class LogsController(AppDbContext db) : Controller
{
    public async Task<IActionResult> Index(string? q, int page = 1)
    {
        var qs = db.Logs.AsQueryable();
        if (!string.IsNullOrWhiteSpace(q)) qs = qs.Where(l => l.Action.Contains(q) || l.UserEmail.Contains(q) || l.Detail.Contains(q));
        ViewBag.Total = await qs.CountAsync(); ViewBag.Page = page; ViewBag.Q = q;
        var mix = await qs.GroupBy(l => l.Action)
    .Select(g => new { k = g.Key, n = g.Count() })
    .OrderByDescending(x => x.n).ToListAsync();
        ViewBag.Mix = System.Text.Json.JsonSerializer.Serialize(mix);

        var now = DateTime.UtcNow;
        var start = new DateTime(now.Year, now.Month, now.Day, now.Hour, 0, 0, DateTimeKind.Utc).AddHours(-23);
        var times = await qs.Where(l => l.At >= start).Select(l => l.At).ToListAsync();
        var hours = Enumerable.Range(0, 24).Select(i => start.AddHours(i)).ToList();
        ViewBag.Hours = System.Text.Json.JsonSerializer.Serialize(hours.Select(h => h.ToString("HH:00")));
        ViewBag.HourData = System.Text.Json.JsonSerializer.Serialize(
            hours.Select(h => times.Count(t => t >= h && t < h.AddHours(1))));
        return View(await qs.OrderByDescending(l => l.Id).Page(page, 50).ToListAsync());
    }
}
