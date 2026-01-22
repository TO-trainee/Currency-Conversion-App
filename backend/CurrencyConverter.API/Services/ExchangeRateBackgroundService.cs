namespace CurrencyConverter.API.Services;

/// <summary>
/// Background service that polls exchange rates every 60 seconds
/// </summary>
public class ExchangeRateBackgroundService : BackgroundService
{
    private readonly IServiceProvider _serviceProvider;
    private readonly ILogger<ExchangeRateBackgroundService> _logger;
    private readonly IConfiguration _configuration;

    public ExchangeRateBackgroundService(
        IServiceProvider serviceProvider,
        ILogger<ExchangeRateBackgroundService> logger,
        IConfiguration configuration)
    {
        _serviceProvider = serviceProvider;
        _logger = logger;
        _configuration = configuration;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        _logger.LogInformation("Exchange Rate Background Service is starting");

        // Get update interval from configuration (default 60 seconds)
        var updateIntervalSeconds = _configuration.GetValue<int>("ExchangeRateApi:UpdateIntervalSeconds", 60);

        // Initial fetch
        await FetchRatesAsync();

        // Start periodic fetching
        using var timer = new PeriodicTimer(TimeSpan.FromSeconds(updateIntervalSeconds));

        try
        {
            while (await timer.WaitForNextTickAsync(stoppingToken))
            {
                await FetchRatesAsync();
            }
        }
        catch (OperationCanceledException)
        {
            _logger.LogInformation("Exchange Rate Background Service is stopping");
        }
    }

    private async Task FetchRatesAsync()
    {
        try
        {
            using var scope = _serviceProvider.CreateScope();
            var exchangeRateService = scope.ServiceProvider.GetRequiredService<IExchangeRateService>();

            var success = await exchangeRateService.FetchLatestRatesAsync();

            if (success)
            {
                _logger.LogInformation("Exchange rates updated successfully at {Time}", DateTime.UtcNow);
            }
            else
            {
                _logger.LogWarning("Failed to update exchange rates, using fallback data at {Time}", DateTime.UtcNow);
            }
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error in background service while fetching exchange rates");
        }
    }

    public override async Task StopAsync(CancellationToken stoppingToken)
    {
        _logger.LogInformation("Exchange Rate Background Service is stopping");
        await base.StopAsync(stoppingToken);
    }
}
