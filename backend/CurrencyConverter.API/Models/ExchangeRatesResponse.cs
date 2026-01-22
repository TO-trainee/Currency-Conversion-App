namespace CurrencyConverter.API.Models;

/// <summary>
/// Response model for exchange rates endpoint
/// </summary>
public class ExchangeRatesResponse
{
    /// <summary>
    /// Base currency (e.g., "EUR")
    /// </summary>
    public required string Base { get; set; }

    /// <summary>
    /// Dictionary of currency codes and their exchange rates relative to the base currency
    /// </summary>
    public required Dictionary<string, decimal> Rates { get; set; }

    /// <summary>
    /// Timestamp when the rates were last updated
    /// </summary>
    public required DateTime Timestamp { get; set; }

    /// <summary>
    /// Indicates whether the data is live or mock data
    /// </summary>
    public required bool IsLiveData { get; set; }
}
