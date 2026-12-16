namespace Core.Database.Interfaces;

// Nguồn gốc dữ liệu y tế: "User" (người dùng nhập), "AI" (AI trích xuất/tạo) và đã được người dùng xác nhận hay chưa
public interface IMeta
{
    string Source { get; set; }
    bool Confirmed { get; set; }
}
