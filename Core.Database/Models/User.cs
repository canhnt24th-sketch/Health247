using Core.Database.Interfaces;
using Microsoft.AspNetCore.Identity;

namespace Core.Database.Models;

public class User : IdentityUser, IAuditable
{
    public string? DisplayName { get; set; }
    public string? AvatarPath { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}

// Mỗi bảng dữ liệu người dùng đều có UserId (khóa ngoại, xóa tài khoản thì xóa theo)
