using Core.Database.Interfaces;

namespace Core.Database.Models;

public class ChatConversation : IAuditable
{
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    public int Id { get; set; }
    public string UserId { get; set; } = "";
    public long ClientId { get; set; }
    public string Title { get; set; } = "";
    public string Time { get; set; } = "";
    public bool IsPinned { get; set; }
    public bool Auto { get; set; }
    public List<ChatMessage> Messages { get; set; } = new();
}
