using Core.Database.Models;

namespace Health247.Web.Areas.Admin.Models;

public record UserRow(User U, bool Admin);

public class DashboardVm
{
    public int Users, New7, Docs, Convs, Metrics, Ai;
    public string Labels = "[]", RegData = "[]", AiData = "[]", Types = "[]";
}
