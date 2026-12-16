using System.Security.Claims;
using Core.Database;
using Core.Database.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace Health247.Web.Extensions;

public record LayoutInfo(string? Name, string? Avatar, bool IsAdmin, string Types);

// Cung cấp dữ liệu dùng chung cho giao diện chính (tên, ảnh đại diện, quyền Admin, danh mục loại hồ sơ)
public class LayoutService(UserManager<User> users, AppDbContext db)
{
    public async Task<LayoutInfo> GetAsync(ClaimsPrincipal principal)
    {
        var u = principal.Identity?.IsAuthenticated == true ? await users.GetUserAsync(principal) : null;
        var types = await db.Categories.Where(c => c.Kind == "RecordType" && c.Active).OrderBy(c => c.Id).Select(c => c.Name).ToListAsync();
        return new LayoutInfo(u?.DisplayName ?? u?.Email, u?.AvatarPath, principal.IsInRole("Admin"), string.Join(",", types));
    }
}
