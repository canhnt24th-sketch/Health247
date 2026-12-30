using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Health247.Web.Controllers;

// Trả font Times New Roman của Windows cho chức năng xuất PDF
[Authorize]
public class WinFontController : Controller
{
    [HttpGet("/winfont/{name}")]
    public IActionResult Get(string name)
    {
        if (name is not ("times.ttf" or "timesbd.ttf" or "timesi.ttf")) return NotFound();
        var path = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Fonts), name);
        return System.IO.File.Exists(path) ? PhysicalFile(path, "font/ttf") : NotFound();
    }
}