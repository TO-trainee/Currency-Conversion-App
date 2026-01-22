import React from 'react';
import { FaCircle } from 'react-icons/fa';
import { formatNumberGerman } from '../utils/formatNumber';

/**
 * Displays the current exchange rate between two currencies with status indicator
 * @param {string} fromCurrency - Source currency code
 * @param {string} toCurrency - Target currency code
 * @param {number} rate - Exchange rate
 * @param {string} timestamp - Last update timestamp
 * @param {boolean} isLiveData - Whether data is live or mock
 */
const LiveRateDisplay = ({ fromCurrency, toCurrency, rate, timestamp, isLiveData }) => {
  if (!rate || !fromCurrency || !toCurrency) return null;

  const formattedRate = formatNumberGerman(rate, 4);
  const date = timestamp ? new Date(timestamp) : new Date();
  const timeString = date.toLocaleTimeString('de-DE');

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-md p-4 mb-6">
      <div className="flex items-center justify-between flex-wrap gap-2">
        {/* Exchange Rate */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold text-gray-800">
            1 {fromCurrency} = {formattedRate} {toCurrency}
          </span>
        </div>

        {/* Status Indicator */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <FaCircle
              className={`text-xs ${isLiveData ? 'text-green-500' : 'text-red-500'}`}
            />
            <span className="text-sm text-gray-600">
              {isLiveData ? 'Live-Daten' : 'Mock-Daten'}
            </span>
          </div>

          {/* Last Update */}
          <span className="text-xs text-gray-500">
            Aktualisiert: {timeString}
          </span>
        </div>
      </div>
    </div>
  );
};

export default LiveRateDisplay;
