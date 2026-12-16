using Core.Database.Interfaces;

namespace Core.Database.Models;

public class MedicalMetric : IAuditable, IMeta
{
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    public string Source { get; set; } = "User";
    public bool Confirmed { get; set; } = true;
    public int Id { get; set; }
    public string UserId { get; set; } = "";
    public string Type { get; set; } = "";      // BloodPressure | Weight | Đường huyết | Cholesterol ...
    public string Label { get; set; } = "";     // ngày đo (dd/MM)
    public decimal Value1 { get; set; }
    public decimal? Value2 { get; set; }
    public int? HeartRate { get; set; }
    public string? Unit { get; set; }
}
