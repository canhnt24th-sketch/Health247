using Core.Database.Interfaces;

namespace Core.Database.Models;

public class SystemSetting
{
    public string Key { get; set; } = "";
    public string Value { get; set; } = "";
}
