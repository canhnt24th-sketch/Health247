using System.Linq.Expressions;
using System.Text.Json;
using Core.Database;
using Core.Database.Interfaces;
using Core.Database.Models;
using Health247.Web.Areas.Admin.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace Health247.Web.Areas.Admin.Data;

// Chỉ truy vấn số liệu tổng hợp; không đọc nội dung bệnh án hay cuộc trò chuyện riêng tư
public class AdminStats(AppDbContext db, UserManager<User> users)
{
    public async Task<DashboardVm> DashboardAsync(DateTime? fromDate = null, DateTime? toDate = null)
    {
        var now = DateTime.UtcNow;
        var end = toDate?.Date ?? now.Date;
        if (end > now.Date || end.Year < 2000) end = now.Date;
        end = DateTime.SpecifyKind(end, DateTimeKind.Utc);
        var from = DateTime.SpecifyKind(fromDate?.Date ?? end.AddDays(-13), DateTimeKind.Utc);
        if (from > end) from = end.AddDays(-13);
        if ((end - from).Days > 89) from = end.AddDays(-89);
        var count = (end - from).Days + 1;
        var next = end.AddDays(1);
        var prev = from.AddDays(-count);

        var reg = await users.Users
            .Where(u => u.CreatedAt >= from && u.CreatedAt < next)
            .GroupBy(u => u.CreatedAt.Date)
            .Select(g => new { d = g.Key, n = g.Count() })
            .ToListAsync();

        var ai = await db.Logs
            .Where(l => l.Action == "ai.chat" && l.At >= from && l.At < next)
            .GroupBy(l => l.At.Date)
            .Select(g => new { d = g.Key, n = g.Count() })
            .ToListAsync();

        var days = Enumerable.Range(0, count).Select(i => from.AddDays(i)).ToList();

        async Task<int> Change<T>(IQueryable<T> q, DateTime a, DateTime b, DateTime c) where T : class, IAuditable =>
            Percent(await q.CountAsync(x => x.CreatedAt >= b && x.CreatedAt < c),
                    await q.CountAsync(x => x.CreatedAt >= a && x.CreatedAt < b));

        var byType = await db.Documents
            .GroupBy(d => d.Type ?? "Khác")
            .Select(g => new { k = g.Key, n = g.Count() })
            .ToListAsync();
        var cats = await db.Categories
            .Where(c => c.Kind == "RecordType" && c.Active)
            .Select(c => c.Name).ToListAsync();

        // Hoạt động gần đây: không lấy nội dung trò chuyện hay bệnh án
        var joined = await users.Users.OrderByDescending(u => u.CreatedAt).Take(4)
            .Select(u => new { u.Email, u.CreatedAt }).ToListAsync();
        var chats = await db.Logs.Where(l => l.Action == "ai.chat")
            .OrderByDescending(l => l.At).Take(4).ToListAsync();

        return new DashboardVm
        {
            Users = await users.Users.CountAsync(),
            New7 = await users.Users.CountAsync(u => u.CreatedAt >= now.AddDays(-7)),
            Docs = await db.Documents.CountAsync(),
            Convs = await db.Conversations.CountAsync(),
            Metrics = await db.Metrics.CountAsync(),
            Ai = await db.Logs.CountAsync(l => l.Action == "ai.chat"),
            From = from,
            To = end,
            Trend = new[]
            {
                await Change(users.Users, prev, from, next),
                await Change(users.Users, now.AddDays(-14), now.AddDays(-7), now.AddDays(1)),
                await Change(db.Documents, prev, from, next),
                await Change(db.Conversations, prev, from, next),
                await Change(db.Metrics, prev, from, next)
            },
            AiTrend = Percent(ai.Sum(x => x.n),
                await db.Logs.CountAsync(l => l.Action == "ai.chat" && l.At >= prev && l.At < from)),
            Recent = joined.Select(u => new AdminActivity("Người dùng mới đăng ký", u.Email ?? "", u.CreatedAt, false))
                .Concat(chats.Select(l => new AdminActivity("Cuộc trò chuyện AI", l.UserEmail, l.At, true)))
                .OrderByDescending(x => x.At).Take(4).ToList(),
            Labels = JsonSerializer.Serialize(days.Select(d => d.ToString("dd/MM"))),
            RegData = JsonSerializer.Serialize(days.Select(d => reg.FirstOrDefault(x => x.d == d)?.n ?? 0)),
            AiData = JsonSerializer.Serialize(days.Select(d => ai.FirstOrDefault(x => x.d == d)?.n ?? 0)),
            Types = JsonSerializer.Serialize(cats.Union(byType.Select(x => x.k))
                .Select(k => new { k, n = byType.FirstOrDefault(x => x.k == k)?.n ?? 0 }))
        };
    }

    static int Percent(int cur, int old) =>
        old == 0 ? (cur > 0 ? 100 : 0) : (int)Math.Round((cur - old) * 100.0 / old);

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
    public async Task<int[]> DataMixAsync() =>
[
    await db.Recommendations.CountAsync(),
        await db.Metrics.CountAsync(),
        await db.Treatments.CountAsync(),
        await db.Documents.CountAsync() + await db.Reminders.CountAsync()
];

    public async Task<(string[] Days, int[] Counts)> Ai7Async()
    {
        var from = DateTime.UtcNow.Date.AddDays(-6);
        var ai = await db.Logs
            .Where(l => l.Action == "ai.chat" && l.At >= from)
            .GroupBy(l => l.At.Date)
            .Select(g => new { d = g.Key, n = g.Count() })
            .ToListAsync();
        var days = Enumerable.Range(0, 7).Select(i => from.AddDays(i)).ToArray();
        return (days.Select(d => d.ToString("dd/MM")).ToArray(),
                days.Select(d => ai.FirstOrDefault(x => x.d == d)?.n ?? 0).ToArray());
    }
}
