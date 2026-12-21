using Health247.Web.Areas.Admin.Attributes;
using Health247.Web.Areas.Admin.Data;
using Microsoft.AspNetCore.Mvc;

namespace Health247.Web.Areas.Admin.Controllers;

[Area("Admin"), AdminOnly]
public class DashboardController(AdminStats stats) : Controller
{
    public async Task<IActionResult> Index(DateTime? from, DateTime? to) =>
        View(await stats.DashboardAsync(from, to));
}
