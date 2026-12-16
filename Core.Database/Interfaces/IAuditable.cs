namespace Core.Database.Interfaces;

// Bản ghi tự được đóng dấu thời gian tạo / cập nhật khi SaveChanges
public interface IAuditable
{
    DateTime CreatedAt { get; set; }
    DateTime UpdatedAt { get; set; }
}
