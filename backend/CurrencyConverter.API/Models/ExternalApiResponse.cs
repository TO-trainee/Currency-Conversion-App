using System.Text.Json.Serialization;

namespace CurrencyConverter.API.Models;

/// <summary>
/// Internal model for external API responses
/// </summary>
public class ExternalApiResponse
{
    [JsonPropertyName("base")]
    public string? Base { get; set; }

    [JsonPropertyName("rates")]
    public Dictionary<string, decimal>? Rates { get; set; }

    [JsonPropertyName("date")]
    public string? Date { get; set; }

    [JsonPropertyName("time_last_updated")]
    public long? TimeLastUpdated { get; set; }
}
