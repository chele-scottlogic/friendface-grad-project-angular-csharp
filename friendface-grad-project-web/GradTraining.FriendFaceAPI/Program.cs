using GradTraining.FriendFaceAPI.Services;
using Microsoft.EntityFrameworkCore;
using Pomelo.EntityFrameworkCore.MySql.Infrastructure;
using GradTraining.FriendFaceAPI.Data;

var builder = WebApplication.CreateBuilder(args);
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

// register controller services so ASP.NET can discover controller classes
builder.Services.AddControllers();
builder.Services.AddTransient(serviceProvider =>
{
    var formatNamesInUpperCase = true; // manually defined
    var logger = serviceProvider.GetRequiredService<ILogger<EmployeeOfTheMonthService>>();

    return new EmployeeOfTheMonthService(formatNamesInUpperCase, logger);
});

builder.Services.AddDbContext<FriendFaceContext>(options =>
    options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString)));

var app = builder.Build();

// enable routing to controller actions based on attributes like [Route] and [HttpGet]
app.MapControllers();
app.MapGet("/", () => "Hello World!");

app.Run();
