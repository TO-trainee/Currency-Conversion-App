/**
 * Formats a number according to German locale
 * - Thousands separator: . (dot)
 * - Decimal separator: , (comma)
 * - 2 decimal places
 *
 * @param {number} number - The number to format
 * @param {number} decimals - Number of decimal places (default: 2)
 * @returns {string} Formatted number string
 */
export const formatNumberGerman = (number, decimals = 2) => {
  if (number === null || number === undefined || isNaN(number)) {
    return '0,00';
  }

  return new Intl.NumberFormat('de-DE', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(number);
};

/**
 * Parses a German-formatted number string to a float
 * Converts dots (thousands) and commas (decimals) to standard format
 *
 * @param {string} germanNumber - German formatted number string (e.g., "1.234,56")
 * @returns {number} Parsed number
 */
export const parseGermanNumber = (germanNumber) => {
  if (!germanNumber || typeof germanNumber !== 'string') {
    return 0;
  }

  // Remove thousands separators (dots) and replace decimal comma with dot
  const normalized = germanNumber
    .replace(/\./g, '') // Remove dots
    .replace(/,/g, '.'); // Replace comma with dot

  const parsed = parseFloat(normalized);
  return isNaN(parsed) ? 0 : parsed;
};

/**
 * Formats a number for input field with German format
 * Allows partial input (e.g., "1," or "1.234,")
 *
 * @param {string} input - Current input value
 * @returns {string} Formatted input value
 */
export const formatInputGerman = (input) => {
  if (!input) return '';

  // Remove all characters except digits, dots, and commas
  let cleaned = input.replace(/[^\d.,]/g, '');

  // Allow only one comma for decimal separator
  const commaParts = cleaned.split(',');
  if (commaParts.length > 2) {
    cleaned = commaParts[0] + ',' + commaParts.slice(1).join('');
  }

  // Limit decimal places to 2
  if (commaParts.length === 2) {
    const decimalPart = commaParts[1].slice(0, 2);
    cleaned = commaParts[0] + (decimalPart ? ',' + decimalPart : ',');
  }

  return cleaned;
};

/**
 * Formats currency with symbol
 *
 * @param {number} amount - Amount to format
 * @param {string} symbol - Currency symbol
 * @param {boolean} symbolAfter - Place symbol after amount (default: true for EUR)
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, symbol = '€', symbolAfter = true) => {
  const formatted = formatNumberGerman(amount, 2);
  return symbolAfter ? `${formatted} ${symbol}` : `${symbol} ${formatted}`;
};
