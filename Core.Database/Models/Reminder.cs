using Core.Database.Interfaces;

namespace Core.Database.Models;

public class Reminder : IAuditable
{
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    public int Id { get; set; }
    public string UserId { get; set; } = "";
    public long ClientId { get; set; }
    public string? Date { get; set; }
    public string? Time { get; set; }
    public string Title { get; set; } = "";
    public bool Done { get; set; }
}
