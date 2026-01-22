import axios from 'axios';

// API base URL - can be configured via environment variable
// Use relative URL to leverage Vite proxy in development
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * API Service for currency conversion operations
 */
const apiService = {
  /**
   * Fetches current exchange rates
   * @returns {Promise<Object>} Exchange rates response
   */
  getExchangeRates: async () => {
    try {
      const response = await apiClient.get('/rates');
      return response.data;
    } catch (error) {
      console.error('Error fetching exchange rates:', error);
      throw error;
    }
  },

  /**
   * Converts an amount from one currency to another
   * @param {string} from - Source currency code
   * @param {string} to - Target currency code
   * @param {number} amount - Amount to convert
   * @returns {Promise<Object>} Conversion result
   */
  convertCurrency: async (from, to, amount) => {
    try {
      const response = await apiClient.get('/convert', {
        params: { from, to, amount },
      });
      return response.data;
    } catch (error) {
      console.error('Error converting currency:', error);
      throw error;
    }
  },

  /**
   * Fetches list of available currencies
   * @returns {Promise<Array>} List of currency information
   */
  getCurrencies: async () => {
    try {
      const response = await apiClient.get('/currencies');
      return response.data;
    } catch (error) {
      console.error('Error fetching currencies:', error);
      throw error;
    }
  },
};

export default apiService;
