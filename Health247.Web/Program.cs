using Core.Database;
using Core.Database.Models;
using Health247.Web.Areas.Admin.Data;
using Health247.Web.Extensions;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddSingleton<IClock, AppClock>();
builder.Services.AddDbContext<AppDbContext>(o =>
    o.UseSqlServer(builder.Configuration.GetConnectionString("Default"), b => b.MigrationsAssembly("Health247.Web")));

builder.Services.AddIdentity<User, Role>(o =>
    {
        o.Password.RequiredLength = 8;
        o.User.RequireUniqueEmail = true;
    })
    .AddEntityFrameworkStores<AppDbContext>()
    .AddDefaultTokenProviders();
builder.Services.ConfigureApplicationCookie(o => { o.LoginPath = "/Account/Login"; o.AccessDeniedPath = "/Account/Denied"; });

builder.Services.AddControllersWithViews();
builder.Services.AddHttpClient();
builder.Services.AddScoped<StateService>();
builder.Services.AddScoped<ChatService>();
builder.Services.AddScoped<LayoutService>();
builder.Services.AddScoped<AdminStats>();
builder.Services.AddSingleton<EmailService>();

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    await DbSeeder.RunAsync(scope.ServiceProvider, app.Configuration);
}

if (!app.Environment.IsDevelopment()) app.UseExceptionHandler("/Home/Error");
app.UseStaticFiles();
app.UseRouting();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllerRoute("admin", "{area:exists}/{controller=Dashboard}/{action=Index}/{id?}");
app.MapControllerRoute("default", "{controller=Home}/{action=Index}/{id?}");
app.MapGet("/winfont/{f}", (string f) => f is "times.ttf" or "timesbd.ttf" or "timesi.ttf"
    ? Results.File(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Fonts), f), "font/ttf")
    : Results.NotFound()).RequireAuthorization();
app.Run();
