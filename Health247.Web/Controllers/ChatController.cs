using Core.Database;
using Health247.Web.Extensions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Health247.Web.Controllers;

[ApiController, Authorize, Route("api/chat")]
public class ChatController(ChatService chat, AppDbContext db) : ControllerBase
{
    [HttpPost, RequestSizeLimit(12_000_000)]
    public async Task<IActionResult> Post([FromForm] string message, [FromForm] string? context, [FromForm] string? history, IFormFile? file)
    {
        if (!await db.FlagAsync("AIEnabled")) return StatusCode(503, "Quản trị viên đã tạm tắt trợ lý AI.");
        var (status, text) = await chat.AskAsync(message, context, history, file);
        // chỉ ghi lượt dùng, không ghi nội dung
        await db.AuditAsync(User.Identity?.Name, status == 200 ? "ai.chat" : "ai.error", status == 200 ? (file != null ? "kèm tệp" : "văn bản") : status.ToString());
        return status == 200 ? Ok(new { text }) : StatusCode(status, text);
    }
}
