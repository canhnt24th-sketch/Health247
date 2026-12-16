# Health247 (Visual Studio 2026 / .NET 10)

## Cấu trúc solution (`Health247.slnx`)
```
Core.Database/                 thư viện dữ liệu (EF Core + Identity)
  Interfaces/                  IAuditable, IMeta
  Models/                      User, Role, UserProfile, ChatConversation, ChatMessage, MedicalDocument,
                               MedicalMetric, TreatmentHistory, Reminder, AIRecommendation, AuditLog, Category, SystemSetting
  AppDbContext.cs, Clock.cs
Health247.Web/                 ứng dụng ASP.NET Core MVC
  Areas/Admin/                 Attributes, Controllers, Data, Extensions, Models, Views (Admin Portal)
  Controllers/                 Home, Account, Chat (API), State (API)
  Extensions/                  ChatService, DbSeeder, Helpers, LayoutService, StateService, EmailService
  Migrations/ Models/ Views/ wwwroot/ Program.cs appsettings.json
```

## Chạy dự án
1. Mở `Health247.slnx` bằng Visual Studio 2026, chọn Startup Project = `Health247.Web`, nhấn F5.
2. Mặc định dùng SQL Server LocalDB, database `Health247` tự tạo lần đầu. **Nếu đã chạy bản zip cũ: xóa database `Health247` (SQL Server Object Explorer > Delete) rồi chạy lại** vì cấu trúc bảng đã đổi.
3. Chuột phải project > Manage User Secrets và dán (tài khoản Admin, khóa AI, email tùy chọn):
```json
{
  "Seed": { "AdminEmail": "admin@example.com", "AdminPassword": "MatKhauManh#2026" },
  "AI": { "ApiKey": "sk-ant-...", "Model": "claude-sonnet-5-5" },
  "Smtp": { "Host": "smtp.gmail.com", "Port": 587, "User": "you@gmail.com", "Password": "app-password", "From": "you@gmail.com" }
}
```

## Chức năng
- Đăng ký, đăng nhập, quên và đặt lại mật khẩu (có SMTP thì gửi email; chưa có SMTP và đang chạy Development thì liên kết hiện ngay trên trang).
- `/Account/Profile`: ảnh đại diện (JPG/PNG/WebP ≤ 2 MB, kiểm tra theo nội dung file), tên hiển thị, đổi mật khẩu.
- Trang Cài đặt trong ứng dụng: giao diện sáng/tối, kiểu trả lời AI, xóa dữ liệu cá nhân.
- AI qua `/api/chat` (đọc PDF/ảnh và toàn bộ dữ liệu các mục menu). Khóa API chỉ nằm trên server.
- Dữ liệu lưu thành các bảng riêng theo `UserId`: Profiles, Conversations, Messages, Documents, Metrics, Treatments, Reminders, Recommendations.
- Admin Portal `/Admin` (chỉ vai trò Admin): Dashboard, Người dùng (khóa/mở khóa, cấp/bỏ Admin, xóa), Dữ liệu và hoạt động AI (chỉ số liệu tổng hợp, không xem nội dung riêng tư), Danh mục loại hồ sơ, Nhật ký hệ thống, Cài đặt hệ thống (đóng đăng ký, tắt AI).

## Chưa có
Xác thực email khi đăng ký, file Migration có sẵn (xem `Health247.Web/Migrations/README.md`), tìm/duyệt nội dung bệnh án phía Admin (cố ý không làm vì quyền riêng tư).
