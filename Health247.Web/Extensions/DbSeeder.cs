using Core.Database;
using Core.Database.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace Health247.Web.Extensions;

public static class DbSeeder
{
    public static async Task RunAsync(IServiceProvider sp, IConfiguration cfg)
    {
        var db = sp.GetRequiredService<AppDbContext>();
        if (db.Database.GetMigrations().Any()) await db.Database.MigrateAsync();   // đã có thư mục Migrations
        else await db.Database.EnsureCreatedAsync();                              // chưa có thì tạo DB trực tiếp
        if (!await db.Categories.AnyAsync())
        {
            db.Categories.AddRange(new[] { "Xét nghiệm", "Chẩn đoán", "Đơn thuốc", "Khác" }.Select(n => new Category { Kind = "RecordType", Name = n }));
            await db.SaveChangesAsync();
        }   // Lần đầu tạo DB; sau này chuyển sang Migrations (xem README)

        var roles = sp.GetRequiredService<RoleManager<Role>>();
        foreach (var r in new[] { "Admin", "User" })
            if (!await roles.RoleExistsAsync(r)) await roles.CreateAsync(new Role { Name = r });

        // Admin lấy từ User Secrets / biến môi trường, KHÔNG hardcode trong source
        var email = cfg["Seed:AdminEmail"]?.Trim();
        if (string.IsNullOrWhiteSpace(email)) return;

        var log = sp.GetRequiredService<ILoggerFactory>().CreateLogger("DbSeeder");
        var users = sp.GetRequiredService<UserManager<User>>();
        var admin = await users.FindByEmailAsync(email);
        if (admin == null)
        {
            var password = cfg["Seed:AdminPassword"];
            if (string.IsNullOrWhiteSpace(password))
            {
                log.LogWarning("Chưa có Seed:AdminPassword nên không tạo được tài khoản {Email}", email);
                return;
            }
            admin = new User { UserName = email, Email = email, EmailConfirmed = true, DisplayName = "Admin" };
            var result = await users.CreateAsync(admin, password);
            if (!result.Succeeded)
            {
                log.LogWarning("Không tạo được tài khoản Admin: {Errors}", string.Join(" ", result.Errors.Select(e => e.Description)));
                return;
            }
        }
        // Tài khoản đã đăng ký từ trước cũng được cấp quyền
        if (!await users.IsInRoleAsync(admin, "Admin")) await users.AddToRoleAsync(admin, "Admin");
    }
}
