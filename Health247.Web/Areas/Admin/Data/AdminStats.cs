
using System.Linq.Expressions;
using System.Text.Json;
using Core.Database;
using Core.Database.Models;
using Health247.Web.Areas.Admin.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace Health247.Web.Areas.Admin.Data;

// Chỉ truy vấn số liệu tổng hợp; không đọc nội dung bệnh án hay cuộc trò chuyện riêng tư
public class AdminStats(AppDbContext db, UserManager<User> users)
{
    public async Task<DashboardVm> DashboardAsync()
    {
        var now = DateTime.UtcNow;
        var from = now.Date.AddDays(-13);

        var reg = await users.Users
            .Where(u => u.CreatedAt >= from)
            .GroupBy(u => u.CreatedAt.Date)
            .Select(g => new { d = g.Key, n = g.Count() })
            .ToListAsync();

        var ai = await db.Logs
            .Where(l => l.Action == "ai.chat" && l.At >= from)
            .GroupBy(l => l.At.Date)
            .Select(g => new { d = g.Key, n = g.Count() })
            .ToListAsync();

        var days = Enumerable.Range(0, 14)
            .Select(i => from.AddDays(i))
            .ToList();

        return new DashboardVm
        {
            Users = await users.Users.CountAsync(),
            New7 = await users.Users.CountAsync(u => u.CreatedAt >= now.AddDays(-7)),
            Docs = await db.Documents.CountAsync(),
            Convs = await db.Conversations.CountAsync(),
            Metrics = await db.Metrics.CountAsync(),
            Ai = await db.Logs.CountAsync(l => l.Action == "ai.chat"),
            Labels = JsonSerializer.Serialize(days.Select(d => d.ToString("dd/MM"))),
            RegData = JsonSerializer.Serialize(days.Select(d => reg.FirstOrDefault(x => x.d == d)?.n ?? 0)),
            AiData = JsonSerializer.Serialize(days.Select(d => ai.FirstOrDefault(x => x.d == d)?.n ?? 0)),
            Types = JsonSerializer.Serialize(
                await db.Documents
                    .GroupBy(d => d.Type ?? "Khác")
                    .Select(g => new { k = g.Key, n = g.Count() })
                    .ToListAsync())
        };
    }

    static Task<Dictionary<string, int>> Cnt<T>(
        IQueryable<T> q,
        Expression<Func<T, string>> key) =>
        q.GroupBy(key)
            .Select(g => new { g.Key, n = g.Count() })
            .ToDictionaryAsync(x => x.Key, x => x.n);

    static string G(Dictionary<string, int> d, string k) =>
        d.TryGetValue(k, out var v) ? v.ToString() : "0";

    public async Task<List<string[]>> UsageRowsAsync()
    {
        var docs = await Cnt(db.Documents, x => x.UserId);
        var met = await Cnt(db.Metrics, x => x.UserId);
        var trt = await Cnt(db.Treatments, x => x.UserId);
        var rem = await Cnt(db.Reminders, x => x.UserId);
        var rec = await Cnt(db.Recommendations, x => x.UserId);
        var cnv = await Cnt(db.Conversations, x => x.UserId);
        var ai = await Cnt(
            db.Logs.Where(l => l.Action == "ai.chat"),
            l => l.UserEmail);

        var us = await users.Users
            .OrderBy(u => u.Email)
            .Take(200)
            .Select(u => new { u.Id, u.Email })
            .ToListAsync();

        return us.Select(u => new[]
        {
            u.Email ?? "",
            G(docs, u.Id),
            G(met, u.Id),
            G(trt, u.Id),
            G(rem, u.Id),
            G(rec, u.Id),
            G(cnv, u.Id),
            G(ai, u.Email ?? "")
        }).ToList();
    }

    public async Task<List<string[]>> TypeRowsAsync() =>
        (await db.Documents
            .GroupBy(d => d.Type ?? "Khác")
            .Select(g => new { g.Key, n = g.Count() })
            .ToListAsync())
        .Select(x => new[] { x.Key, x.n.ToString() })
        .ToList();
}
