using Core.Database.Interfaces;

namespace Core.Database.Models;

public class ChatMessage : IAuditable
{
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    public int Id { get; set; }
    public int ConversationId { get; set; }
    public ChatConversation? Conversation { get; set; }
    public string Role { get; set; } = "u";
    public string Content { get; set; } = "";
    public string? Raw { get; set; }
    public bool HasFile { get; set; }
    public string Time { get; set; } = "";
}
