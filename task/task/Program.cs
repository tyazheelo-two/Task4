using task.Services;

namespace task
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            builder.Services.AddControllers();

            builder.Services.AddScoped<ComputerService>();
            builder.Services.AddScoped<ConfigurationService>();
            builder.Services.AddScoped<GameRuleService>();
            builder.Services.AddScoped<HmacService>();
            builder.Services.AddSingleton<RoundStorageService>();

            var frontendOrigin = builder.Configuration["FRONTEND_ORIGIN"]
                                 ?? "http://localhost:5173";

            builder.Services.AddCors(options =>
            {
                options.AddPolicy("ReactPolicy", policy =>
                {
                    policy.WithOrigins(frontendOrigin)
                          .AllowAnyHeader()
                          .AllowAnyMethod()
                          .AllowCredentials();
                });
            });

            builder.Services.AddDistributedMemoryCache();

            builder.Services.AddSession(options =>
            {
                options.Cookie.HttpOnly = true;
                options.Cookie.IsEssential = true;
                options.Cookie.SameSite = SameSiteMode.None;
                options.Cookie.SecurePolicy = CookieSecurePolicy.Always;
            });

            var app = builder.Build();

            app.UseRouting();

            app.UseCors("ReactPolicy");

            app.UseSession();

            app.MapControllers();

            app.Run();
        }
    }
}