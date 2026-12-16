using Core.Database.Interfaces;

namespace Core.Database.Models;

public class AuditLog
{
    public int Id { get; set; }
    public DateTime At { get; set; } = DateTime.UtcNow;
    public string UserEmail { get; set; } = "";
    public string Action { get; set; } = "";
    public string Detail { get; set; } = "";
}
