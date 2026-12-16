var builder = WebApplication.CreateBuilder(args);

// register controller services so ASP.NET can discover controller classes
builder.Services.AddControllers();

var app = builder.Build();

// enable routing to controller actions based on attributes like [Route] and [HttpGet]
app.MapControllers();
app.MapGet("/", () => "Hello World!");

app.Run();
