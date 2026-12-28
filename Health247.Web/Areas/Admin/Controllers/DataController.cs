using Health247.Web.Areas.Admin.Attributes;
using Health247.Web.Areas.Admin.Data;
using Microsoft.AspNetCore.Mvc;

namespace Health247.Web.Areas.Admin.Controllers;

[Area("Admin"), AdminOnly]
public class DataController(AdminStats stats) : Controller
{
    public async Task<IActionResult> Index()
    {
        ViewBag.TypeRows = await stats.TypeRowsAsync();
        ViewBag.Mix = await stats.DataMixAsync();
        ViewBag.Ai7 = await stats.Ai7Async();
        return View(await stats.UsageRowsAsync());
    }
}
