using Core.Database.Interfaces;

namespace Core.Database.Models;

public class AIRecommendation : IAuditable, IMeta
{
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    public string Source { get; set; } = "AI";
    public bool Confirmed { get; set; } = true;
    public int Id { get; set; }
    public string UserId { get; set; } = "";
    public string Category { get; set; } = "";
    public string Text { get; set; } = "";
    public int Progress { get; set; }           // 0 chưa làm, 1 đang làm, 2 hoàn thành
    public string? CreatedLabel { get; set; }
    public string? DueLabel { get; set; }
}
