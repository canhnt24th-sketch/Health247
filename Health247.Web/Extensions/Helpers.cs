using Core.Database;
using Core.Database.Models;
using Microsoft.EntityFrameworkCore;

namespace Health247.Web.Extensions;

public static class Helpers
{
    // Ghi nhật ký hệ thống (không ghi nội dung riêng tư)
    public static async Task AuditAsync(this AppDbContext db, string? who, string action, string detail = "")
    {
        db.Logs.Add(new AuditLog { UserEmail = who ?? "-", Action = action, Detail = detail });
        await db.SaveChangesAsync();
    }

    // Cờ hệ thống do admin chỉnh; mặc định BẬT
    public static async Task<bool> FlagAsync(this AppDbContext db, string key)
    {
        var s = await db.Settings.FindAsync(key);
        return s == null || s.Value == "1";
    }
}
