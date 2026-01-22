namespace CurrencyConverter.API.Models;

/// <summary>
/// Response model for currency conversion endpoint
/// </summary>
public class ConversionResponse
{
    /// <summary>
    /// Source currency code (e.g., "USD")
    /// </summary>
    public required string From { get; set; }

    /// <summary>
    /// Target currency code (e.g., "EUR")
    /// </summary>
    public required string To { get; set; }

    /// <summary>
    /// Amount to convert
    /// </summary>
    public required decimal Amount { get; set; }

    /// <summary>
    /// Converted amount in target currency
    /// </summary>
    public required decimal ConvertedAmount { get; set; }

    /// <summary>
    /// Exchange rate used for conversion
    /// </summary>
    public required decimal Rate { get; set; }

    /// <summary>
    /// Timestamp when the rate was retrieved
    /// </summary>
    public required DateTime Timestamp { get; set; }

    /// <summary>
    /// Indicates whether the data is live or mock data
    /// </summary>
    public required bool IsLiveData { get; set; }
}
