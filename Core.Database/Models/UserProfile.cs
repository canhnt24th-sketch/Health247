using Core.Database.Interfaces;

namespace Core.Database.Models;

public class UserProfile : IAuditable
{
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    public string UserId { get; set; } = "";
    public string? Name { get; set; }
    public string? Dob { get; set; }
    public string? Sex { get; set; }
    public string? History { get; set; }
    public string? Meds { get; set; }
    public double HeightM { get; set; } = 1.7;
    public string Extra { get; set; } = "{}";
}
