using CurrencyConverter.API.Models;
using CurrencyConverter.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace CurrencyConverter.API.Controllers;

/// <summary>
/// Controller for currency conversion and exchange rate operations
/// </summary>
[ApiController]
[Route("api")]
public class CurrencyController : ControllerBase
{
    private readonly IExchangeRateService _exchangeRateService;
    private readonly ILogger<CurrencyController> _logger;

    public CurrencyController(
        IExchangeRateService exchangeRateService,
        ILogger<CurrencyController> logger)
    {
        _exchangeRateService = exchangeRateService;
        _logger = logger;
    }

    /// <summary>
    /// Gets current exchange rates for all currencies
    /// </summary>
    /// <returns>Exchange rates response with base currency and rates</returns>
    /// <response code="200">Returns the exchange rates</response>
    /// <response code="500">If there was an internal server error</response>
    [HttpGet("rates")]
    [ProducesResponseType(typeof(ExchangeRatesResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status500InternalServerError)]
    public async Task<ActionResult<ExchangeRatesResponse>> GetRates()
    {
        try
        {
            _logger.LogInformation("GET /api/rates - Fetching exchange rates");
            var rates = await _exchangeRateService.GetExchangeRatesAsync();
            return Ok(rates);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error fetching exchange rates");
            return StatusCode(500, new { error = "An error occurred while fetching exchange rates" });
        }
    }

    /// <summary>
    /// Converts an amount from one currency to another
    /// </summary>
    /// <param name="from">Source currency code (e.g., "USD")</param>
    /// <param name="to">Target currency code (e.g., "EUR")</param>
    /// <param name="amount">Amount to convert</param>
    /// <returns>Conversion result with converted amount and rate</returns>
    /// <response code="200">Returns the conversion result</response>
    /// <response code="400">If the request parameters are invalid</response>
    /// <response code="500">If there was an internal server error</response>
    [HttpGet("convert")]
    [ProducesResponseType(typeof(ConversionResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status500InternalServerError)]
    public async Task<ActionResult<ConversionResponse>> ConvertCurrency(
        [FromQuery] string from,
        [FromQuery] string to,
        [FromQuery] decimal amount)
    {
        try
        {
            // Validate input
            if (string.IsNullOrWhiteSpace(from))
            {
                _logger.LogWarning("Invalid 'from' parameter");
                return BadRequest(new { error = "Source currency ('from') is required" });
            }

            if (string.IsNullOrWhiteSpace(to))
            {
                _logger.LogWarning("Invalid 'to' parameter");
                return BadRequest(new { error = "Target currency ('to') is required" });
            }

            if (amount <= 0)
            {
                _logger.LogWarning("Invalid amount: {Amount}", amount);
                return BadRequest(new { error = "Amount must be greater than zero" });
            }

            _logger.LogInformation("GET /api/convert - Converting {Amount} {From} to {To}", amount, from, to);

            var result = await _exchangeRateService.ConvertCurrencyAsync(from.ToUpper(), to.ToUpper(), amount);

            if (result == null)
            {
                _logger.LogWarning("Conversion failed - invalid currency codes");
                return BadRequest(new { error = "Invalid currency code(s)" });
            }

            return Ok(result);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error converting currency");
            return StatusCode(500, new { error = "An error occurred while converting currency" });
        }
    }

    /// <summary>
    /// Gets list of all available currencies
    /// </summary>
    /// <returns>List of currency information including code, name, and symbol</returns>
    /// <response code="200">Returns the list of available currencies</response>
    /// <response code="500">If there was an internal server error</response>
    [HttpGet("currencies")]
    [ProducesResponseType(typeof(List<CurrencyInfo>), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status500InternalServerError)]
    public ActionResult<List<CurrencyInfo>> GetCurrencies()
    {
        try
        {
            _logger.LogInformation("GET /api/currencies - Fetching available currencies");
            var currencies = _exchangeRateService.GetAvailableCurrencies();
            return Ok(currencies);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error fetching currencies");
            return StatusCode(500, new { error = "An error occurred while fetching currencies" });
        }
    }
}
