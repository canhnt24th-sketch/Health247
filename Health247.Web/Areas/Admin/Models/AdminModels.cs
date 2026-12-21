using Core.Database.Models;

namespace Health247.Web.Areas.Admin.Models;

public record UserRow(User U, bool Admin);

public record AdminActivity(string Title, string Sub, DateTime At, bool Chat);

public class DashboardVm
{
    public int Users, New7, Docs, Convs, Metrics, Ai, AiTrend;
    public int[] Trend = new int[5];
    public DateTime From, To;
    public List<AdminActivity> Recent = new();
    public string Labels = "[]", RegData = "[]", AiData = "[]", Types = "[]";
}
