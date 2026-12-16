Thư mục chứa Migration của EF Core (DbContext nằm trong Core.Database, migration lưu ở Health247.Web).

Tạo migration đầu tiên (Visual Studio > Package Manager Console, Default project = Health247.Web):

    Add-Migration InitialCreate -Context AppDbContext
    Update-Database

Nếu database đã tạo bằng EnsureCreated thì xóa database trước. Từ khi có migration, ứng dụng tự gọi Migrate() khi khởi động.
