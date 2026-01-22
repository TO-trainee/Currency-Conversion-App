using CurrencyConverter.API.Models;
using Microsoft.Extensions.Caching.Memory;
using System.Text.Json;

namespace CurrencyConverter.API.Services;

/// <summary>
/// Service for managing exchange rates with caching and fallback to mock data
/// </summary>
public class ExchangeRateService : IExchangeRateService
{
    private readonly IMemoryCache _cache;
    private readonly IHttpClientFactory _httpClientFactory;
    private readonly ILogger<ExchangeRateService> _logger;
    private readonly IConfiguration _configuration;
    private const string CACHE_KEY_RATES = "exchange_rates";
    private const string CACHE_KEY_IS_LIVE = "is_live_data";
    private const string CACHE_KEY_TIMESTAMP = "rates_timestamp";

    // Comprehensive list of major currencies with their details
    private readonly List<CurrencyInfo> _availableCurrencies = new()
    {
        new CurrencyInfo { Code = "USD", Name = "US Dollar", Symbol = "$" },
        new CurrencyInfo { Code = "EUR", Name = "Euro", Symbol = "€" },
        new CurrencyInfo { Code = "GBP", Name = "British Pound", Symbol = "£" },
        new CurrencyInfo { Code = "JPY", Name = "Japanese Yen", Symbol = "¥" },
        new CurrencyInfo { Code = "CHF", Name = "Swiss Franc", Symbol = "CHF" },
        new CurrencyInfo { Code = "CAD", Name = "Canadian Dollar", Symbol = "C$" },
        new CurrencyInfo { Code = "AUD", Name = "Australian Dollar", Symbol = "A$" },
        new CurrencyInfo { Code = "NZD", Name = "New Zealand Dollar", Symbol = "NZ$" },
        new CurrencyInfo { Code = "CNY", Name = "Chinese Yuan", Symbol = "¥" },
        new CurrencyInfo { Code = "INR", Name = "Indian Rupee", Symbol = "₹" },
        new CurrencyInfo { Code = "BRL", Name = "Brazilian Real", Symbol = "R$" },
        new CurrencyInfo { Code = "ZAR", Name = "South African Rand", Symbol = "R" },
        new CurrencyInfo { Code = "RUB", Name = "Russian Ruble", Symbol = "₽" },
        new CurrencyInfo { Code = "KRW", Name = "South Korean Won", Symbol = "₩" },
        new CurrencyInfo { Code = "SGD", Name = "Singapore Dollar", Symbol = "S$" },
        new CurrencyInfo { Code = "HKD", Name = "Hong Kong Dollar", Symbol = "HK$" },
        new CurrencyInfo { Code = "NOK", Name = "Norwegian Krone", Symbol = "kr" },
        new CurrencyInfo { Code = "SEK", Name = "Swedish Krona", Symbol = "kr" },
        new CurrencyInfo { Code = "DKK", Name = "Danish Krone", Symbol = "kr" },
        new CurrencyInfo { Code = "PLN", Name = "Polish Zloty", Symbol = "zł" },
        new CurrencyInfo { Code = "CZK", Name = "Czech Koruna", Symbol = "Kč" },
        new CurrencyInfo { Code = "HUF", Name = "Hungarian Forint", Symbol = "Ft" },
        new CurrencyInfo { Code = "TRY", Name = "Turkish Lira", Symbol = "₺" },
        new CurrencyInfo { Code = "MXN", Name = "Mexican Peso", Symbol = "$" },
        new CurrencyInfo { Code = "AED", Name = "UAE Dirham", Symbol = "د.إ" },
        new CurrencyInfo { Code = "SAR", Name = "Saudi Riyal", Symbol = "﷼" },
        new CurrencyInfo { Code = "THB", Name = "Thai Baht", Symbol = "฿" },
        new CurrencyInfo { Code = "MYR", Name = "Malaysian Ringgit", Symbol = "RM" },
        new CurrencyInfo { Code = "IDR", Name = "Indonesian Rupiah", Symbol = "Rp" },
        new CurrencyInfo { Code = "PHP", Name = "Philippine Peso", Symbol = "₱" }
    };

    public ExchangeRateService(
        IMemoryCache cache,
        IHttpClientFactory httpClientFactory,
        ILogger<ExchangeRateService> logger,
        IConfiguration configuration)
    {
        _cache = cache;
        _httpClientFactory = httpClientFactory;
        _logger = logger;
        _configuration = configuration;
    }

    public async Task<ExchangeRatesResponse> GetExchangeRatesAsync()
    {
        // Try to get rates from cache
        if (_cache.TryGetValue(CACHE_KEY_RATES, out Dictionary<string, decimal>? cachedRates) &&
            _cache.TryGetValue(CACHE_KEY_IS_LIVE, out bool isLive) &&
            _cache.TryGetValue(CACHE_KEY_TIMESTAMP, out DateTime timestamp) &&
            cachedRates != null)
        {
            _logger.LogInformation("Using cached exchange rates");
            return new ExchangeRatesResponse
            {
                Base = "USD",
                Rates = cachedRates,
                Timestamp = timestamp,
                IsLiveData = isLive
            };
        }

        // If not in cache, fetch new rates
        await FetchLatestRatesAsync();

        // Return from cache after fetching
        if (_cache.TryGetValue(CACHE_KEY_RATES, out cachedRates) &&
            _cache.TryGetValue(CACHE_KEY_IS_LIVE, out isLive) &&
            _cache.TryGetValue(CACHE_KEY_TIMESTAMP, out timestamp) &&
            cachedRates != null)
        {
            return new ExchangeRatesResponse
            {
                Base = "USD",
                Rates = cachedRates,
                Timestamp = timestamp,
                IsLiveData = isLive
            };
        }

        // Fallback to mock data if everything fails
        var mockRates = GetMockRates();
        return new ExchangeRatesResponse
        {
            Base = "USD",
            Rates = mockRates,
            Timestamp = DateTime.UtcNow,
            IsLiveData = false
        };
    }

    public async Task<ConversionResponse?> ConvertCurrencyAsync(string from, string to, decimal amount)
    {
        var rates = await GetExchangeRatesAsync();

        // Validate currency codes
        if (!rates.Rates.ContainsKey(from) && from != rates.Base)
        {
            _logger.LogWarning("Invalid source currency: {From}", from);
            return null;
        }

        if (!rates.Rates.ContainsKey(to) && to != rates.Base)
        {
            _logger.LogWarning("Invalid target currency: {To}", to);
            return null;
        }

        // Calculate conversion rate
        decimal fromRate = from == rates.Base ? 1 : rates.Rates[from];
        decimal toRate = to == rates.Base ? 1 : rates.Rates[to];
        decimal conversionRate = toRate / fromRate;
        decimal convertedAmount = amount * conversionRate;

        _logger.LogInformation("Converted {Amount} {From} to {ConvertedAmount} {To} (Rate: {Rate})",
            amount, from, convertedAmount, to, conversionRate);

        return new ConversionResponse
        {
            From = from,
            To = to,
            Amount = amount,
            ConvertedAmount = Math.Round(convertedAmount, 2),
            Rate = Math.Round(conversionRate, 4),
            Timestamp = rates.Timestamp,
            IsLiveData = rates.IsLiveData
        };
    }

    public List<CurrencyInfo> GetAvailableCurrencies()
    {
        return _availableCurrencies;
    }

    public async Task<bool> FetchLatestRatesAsync()
    {
        try
        {
            _logger.LogInformation("Fetching exchange rates from external API...");

            var baseUrl = _configuration["ExchangeRateApi:BaseUrl"] ?? "https://api.exchangerate-api.com/v4/latest/";
            var client = _httpClientFactory.CreateClient();
            client.Timeout = TimeSpan.FromSeconds(10);

            var response = await client.GetAsync($"{baseUrl}USD");

            if (response.IsSuccessStatusCode)
            {
                var content = await response.Content.ReadAsStringAsync();
                var apiResponse = JsonSerializer.Deserialize<ExternalApiResponse>(content);

                if (apiResponse?.Rates != null)
                {
                    var rates = apiResponse.Rates;
                    var timestamp = DateTime.UtcNow;

                    // Store in cache
                    _cache.Set(CACHE_KEY_RATES, rates, TimeSpan.FromMinutes(2));
                    _cache.Set(CACHE_KEY_IS_LIVE, true, TimeSpan.FromMinutes(2));
                    _cache.Set(CACHE_KEY_TIMESTAMP, timestamp, TimeSpan.FromMinutes(2));

                    _logger.LogInformation("Successfully fetched and cached {Count} exchange rates", rates.Count);
                    return true;
                }
            }

            _logger.LogWarning("API request failed with status code: {StatusCode}", response.StatusCode);
            StoreMockDataInCache();
            return false;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error fetching exchange rates from external API");
            StoreMockDataInCache();
            return false;
        }
    }

    private void StoreMockDataInCache()
    {
        _logger.LogWarning("Using mock exchange rates data");
        var mockRates = GetMockRates();
        var timestamp = DateTime.UtcNow;

        _cache.Set(CACHE_KEY_RATES, mockRates, TimeSpan.FromMinutes(2));
        _cache.Set(CACHE_KEY_IS_LIVE, false, TimeSpan.FromMinutes(2));
        _cache.Set(CACHE_KEY_TIMESTAMP, timestamp, TimeSpan.FromMinutes(2));
    }

    private Dictionary<string, decimal> GetMockRates()
    {
        // Mock exchange rates (USD as base)
        return new Dictionary<string, decimal>
        {
            { "EUR", 0.92m },
            { "GBP", 0.79m },
            { "JPY", 149.50m },
            { "CHF", 0.88m },
            { "CAD", 1.36m },
            { "AUD", 1.53m },
            { "NZD", 1.67m },
            { "CNY", 7.24m },
            { "INR", 83.12m },
            { "BRL", 4.98m },
            { "ZAR", 18.75m },
            { "RUB", 92.50m },
            { "KRW", 1320.00m },
            { "SGD", 1.35m },
            { "HKD", 7.83m },
            { "NOK", 10.82m },
            { "SEK", 10.58m },
            { "DKK", 6.87m },
            { "PLN", 4.02m },
            { "CZK", 23.15m },
            { "HUF", 358.50m },
            { "TRY", 32.45m },
            { "MXN", 17.12m },
            { "AED", 3.67m },
            { "SAR", 3.75m },
            { "THB", 35.20m },
            { "MYR", 4.72m },
            { "IDR", 15650.00m },
            { "PHP", 56.25m }
        };
    }
}
