using System.Net;
using System.Net.Mail;

namespace Health247.Web.Extensions;

public class EmailService(IConfiguration cfg, ILogger<EmailService> log)
{
    public async Task<bool> SendAsync(string to, string subject, string html)
    {
        var host = cfg["Smtp:Host"];
        if (string.IsNullOrWhiteSpace(host)) { log.LogWarning("SMTP chưa cấu hình, bỏ qua email tới {To}: {Subject}", to, subject); return false; }
        try
        {
            using var c = new SmtpClient(host, cfg.GetValue("Smtp:Port", 587)) { EnableSsl = true, Credentials = new NetworkCredential(cfg["Smtp:User"], cfg["Smtp:Password"]) };
            await c.SendMailAsync(new MailMessage(cfg["Smtp:From"] ?? cfg["Smtp:User"]!, to, subject, html) { IsBodyHtml = true });
            return true;
        }
        catch (Exception ex) { log.LogError(ex, "Gửi email thất bại"); return false; }
    }
}
