using Microsoft.AspNetCore.Authorization;

namespace Health247.Web.Areas.Admin.Attributes;

// Chỉ tài khoản có vai trò Admin được truy cập
public class AdminOnlyAttribute : AuthorizeAttribute
{
    public AdminOnlyAttribute() { Roles = "Admin"; }
}
