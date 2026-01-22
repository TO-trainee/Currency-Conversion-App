using CurrencyConverter.API.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container
builder.Services.AddControllers();

// Add memory cache for exchange rates
builder.Services.AddMemoryCache();

// Add HTTP client factory for external API calls
builder.Services.AddHttpClient();

// Register custom services
builder.Services.AddScoped<IExchangeRateService, ExchangeRateService>();

// Register background service for periodic exchange rate updates
builder.Services.AddHostedService<ExchangeRateBackgroundService>();

// Add CORS policy to allow frontend access
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

// Add Swagger/OpenAPI documentation
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new()
    {
        Title = "Currency Converter API",
        Version = "v1",
        Description = "API for currency conversion with live exchange rates"
    });
});

// Configure Kestrel to listen on all network interfaces
builder.WebHost.ConfigureKestrel(options =>
{
    options.ListenAnyIP(5000); // Listen on port 5000 on all network interfaces
});

var app = builder.Build();

// Configure the HTTP request pipeline
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "Currency Converter API v1");
    });
}

// Enable CORS
app.UseCors("AllowFrontend");

// Map controllers
app.MapControllers();

// Log startup information
var logger = app.Services.GetRequiredService<ILogger<Program>>();
logger.LogInformation("Currency Converter API starting...");
logger.LogInformation("API is listening on http://0.0.0.0:5000");
logger.LogInformation("Swagger UI available at http://localhost:5000/swagger");

app.Run();
