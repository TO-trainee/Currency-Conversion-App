namespace CurrencyConverter.API.Models;

/// <summary>
/// Represents information about a currency
/// </summary>
public class CurrencyInfo
{
    /// <summary>
    /// ISO 4217 currency code (e.g., "USD", "EUR")
    /// </summary>
    public required string Code { get; set; }

    /// <summary>
    /// Full name of the currency (e.g., "US Dollar", "Euro")
    /// </summary>
    public required string Name { get; set; }

    /// <summary>
    /// Currency symbol (e.g., "$", "€")
    /// </summary>
    public required string Symbol { get; set; }
}
