namespace Core.Database;

public interface IClock { DateTime UtcNow { get; } }

public class AppClock : IClock { public DateTime UtcNow => DateTime.UtcNow; }
