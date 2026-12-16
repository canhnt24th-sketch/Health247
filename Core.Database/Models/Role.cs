using Microsoft.AspNetCore.Identity;

namespace Core.Database.Models;

public class Role : IdentityRole
{
    public string? Description { get; set; }
}
