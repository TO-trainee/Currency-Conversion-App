/**
 * LocalStorage utility for managing recently used currencies
 */

const RECENT_CURRENCIES_KEY = 'recentCurrencies';
const MAX_RECENT_CURRENCIES = 5;

/**
 * Gets recently used currencies from localStorage
 * @returns {Array<string>} Array of currency codes
 */
export const getRecentCurrencies = () => {
  try {
    const stored = localStorage.getItem(RECENT_CURRENCIES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return [];
  }
};

/**
 * Adds a currency to recently used list
 * Maintains a maximum of 5 currencies, with most recent first
 *
 * @param {string} currencyCode - Currency code to add (e.g., "USD")
 */
export const addRecentCurrency = (currencyCode) => {
  try {
    if (!currencyCode) return;

    let recent = getRecentCurrencies();

    // Remove if already exists
    recent = recent.filter(code => code !== currencyCode);

    // Add to beginning
    recent.unshift(currencyCode);

    // Limit to max number
    recent = recent.slice(0, MAX_RECENT_CURRENCIES);

    localStorage.setItem(RECENT_CURRENCIES_KEY, JSON.stringify(recent));
  } catch (error) {
    console.error('Error writing to localStorage:', error);
  }
};

/**
 * Adds a currency pair to recently used list
 * @param {string} fromCurrency - Source currency code
 * @param {string} toCurrency - Target currency code
 */
export const addRecentCurrencyPair = (fromCurrency, toCurrency) => {
  addRecentCurrency(fromCurrency);
  addRecentCurrency(toCurrency);
};

/**
 * Clears all recently used currencies
 */
export const clearRecentCurrencies = () => {
  try {
    localStorage.removeItem(RECENT_CURRENCIES_KEY);
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
};

/**
 * Checks if a currency is in the recent list
 * @param {string} currencyCode - Currency code to check
 * @returns {boolean} True if currency is recent
 */
export const isRecentCurrency = (currencyCode) => {
  const recent = getRecentCurrencies();
  return recent.includes(currencyCode);
};
