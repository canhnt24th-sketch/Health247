using Core.Database.Interfaces;

namespace Core.Database.Models;

public class Category : IAuditable
{
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    public int Id { get; set; }
    public string Kind { get; set; } = "RecordType";
    public string Name { get; set; } = "";
    public bool Active { get; set; } = true;
}
