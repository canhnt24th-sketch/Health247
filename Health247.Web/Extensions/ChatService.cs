using System.Text;
using System.Text.Json.Nodes;

namespace Health247.Web.Extensions;

// Gọi Anthropic API (đọc PDF/ảnh); khóa API chỉ nằm ở server
public class ChatService(IHttpClientFactory http, IConfiguration cfg)
{
    const string Sys = """
        Bạn là Health247 AI, trợ lý sức khỏe cá nhân. Trả lời MỌI câu hỏi của người dùng bằng tiếng Việt, rõ ràng, dùng Markdown (tiêu đề ##, bảng, danh sách) khi phù hợp. Tuân theo kieuTraLoi trong dữ liệu (Ngắn gọn hoặc Chi tiết). Luôn đối chiếu với DỮ LIỆU NGƯỜI DÙNG (hồ sơ cá nhân, hồ sơ bệnh án, chỉ số, lịch sử điều trị, nhắc lịch, lời khuyên) khi liên quan. Không chẩn đoán chắc chắn, không kê đơn, không yêu cầu đổi hay ngừng thuốc; chỉ dùng khoảng tham chiếu có trong tài liệu hoặc nguồn rõ ràng; với dấu hiệu nghiêm trọng hãy khuyên đi khám. Nếu đọc được chỉ số mới từ tài liệu hoặc tin nhắn, thêm ở CUỐI câu trả lời đúng một dòng <data>JSON</data> dạng {"m":[{"k":"bp","s":145,"d":92,"hr":86},{"k":"wt","w":68,"h":1.7},{"k":"lab","n":"Cholesterol","v":5.8,"u":"mmol/L"}],"a":[{"c":"Dinh dưỡng","t":"..."}]} (c là Dinh dưỡng, Vận động, Theo dõi chỉ số hoặc Tái khám). Không có thì bỏ dòng này.
        """;

    public async Task<(int Status, string Text)> AskAsync(string message, string? context, string? history, IFormFile? file)
    {
        var apiKey = cfg["AI:ApiKey"];
        if (string.IsNullOrWhiteSpace(apiKey)) return (503, "Chưa cấu hình AI:ApiKey.");

        var content = new JsonArray();
        if (file != null)
        {
            var isPdf = file.ContentType == "application/pdf";
            if (file.Length > 10_000_000 || (!isPdf && !file.ContentType.StartsWith("image/")))
                return (400, "Chỉ nhận PDF hoặc ảnh, tối đa 10 MB.");
            using var ms = new MemoryStream();
            await file.CopyToAsync(ms);
            content.Add(new JsonObject
            {
                ["type"] = isPdf ? "document" : "image",
                ["source"] = new JsonObject { ["type"] = "base64", ["media_type"] = file.ContentType, ["data"] = Convert.ToBase64String(ms.ToArray()) }
            });
        }
        content.Add(new JsonObject { ["type"] = "text", ["text"] = message });

        var msgs = new JsonArray();
        try
        {
            foreach (var h in JsonNode.Parse(history ?? "[]")!.AsArray())
            {
                var role = h?["role"]?.GetValue<string>() == "assistant" ? "assistant" : "user";
                var text = h?["content"]?.GetValue<string>();
                if (!string.IsNullOrWhiteSpace(text)) msgs.Add(new JsonObject { ["role"] = role, ["content"] = text });
            }
        }
        catch { /* bỏ qua lịch sử lỗi */ }
        while (msgs.Count > 0 && msgs[0]!["role"]!.GetValue<string>() == "assistant") msgs.RemoveAt(0);
        msgs.Add(new JsonObject { ["role"] = "user", ["content"] = content });

        var ctx = context is { Length: > 60000 } ? context[..60000] : context;
        var body = new JsonObject
        {
            ["model"] = cfg["AI:Model"] ?? "claude-sonnet-5-5",
            ["max_tokens"] = 2500,
            ["system"] = Sys + "\n\nDỮ LIỆU NGƯỜI DÙNG (JSON):\n" + ctx,
            ["messages"] = msgs
        };
        var req = new HttpRequestMessage(HttpMethod.Post, "https://api.anthropic.com/v1/messages")
        {
            Content = new StringContent(body.ToJsonString(), Encoding.UTF8, "application/json")
        };
        req.Headers.Add("x-api-key", apiKey);
        req.Headers.Add("anthropic-version", "2023-06-01");

        var res = await http.CreateClient().SendAsync(req);
        var json = await res.Content.ReadAsStringAsync();
        if (!res.IsSuccessStatusCode) return (502, "AI trả lỗi: " + (int)res.StatusCode);
        var text2 = string.Concat(JsonNode.Parse(json)!["content"]!.AsArray()
            .Where(b => b?["type"]?.GetValue<string>() == "text").Select(b => b!["text"]!.GetValue<string>()));
        return (200, text2);
    }
}
