using Core.Database.Interfaces;
using Core.Database.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace Core.Database;

public class AppDbContext(DbContextOptions<AppDbContext> options, IClock? clock = null)
    : IdentityDbContext<User, Role, string>(options)
{
    public DbSet<UserProfile> Profiles => Set<UserProfile>();
    public DbSet<ChatConversation> Conversations => Set<ChatConversation>();
    public DbSet<ChatMessage> Messages => Set<ChatMessage>();
    public DbSet<MedicalDocument> Documents => Set<MedicalDocument>();
    public DbSet<MedicalMetric> Metrics => Set<MedicalMetric>();
    public DbSet<TreatmentHistory> Treatments => Set<TreatmentHistory>();
    public DbSet<Reminder> Reminders => Set<Reminder>();
    public DbSet<AIRecommendation> Recommendations => Set<AIRecommendation>();
    public DbSet<AuditLog> Logs => Set<AuditLog>();
    public DbSet<Category> Categories => Set<Category>();
    public DbSet<SystemSetting> Settings => Set<SystemSetting>();

    protected override void OnModelCreating(ModelBuilder b)
    {
        base.OnModelCreating(b);
        b.Entity<UserProfile>().HasKey(x => x.UserId);
        b.Entity<SystemSetting>().HasKey(x => x.Key);
        Own<UserProfile>(b); Own<ChatConversation>(b); Own<MedicalDocument>(b); Own<MedicalMetric>(b);
        Own<TreatmentHistory>(b); Own<Reminder>(b); Own<AIRecommendation>(b);
        b.Entity<ChatMessage>().HasOne(x => x.Conversation).WithMany(x => x.Messages)
            .HasForeignKey(x => x.ConversationId).OnDelete(DeleteBehavior.Cascade);
        b.Entity<MedicalMetric>().Property(x => x.Value1).HasPrecision(9, 2);
        b.Entity<MedicalMetric>().Property(x => x.Value2).HasPrecision(9, 2);
    }

    public override int SaveChanges(bool acceptAllChangesOnSuccess) { Stamp(); return base.SaveChanges(acceptAllChangesOnSuccess); }
    public override Task<int> SaveChangesAsync(bool acceptAllChangesOnSuccess, CancellationToken ct = default) { Stamp(); return base.SaveChangesAsync(acceptAllChangesOnSuccess, ct); }

    void Stamp()
    {
        var now = (clock ?? new AppClock()).UtcNow;
        foreach (var e in ChangeTracker.Entries<IAuditable>())
        {
            if (e.State == EntityState.Added) { e.Entity.CreatedAt = now; e.Entity.UpdatedAt = now; }
            else if (e.State == EntityState.Modified) e.Entity.UpdatedAt = now;
        }
    }

    // Mỗi bảng dữ liệu cá nhân có UserId (khóa ngoại), xóa tài khoản thì xóa theo
    static void Own<T>(ModelBuilder b) where T : class =>
        b.Entity<T>().HasOne<User>().WithMany().HasForeignKey("UserId").OnDelete(DeleteBehavior.Cascade);
}
