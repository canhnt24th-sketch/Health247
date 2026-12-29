using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text.Encodings.Web;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Text.RegularExpressions;

namespace Health247.Web.Extensions;

// Chat chính (tách riêng với Anatomy AI), gọi Groq; khóa chỉ nằm ở server
public class ChatService(IHttpClientFactory http, IConfiguration cfg)
{
    const string Sys = """
        Bạn là Health247 AI, trợ lý sức khỏe cá nhân. Trả lời MỌI câu hỏi của người dùng bằng tiếng Việt, rõ ràng, dùng Markdown (tiêu đề ##, bảng, danh sách) khi phù hợp. Tuân theo kieuTraLoi trong dữ liệu (Ngắn gọn hoặc Chi tiết). Luôn đối chiếu với DỮ LIỆU NGƯỜI DÙNG (hồ sơ cá nhân, hồ sơ bệnh án, chỉ số, lịch sử điều trị, nhắc lịch, lời khuyên) khi liên quan. Không chẩn đoán chắc chắn, không kê đơn, không yêu cầu đổi hay ngừng thuốc; chỉ dùng khoảng tham chiếu có trong tài liệu hoặc nguồn rõ ràng; với dấu hiệu nghiêm trọng hãy khuyên đi khám. Nếu đọc được chỉ số mới từ tài liệu hoặc tin nhắn, thêm ở CUỐI câu trả lời đúng một dòng <data>JSON</data> dạng {"m":[{"k":"bp","s":145,"d":92,"hr":86},{"k":"wt","w":68,"h":1.7},{"k":"lab","n":"Cholesterol","v":5.8,"u":"mmol/L"}],"a":[{"c":"Dinh dưỡng","t":"..."}]} (c là Dinh dưỡng, Vận động, Theo dõi chỉ số hoặc Tái khám). Không có thì bỏ dòng này.
        Khi nói về chỉ số, CHỈ dùng số liệu trong DỮ LIỆU NGƯỜI DÙNG, lấy lần đo mới nhất (phần tử cuối mảng) và không tự bịa số.
        THAO TÁC DỮ LIỆU Ở BẢNG BÊN PHẢI: bạn được tự thêm, sửa, xóa các mục ở bảng bên phải của người dùng (Lời khuyên, Huyết áp, Cân nặng, Xét nghiệm) khi và CHỈ KHI người dùng yêu cầu rõ ràng, ví dụ "thêm cho mình 1 lời khuyên", "xóa lời khuyên số 2", "đánh dấu lời khuyên 1 là hoàn thành", "sửa lần đo huyết áp cuối thành 120/80". Để thực hiện, thêm ở CUỐI câu trả lời đúng một dòng <data>{"ops":[...]}</data>; ứng dụng sẽ tự áp dụng ngay các thao tác trong ops, không cần người dùng xác nhận (nếu cần cả "m" và "a" thì đặt chung trong cùng một dòng <data>).
        Cú pháp mỗi thao tác, trong đó i là số thứ tự "stt" của mục trong DỮ LIỆU NGƯỜI DÙNG (bắt đầu từ 1):
        - Lời khuyên: {"op":"add","on":"adv","c":"Dinh dưỡng","t":"nội dung"}; {"op":"update","on":"adv","i":2,"t":"nội dung mới","c":"Vận động","st":2}; {"op":"delete","on":"adv","i":2}. st là 0 (Chưa thực hiện), 1 (Đang thực hiện) hoặc 2 (Hoàn thành); khi sửa chỉ gửi các trường cần đổi.
        - Huyết áp: {"op":"add","on":"bp","s":120,"d":80,"hr":70}; {"op":"update","on":"bp","i":3,"s":118,"d":78}; {"op":"delete","on":"bp","i":3}.
        - Cân nặng: {"op":"add","on":"bmi","w":68,"h":1.7}; {"op":"update","on":"bmi","i":2,"w":67}; {"op":"delete","on":"bmi","i":2}.
        - Xét nghiệm: {"op":"add","on":"lab","n":"Cholesterol","v":5.8,"u":"mmol/L"}; {"op":"update","on":"lab","i":1,"v":5.4}; {"op":"delete","on":"lab","i":1}.
        Xóa nhiều mục: gửi từng thao tác delete theo stt hiện tại trong dữ liệu (không tự dịch số thứ tự), hoặc {"op":"delete","on":"adv","all":true} để xóa hết một loại. Khi người dùng nhờ thêm lời khuyên mà không nêu nội dung, hãy tự soạn 1 lời khuyên phù hợp với dữ liệu của họ và KHÔNG trùng với lời khuyên đã có. Nếu yêu cầu mơ hồ (không rõ mục nào) thì hỏi lại, đừng đoán.
        QUY TẮC: chỉ nói "đã thêm/sửa/xóa" khi bạn thật sự gửi dòng <data> chứa thao tác đó. Không dùng bảng Markdown để giả vờ đã ghi dữ liệu; sau thao tác chỉ cần 1-2 câu xác nhận ngắn. Không thao tác khi người dùng chỉ hỏi thông tin.
        """;

    public async Task<(int Status, string Text)> AskAsync(string message, string? context, string? history, IFormFile? file)
    {
        var key = cfg["Groq:ApiKey"];
        if (string.IsNullOrWhiteSpace(key)) return (503, "Chưa cấu hình Groq:ApiKey.");

        var msgs = new JsonArray { Msg("system", Sys + "\n\nDỮ LIỆU NGƯỜI DÙNG (JSON):\n" + Slim(context)) };
        try
        {
            foreach (var h in JsonNode.Parse(history ?? "[]")!.AsArray().TakeLast(8))
            {
                var text = h?["content"]?.GetValue<string>();
                if (!string.IsNullOrWhiteSpace(text))
                    msgs.Add(Msg(h!["role"]?.GetValue<string>() == "assistant" ? "assistant" : "user", text));
            }
        }
        catch { /* bỏ qua lịch sử lỗi */ }

        var image = file != null;
        if (image)
        {
            if (file!.Length > 10_000_000 || !file.ContentType.StartsWith("image/"))
                return (400, "Chỉ nhận ảnh tối đa 10 MB (PDF được đọc thành chữ trước khi gửi).");
            using var ms = new MemoryStream();
            await file.CopyToAsync(ms);
            var url = $"data:{file.ContentType};base64,{Convert.ToBase64String(ms.ToArray())}";
            msgs.Add(new JsonObject
            {
                ["role"] = "user",
                ["content"] = new JsonArray
                {
                    new JsonObject { ["type"] = "text", ["text"] = message },
                    new JsonObject { ["type"] = "image_url", ["image_url"] = new JsonObject { ["url"] = url } }
                }
            });
        }
        else msgs.Add(Msg("user", message));

        var body = new JsonObject
        {
            ["model"] = image ? cfg["Groq:VisionModel"] ?? "qwen/qwen3.8-27b" : cfg["Groq:ChatModel"] ?? "openai/gpt-oss-120b",
            ["messages"] = msgs,
            ["max_completion_tokens"] = 2000
        };
        if (!image) { body["reasoning_effort"] = "low"; body["include_reasoning"] = false; }

        using var req = new HttpRequestMessage(HttpMethod.Post, "https://api.groq.com/openai/v1/chat/completions");
        req.Headers.Authorization = new AuthenticationHeaderValue("Bearer", key);
        req.Content = JsonContent.Create(body);
        try
        {
            using var res = await http.CreateClient().SendAsync(req);
            var code = (int)res.StatusCode;
            if (code is 429 or 413) return (429, "Đã chạm giới hạn của Groq, hãy thử lại sau ít phút.");
            if (!res.IsSuccessStatusCode) return (502, "Groq trả lỗi: " + code);
            var reply = JsonNode.Parse(await res.Content.ReadAsStringAsync())!["choices"]![0]!["message"]!["content"]?.GetValue<string>() ?? "";
            reply = Regex.Replace(reply, "<think>.*?</think>", "", RegexOptions.Singleline).Trim();
            return reply.Length > 0 ? (200, reply) : (502, "AI không trả lời, hãy hỏi lại.");
        }
        catch (Exception e) when (e is HttpRequestException or TaskCanceledException)
        {
            return (502, "Không kết nối được Groq.");
        }
    }

    static JsonObject Msg(string role, string content) => new() { ["role"] = role, ["content"] = content };

    // Rút gọn dữ liệu cho vừa hạn mức: chỉ số giữ trước, hồ sơ bệnh án (dài) đưa xuống cuối
    static string Slim(string? context)
    {
        try
        {
            var o = JsonNode.Parse(context ?? "{}")!.AsObject();
            if (o["chiSo"] is JsonObject cs)
                foreach (var a in cs.Select(p => p.Value).OfType<JsonArray>())
                    while (a.Count > 20) a.RemoveAt(0);
            if (o["hoSoBenhAn"] is JsonArray recs)
            {
                foreach (var r in recs.OfType<JsonObject>())
                    if (r["txt"]?.ToString() is { Length: > 1200 } t) r["txt"] = t[..1200];
                o.Remove("hoSoBenhAn");
                o["hoSoBenhAn"] = recs;
            }
            var s = o.ToJsonString(new JsonSerializerOptions { Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping });
            return s.Length > 14000 ? s[..14000] : s;
        }
        catch { return "{}"; }
    }
}
