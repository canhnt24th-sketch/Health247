using Core.Database.Interfaces;

namespace Core.Database.Models;

public class MedicalDocument : IAuditable, IMeta
{
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    public string Source { get; set; } = "User";
    public bool Confirmed { get; set; } = true;
    public int Id { get; set; }
    public string UserId { get; set; } = "";
    public long ClientId { get; set; }
    public string Title { get; set; } = "";
    public string? Date { get; set; }
    public string? Hospital { get; set; }
    public string? Type { get; set; }
    public string? Note { get; set; }
    public string? FileName { get; set; }
    public string? ExtractedText { get; set; }
}
