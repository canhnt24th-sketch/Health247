using System.Text.Json.Nodes;
using Core.Database;
using Health247.Web.Extensions;
using Core.Database.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace Health247.Web.Controllers;

public class AccountController(UserManager<User> users, SignInManager<User> signIn,
    AppDbContext db, EmailService mail, IWebHostEnvironment env) : Controller
{
    IActionResult Msg(string text, string? dev = null) { ViewBag.Text = text; ViewBag.Dev = dev; return View("Msg"); }

    // ---------- Đăng nhập / đăng ký ----------
    [HttpGet]
    public IActionResult Login(string? returnUrl) { ViewBag.Ret = returnUrl; return View(); }

    [HttpPost, ValidateAntiForgeryToken]
    public async Task<IActionResult> Login(string? email, string? password, string? returnUrl)
    {
        ViewBag.Ret = returnUrl;
        if (string.IsNullOrWhiteSpace(email) || string.IsNullOrWhiteSpace(password)) { ViewBag.Error = "Vui lòng nhập email và mật khẩu."; return View(); }
        var r = await signIn.PasswordSignInAsync(email, password, true, lockoutOnFailure: true);
        await db.AuditAsync(email, r.Succeeded ? "login" : "login.fail");
        if (r.Succeeded)
        {
            var u = await users.FindByNameAsync(email);
            if (u != null && returnUrl is null or "/" && await users.IsInRoleAsync(u, "Admin"))
                return RedirectToAction("Index", "Dashboard", new { area = "Admin" });
            return Url.IsLocalUrl(returnUrl) ? Redirect(returnUrl!) : RedirectToAction("Index", "Home");
        }
        ViewBag.Error = r.IsLockedOut ? "Tài khoản đang bị khóa. Hãy thử lại sau hoặc liên hệ quản trị viên." : "Email hoặc mật khẩu không đúng.";
        return View();
    }

    [HttpGet]
    public IActionResult Register() => View();

    [HttpPost, ValidateAntiForgeryToken]
    public async Task<IActionResult> Register(string? name, string? email, string? password, string? confirm)
    {
        if (!await db.FlagAsync("AllowRegistration")) return Msg("Hệ thống đang tạm đóng đăng ký tài khoản mới.");
        if (string.IsNullOrWhiteSpace(email) || string.IsNullOrWhiteSpace(password)) { ViewBag.Error = "Vui lòng nhập email và mật khẩu."; return View(); }
        if (password != confirm) { ViewBag.Error = "Mật khẩu nhập lại không khớp."; return View(); }
        var user = new User { UserName = email, Email = email, DisplayName = name?.Trim(), EmailConfirmed = true };
        var result = await users.CreateAsync(user, password);
        if (!result.Succeeded) { ViewBag.Error = string.Join(" ", result.Errors.Select(e => e.Description)); return View(); }
        await users.AddToRoleAsync(user, "User");
        await signIn.SignInAsync(user, true);
        await db.AuditAsync(email, "register");
        return RedirectToAction("Index", "Home");
    }

    public async Task<IActionResult> Logout() { await signIn.SignOutAsync(); return RedirectToAction(nameof(Login)); }
    public IActionResult Denied() => Msg("Bạn không có quyền truy cập trang này.");

    // ---------- Quên / đặt lại mật khẩu ----------
    [HttpGet]
    public IActionResult ForgotPassword() => View();

    [HttpPost, ValidateAntiForgeryToken]
    public async Task<IActionResult> ForgotPassword(string? email)
    {
        string? dev = null;
        var u = string.IsNullOrWhiteSpace(email) ? null : await users.FindByEmailAsync(email);
        if (u != null)
        {
            var token = await users.GeneratePasswordResetTokenAsync(u);
            var link = Url.Action("ResetPassword", "Account", new { email = u.Email, token }, Request.Scheme)!;
            var sent = await mail.SendAsync(u.Email!, "Đặt lại mật khẩu Health247",
                $"<p>Bấm vào liên kết để đặt lại mật khẩu: <a href=\"{link}\">{link}</a></p><p>Nếu không phải bạn yêu cầu, hãy bỏ qua email này.</p>");
            if (!sent && env.IsDevelopment()) dev = link;   // chưa cấu hình SMTP: hiện liên kết ngay trên trang (chỉ khi phát triển)
            await db.AuditAsync(u.Email, "password.forgot");
        }
        return Msg("Nếu email tồn tại trong hệ thống, liên kết đặt lại mật khẩu đã được gửi.", dev);
    }

    [HttpGet]
    public IActionResult ResetPassword(string? email, string? token) { ViewBag.Email = email; ViewBag.Token = token; return View(); }

    [HttpPost, ValidateAntiForgeryToken]
    public async Task<IActionResult> ResetPassword(string? email, string? token, string? password, string? confirm)
    {
        ViewBag.Email = email; ViewBag.Token = token;
        if (string.IsNullOrWhiteSpace(password) || password != confirm) { ViewBag.Error = "Mật khẩu nhập lại không khớp."; return View(); }
        var u = email == null ? null : await users.FindByEmailAsync(email);
        if (u == null || token == null) return Msg("Liên kết không hợp lệ hoặc đã hết hạn.");
        var r = await users.ResetPasswordAsync(u, token, password);
        if (!r.Succeeded) { ViewBag.Error = string.Join(" ", r.Errors.Select(e => e.Description)); return View(); }
        await db.AuditAsync(u.Email, "password.reset");
        return Msg("Đã đặt lại mật khẩu. Bạn có thể đăng nhập bằng mật khẩu mới.");
    }

    // ---------- Hồ sơ cá nhân + ảnh đại diện ----------
    [Authorize, HttpGet]
    public async Task<IActionResult> Profile()
    {
        var u = (await users.GetUserAsync(User))!;
        var p = await db.Profiles.FindAsync(u.Id);
        var me = JsonNode.Parse(p?.Extra ?? "{}")!["me"];
        ViewBag.Dob = p?.Dob; ViewBag.Sex = p?.Sex;
        ViewBag.Addr = me?["addr"]?.ToString();
        ViewBag.Phone = me?["phone"]?.ToString() ?? u.PhoneNumber;
        return View(u);
    }

    [Authorize, HttpPost, ValidateAntiForgeryToken]
    public async Task<IActionResult> UpdateProfile(string? name, IFormFile? avatar, string? phone, string? dob, string? sex, string? addr)
    {
        var u = (await users.GetUserAsync(User))!;
        u.DisplayName = name?.Trim();
        if (avatar is { Length: > 0 })
        {
            if (avatar.Length > 2_000_000) { TempData["Msg"] = "Ảnh tối đa 2 MB."; return RedirectToAction(nameof(Profile)); }
            using var ms = new MemoryStream();
            await avatar.CopyToAsync(ms);
            var bytes = ms.ToArray();
            var ext = Ext(bytes);   // kiểm tra theo nội dung file, không tin tên file/Content-Type do client gửi
            if (ext == null) { TempData["Msg"] = "Chỉ hỗ trợ ảnh JPG, PNG hoặc WebP hợp lệ."; return RedirectToAction(nameof(Profile)); }
            var dir = Path.Combine(env.WebRootPath, "uploads", "avatars");
            Directory.CreateDirectory(dir);
            DeleteAvatar(u);
            var file = $"{u.Id}-{Guid.NewGuid():N}{ext}";
            await System.IO.File.WriteAllBytesAsync(Path.Combine(dir, file), bytes);
            u.AvatarPath = "/uploads/avatars/" + file;
        }
        // Chỉ trang Hồ sơ gửi các trường này (nơi khác chỉ đổi tên/ảnh thì giữ nguyên)
        if (Request.Form.ContainsKey("addr"))
        {
            u.PhoneNumber = phone?.Trim();
            var p = await db.Profiles.FindAsync(u.Id) ?? db.Profiles.Add(new UserProfile { UserId = u.Id }).Entity;
            p.Dob = dob; p.Sex = sex;
            var extra = JsonNode.Parse(p.Extra)!.AsObject();
            if (extra["me"] is not JsonObject me) extra["me"] = me = new JsonObject();
            me["phone"] = u.PhoneNumber; me["addr"] = addr?.Trim(); me["dob"] = dob; me["sex"] = sex;
            p.Extra = extra.ToJsonString();
        }
        await users.UpdateAsync(u);
        TempData["Msg"] = "Đã lưu hồ sơ.";
        return RedirectToAction(nameof(Profile));
    }

    [Authorize, HttpPost, ValidateAntiForgeryToken]
    public async Task<IActionResult> RemoveAvatar()
    {
        var u = (await users.GetUserAsync(User))!;
        DeleteAvatar(u);
        await users.UpdateAsync(u);
        TempData["Msg"] = "Đã xóa ảnh đại diện.";
        return RedirectToAction(nameof(Profile));
    }

    [Authorize, HttpPost, ValidateAntiForgeryToken]
    public async Task<IActionResult> ChangePassword(string? current, string? password, string? confirm)
    {
        var u = (await users.GetUserAsync(User))!;
        if (string.IsNullOrEmpty(current) || string.IsNullOrEmpty(password) || password != confirm)
            TempData["Msg"] = "Vui lòng nhập đủ mật khẩu hiện tại và mật khẩu mới trùng khớp.";
        else
        {
            var r = await users.ChangePasswordAsync(u, current, password);
            if (r.Succeeded) { await signIn.RefreshSignInAsync(u); await db.AuditAsync(u.Email, "password.change"); }
            TempData["Msg"] = r.Succeeded ? "Đã đổi mật khẩu." : string.Join(" ", r.Errors.Select(e => e.Description));
        }
        return RedirectToAction(nameof(Profile));
    }

    [Authorize, HttpPost, ValidateAntiForgeryToken]
    public async Task<IActionResult> DeleteAccount(string? password)
    {
        var u = (await users.GetUserAsync(User))!;
        string? error = null;
        if (!await users.CheckPasswordAsync(u, password ?? "")) error = "Mật khẩu không đúng.";
        else if (await users.IsInRoleAsync(u, "Admin") && (await users.GetUsersInRoleAsync("Admin")).Count == 1)
            error = "Không thể xóa tài khoản Admin duy nhất.";
        if (error != null) { TempData["Msg"] = error; return RedirectToAction(nameof(Profile)); }
        DeleteAvatar(u);
        await users.DeleteAsync(u);
        await signIn.SignOutAsync();
        await db.AuditAsync(u.Email, "account.delete");
        return RedirectToAction(nameof(Login));
    }

    static string? Ext(byte[] b) =>
        b.Length > 12 && b[0] == 0xFF && b[1] == 0xD8 ? ".jpg" :
        b.Length > 12 && b[0] == 0x89 && b[1] == 0x50 && b[2] == 0x4E && b[3] == 0x47 ? ".png" :
        b.Length > 12 && b[0] == 0x52 && b[1] == 0x49 && b[8] == 0x57 && b[9] == 0x45 ? ".webp" : null;

    void DeleteAvatar(User u)
    {
        if (u.AvatarPath == null) return;
        var p = Path.Combine(env.WebRootPath, "uploads", "avatars", Path.GetFileName(u.AvatarPath));
        if (System.IO.File.Exists(p)) System.IO.File.Delete(p);
        u.AvatarPath = null;
    }
}
