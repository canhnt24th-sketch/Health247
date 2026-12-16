using System.Globalization;
using System.Text.Json;
using System.Text.Json.Nodes;
using Core.Database;
using Core.Database.Models;
using Microsoft.EntityFrameworkCore;

namespace Health247.Web.Extensions;

// Chuyển qua lại giữa JSON của giao diện và các bảng dữ liệu riêng
public class StateService(AppDbContext db)
{
    static string? Str(JsonNode? n) => n?.ToString();
    static decimal D(JsonNode? n) => decimal.TryParse(Str(n), NumberStyles.Any, CultureInfo.InvariantCulture, out var v) ? v : 0;
    static int? I(JsonNode? n) => int.TryParse(Str(n), out var v) ? v : null;
    static long L(JsonNode? n) => long.TryParse(Str(n), out var v) ? v : 0;
    static bool B(JsonNode? n) => Str(n) is "1" or "true" or "True";
    static IEnumerable<JsonNode?> A(JsonNode? n) => n is JsonArray a ? a.AsEnumerable() : Enumerable.Empty<JsonNode?>();
    static JsonNode? N(object? o) => JsonSerializer.SerializeToNode(o);
    static JsonArray Arr<T>(IEnumerable<T> src, Func<T, JsonNode?> f) => new JsonArray(src.Select(f).ToArray());

    public async Task ClearAsync(string uid)
    {
        await db.Conversations.Where(x => x.UserId == uid).ExecuteDeleteAsync();   // tin nhắn xóa theo (cascade)
        await db.Documents.Where(x => x.UserId == uid).ExecuteDeleteAsync();
        await db.Metrics.Where(x => x.UserId == uid).ExecuteDeleteAsync();
        await db.Treatments.Where(x => x.UserId == uid).ExecuteDeleteAsync();
        await db.Reminders.Where(x => x.UserId == uid).ExecuteDeleteAsync();
        await db.Recommendations.Where(x => x.UserId == uid).ExecuteDeleteAsync();
        await db.Profiles.Where(x => x.UserId == uid).ExecuteDeleteAsync();
    }

    public async Task SaveAsync(string uid, JsonNode root)
    {
        await using var tx = await db.Database.BeginTransactionAsync();
        await ClearAsync(uid);
        var s = root["S"];
        foreach (var c in A(root["C"]))
        {
            var conv = new ChatConversation { UserId = uid, ClientId = L(c?["id"]), Title = Str(c?["t"]) ?? "", Time = Str(c?["tm"]) ?? "", IsPinned = I(c?["pin"]) == 1, Auto = I(c?["auto"]) == 1 };
            foreach (var m in A(c?["m"]))
                conv.Messages.Add(new ChatMessage { Role = Str(m?["r"]) ?? "a", Content = Str(m?["h"]) ?? "", Raw = Str(m?["x"]), HasFile = B(m?["f"]), Time = Str(m?["t"]) ?? "" });
            db.Conversations.Add(conv);
        }
        foreach (var r in A(s?["rec"]))
            db.Documents.Add(new MedicalDocument { UserId = uid, ClientId = L(r?["id"]), Title = Str(r?["title"]) ?? "", Date = Str(r?["date"]), Hospital = Str(r?["hosp"]), Type = Str(r?["type"]), Note = Str(r?["note"]), FileName = Str(r?["fn"]), ExtractedText = Str(r?["txt"]) });
        foreach (var r in A(s?["bp"]))
            db.Metrics.Add(new MedicalMetric { UserId = uid, Type = "BloodPressure", Label = Str(r?[0]) ?? "", Value1 = D(r?[1]), Value2 = D(r?[2]), HeartRate = I(r?[3]) });
        foreach (var r in A(s?["bmi"]))
            db.Metrics.Add(new MedicalMetric { UserId = uid, Type = "Weight", Label = Str(r?[0]) ?? "", Value1 = D(r?[1]), Unit = "kg" });
        foreach (var r in A(s?["lab"]))
            db.Metrics.Add(new MedicalMetric { UserId = uid, Type = Str(r?["k"]) ?? "Lab", Label = Str(r?["d"]) ?? "", Value1 = D(r?["v"]), Unit = Str(r?["u"]) });
        foreach (var r in A(s?["tx"]))
            db.Treatments.Add(new TreatmentHistory { UserId = uid, ClientId = L(r?["id"]), Date = Str(r?["date"]), Title = Str(r?["title"]) ?? "", Doctor = Str(r?["doc"]), Note = Str(r?["note"]) });
        foreach (var r in A(s?["rm"]))
            db.Reminders.Add(new Reminder { UserId = uid, ClientId = L(r?["id"]), Date = Str(r?["date"]), Time = Str(r?["time"]), Title = Str(r?["title"]) ?? "", Done = B(r?["done"]) });
        foreach (var r in A(s?["adv"]))
            db.Recommendations.Add(new AIRecommendation { UserId = uid, Category = Str(r?["c"]) ?? "", Text = Str(r?["t"]) ?? "", Progress = I(r?["s"]) ?? 0, CreatedLabel = Str(r?["cr"]), DueLabel = Str(r?["du"]) });
        var me = s?["me"];
        var hm = (double)D(s?["h"]);
        if (hm <= 0) hm = 1.7;
        db.Profiles.Add(new UserProfile
        {
            UserId = uid,
            Name = Str(me?["name"]),
            Dob = Str(me?["dob"]),
            Sex = Str(me?["sex"]),
            History = Str(me?["hist"]),
            Meds = Str(me?["meds"]),
            HeightM = hm,
            Extra = new JsonObject { ["nid"] = root["nid"]?.DeepClone(), ["xid"] = root["xid"]?.DeepClone(), ["X"] = root["X"]?.DeepClone(), ["set"] = s?["set"]?.DeepClone(), ["me"] = me?.DeepClone() }.ToJsonString()
        });
        await db.SaveChangesAsync();
        await tx.CommitAsync();
    }

    // Hồ sơ cá nhân: cột có sẵn + các trường mới (cccd, phone, email, addr, blood, chronic, note...) lưu trong Extra
    static JsonObject MergeMe(UserProfile? p, JsonObject extra)
    {
        var me = new JsonObject { ["name"] = p?.Name, ["dob"] = p?.Dob, ["sex"] = p?.Sex, ["hist"] = p?.History, ["meds"] = p?.Meds };
        if (extra["me"] is JsonObject saved)
            foreach (var kv in saved)
                if (!me.ContainsKey(kv.Key)) me[kv.Key] = kv.Value?.DeepClone();
        return me;
    }

    public async Task<JsonObject?> LoadAsync(string uid)
    {
        var p = await db.Profiles.FindAsync(uid);
        var convs = await db.Conversations.Include(c => c.Messages).Where(c => c.UserId == uid).OrderBy(c => c.Id).ToListAsync();
        if (p == null && convs.Count == 0) return null;
        var docs = await db.Documents.Where(x => x.UserId == uid).OrderBy(x => x.Id).ToListAsync();
        var mets = await db.Metrics.Where(x => x.UserId == uid).OrderBy(x => x.Id).ToListAsync();
        var txs = await db.Treatments.Where(x => x.UserId == uid).OrderBy(x => x.Id).ToListAsync();
        var rms = await db.Reminders.Where(x => x.UserId == uid).OrderBy(x => x.Id).ToListAsync();
        var advs = await db.Recommendations.Where(x => x.UserId == uid).OrderBy(x => x.Id).ToListAsync();
        var extra = JsonNode.Parse(p?.Extra ?? "{}")!.AsObject();

        JsonNode Msg(ChatMessage m)
        {
            var o = new JsonObject { ["r"] = m.Role, ["h"] = m.Content, ["t"] = m.Time };
            if (m.Raw != null) o["x"] = m.Raw;
            if (m.HasFile) o["f"] = 1;
            return o;
        }
        var C = Arr(convs, c => new JsonObject { ["id"] = c.ClientId, ["t"] = c.Title, ["tm"] = c.Time, ["pin"] = c.IsPinned ? 1 : 0, ["auto"] = c.Auto ? 1 : 0, ["m"] = Arr(c.Messages.OrderBy(m => m.Id), Msg) });
        var S = new JsonObject
        {
            ["h"] = p?.HeightM ?? 1.7,
            ["rec"] = Arr(docs, d => new JsonObject { ["id"] = d.ClientId, ["title"] = d.Title, ["date"] = d.Date, ["hosp"] = d.Hospital, ["type"] = d.Type, ["note"] = d.Note, ["fn"] = d.FileName, ["txt"] = d.ExtractedText }),
            ["bp"] = Arr(mets.Where(m => m.Type == "BloodPressure"), m => new JsonArray(N(m.Label), N(m.Value1), N(m.Value2 ?? 0), m.HeartRate is int h ? N(h) : N("–"))),
            ["bmi"] = Arr(mets.Where(m => m.Type == "Weight"), m => new JsonArray(N(m.Label), N(m.Value1))),
            ["lab"] = Arr(mets.Where(m => m.Type != "BloodPressure" && m.Type != "Weight"), m => new JsonObject { ["d"] = m.Label, ["k"] = m.Type, ["v"] = m.Value1, ["u"] = m.Unit }),
            ["tx"] = Arr(txs, t => new JsonObject { ["id"] = t.ClientId, ["date"] = t.Date, ["title"] = t.Title, ["doc"] = t.Doctor, ["note"] = t.Note }),
            ["rm"] = Arr(rms, r => new JsonObject { ["id"] = r.ClientId, ["date"] = r.Date, ["time"] = r.Time, ["title"] = r.Title, ["done"] = r.Done }),
            ["adv"] = Arr(advs, a => new JsonObject { ["c"] = a.Category, ["t"] = a.Text, ["s"] = a.Progress, ["cr"] = a.CreatedLabel, ["du"] = a.DueLabel }),
            ["me"] = MergeMe(p, extra),
            ["set"] = extra["set"]?.DeepClone() ?? new JsonObject()
        };
        return new JsonObject { ["C"] = C, ["S"] = S, ["nid"] = extra["nid"]?.DeepClone(), ["xid"] = extra["xid"]?.DeepClone(), ["X"] = extra["X"]?.DeepClone() };
    }
}
