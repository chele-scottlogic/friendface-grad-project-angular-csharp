using GradTraining.FriendFaceAPI.Services;
using Microsoft.EntityFrameworkCore;
using Pomelo.EntityFrameworkCore.MySql.Infrastructure;
using GradTraining.FriendFaceAPI.Data;
using GradTraining.FriendFaceAPI.Repositories;

var builder = WebApplication.CreateBuilder(args);
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngularDev", policy =>
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod());
});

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

builder.Services.AddScoped<IUserRepository, UserRepository>();
builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddScoped<IPostRepository, PostRepository>();
builder.Services.AddScoped<IPostService, PostService>();

builder.Services.AddSwaggerGen(options =>
{
    options.EnableAnnotations();
});

var app = builder.Build();

app.UseCors("AllowAngularDev");

// enable routing to controller actions based on attributes like [Route] and [HttpGet]
app.MapControllers();
app.MapGet("/", () => "Hello World!");

if (app.Environment.IsDevelopment()) // only in dev mode
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.Run();
