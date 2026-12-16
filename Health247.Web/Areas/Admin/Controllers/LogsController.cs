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
        return View(await qs.OrderByDescending(l => l.Id).Page(page, 50).ToListAsync());
    }
}
