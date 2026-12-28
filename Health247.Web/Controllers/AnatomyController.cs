using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text.Json;
using Core.Database;
using Health247.Web.Extensions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Health247.Web.Controllers;

// Chatbot riêng cho mục Khám phá, gọi Groq; khóa chỉ nằm ở server
[ApiController, Authorize, Route("api/anatomy")]
public class AnatomyController(IHttpClientFactory http, IConfiguration cfg, AppDbContext db) : ControllerBase
{
    public record Turn(string Role, string Content);
    public record Ask(string Message, List<Turn>? History);

    const string Sys = "Bạn là Anatomy AI, trợ lý giải phẫu của Health247. Chỉ trả lời về cơ thể người, giải phẫu, sinh lý và kiến thức sức khỏe liên quan; câu hỏi khác thì từ chối ngắn gọn. Trả lời tiếng Việt, tối đa khoảng 200 từ, gạch đầu dòng khi cần, không dùng bảng. Trả lời đúng trọng tâm câu hỏi MỚI NHẤT; các lượt trước chỉ để hiểu ngữ cảnh, không lặp lại câu trả lời cũ. Nếu câu hỏi không rõ thì hỏi lại một câu ngắn. Dùng tiếng Việt tự nhiên, đúng thuật ngữ y khoa. Không chẩn đoán, không kê đơn. Chỉ khuyên đi khám hoặc gọi 115 khi người dùng đang mô tả triệu chứng của chính họ hoặc người khác (dấu hiệu nguy hiểm thì bảo gọi 115 ngay); câu hỏi kiến thức thông thường thì KHÔNG thêm lời cảnh báo."
        + " Giao diện có mô hình 3D và bạn điều khiển được nó. Khi người dùng muốn xem, mở, chuyển đến hoặc hỏi về một hệ hay cơ quan, thêm ở CUỐI câu trả lời đúng một thẻ [[XEM:ma|Tên cơ quan]] (chỉ cả hệ thì [[XEM:ma]]). Không nói rằng bạn không thể điều khiển. Mã và tên hợp lệ: all; xuong: Hộp sọ, Cột sống, Xương sườn, Xương chậu, Xương tay, Xương đùi, Xương cẳng chân, Xương bàn chân; co: Cơ ngực, Cơ delta, Cơ nhị đầu, Cơ bụng, Cơ tứ đầu đùi, Cơ bắp chân; tuanhoan: Tim, Động mạch, Tĩnh mạch, Mạch cảnh; hohap: Phổi, Khí quản, Phế quản, Cơ hoành; tieuhoa: Thực quản, Gan, Dạ dày, Ruột non, Ruột già; tietnieu: Thận, Niệu quản, Bàng quang; thankinh: Não, Tủy sống, Dây thần kinh; noitiet: Tuyến yên, Tuyến tụy, Tuyến thượng thận; sinhsan: Tinh hoàn, Mào tinh, Ống dẫn tinh, Tuyến tiền liệt, Dương vật. Mô hình là cơ thể nam: nếu hỏi buồng trứng, tử cung thì giải thích bằng lời, nói rõ mô hình chưa có và không thêm thẻ.";

    [HttpPost]
    public async Task<IActionResult> Post([FromBody] Ask ask)
    {
        if (!await db.FlagAsync("AIEnabled")) return StatusCode(503, "Quản trị viên đã tạm tắt trợ lý AI.");
        var key = cfg["Groq:ApiKey"];
        if (string.IsNullOrWhiteSpace(key)) return StatusCode(503, "Chưa cấu hình Groq:ApiKey.");
        if (string.IsNullOrWhiteSpace(ask.Message) || ask.Message.Length > 1000)
            return BadRequest("Câu hỏi trống hoặc dài quá 1000 ký tự.");

        var messages = new List<object> { new { role = "system", content = Sys } };
        foreach (var h in (ask.History ?? []).TakeLast(6))
            messages.Add(new
            {
                role = h.Role == "assistant" ? "assistant" : "user",
                content = h.Content.Length > 1500 ? h.Content[..1500] : h.Content
            });
        messages.Add(new { role = "user", content = ask.Message });

        using var req = new HttpRequestMessage(HttpMethod.Post, "https://api.groq.com/openai/v1/chat/completions");
        req.Headers.Authorization = new AuthenticationHeaderValue("Bearer", key);
        req.Content = JsonContent.Create(new
        {
            model = cfg["Groq:Model"] ?? "openai/gpt-oss-120b",
            messages,
            max_completion_tokens = 1500,
            reasoning_effort = "low",
            include_reasoning = false
        });

        try
        {
            using var res = await http.CreateClient().SendAsync(req);
            if ((int)res.StatusCode == 429) return StatusCode(429, "Đã chạm giới hạn miễn phí của Groq, hãy thử lại sau ít phút.");
            if (!res.IsSuccessStatusCode) return StatusCode(502, "Groq trả lỗi: " + (int)res.StatusCode);
            using var doc = JsonDocument.Parse(await res.Content.ReadAsStringAsync());
            var text = doc.RootElement.GetProperty("choices")[0].GetProperty("message").GetProperty("content").GetString();
            await db.AuditAsync(User.Identity?.Name, "ai.chat", "giải phẫu");
            return Ok(new { text });
        }
        catch (Exception e) when (e is HttpRequestException or TaskCanceledException)
        {
            return StatusCode(502, "Không kết nối được Groq.");
        }
    }
}