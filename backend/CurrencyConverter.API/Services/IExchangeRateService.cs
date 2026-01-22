using CurrencyConverter.API.Models;

namespace CurrencyConverter.API.Services;

/// <summary>
/// Interface for exchange rate operations
/// </summary>
public interface IExchangeRateService
{
    /// <summary>
    /// Gets current exchange rates from cache or fetches new ones
    /// </summary>
    /// <returns>Exchange rates response with base currency and rates</returns>
    Task<ExchangeRatesResponse> GetExchangeRatesAsync();

    /// <summary>
    /// Converts an amount from one currency to another
    /// </summary>
    /// <param name="from">Source currency code</param>
    /// <param name="to">Target currency code</param>
    /// <param name="amount">Amount to convert</param>
    /// <returns>Conversion response with converted amount and rate</returns>
    Task<ConversionResponse?> ConvertCurrencyAsync(string from, string to, decimal amount);

    /// <summary>
    /// Gets list of all available currencies
    /// </summary>
    /// <returns>List of currency information</returns>
    List<CurrencyInfo> GetAvailableCurrencies();

    /// <summary>
    /// Fetches latest exchange rates from external API
    /// </summary>
    /// <returns>True if successful, false otherwise</returns>
    Task<bool> FetchLatestRatesAsync();
}
