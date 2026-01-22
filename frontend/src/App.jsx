import React, { useState, useEffect, useCallback } from 'react';
import apiService from './services/apiService';
import { addRecentCurrencyPair } from './utils/localStorage';
import MockDataBanner from './components/MockDataBanner';
import LiveRateDisplay from './components/LiveRateDisplay';
import CurrencyDropdown from './components/CurrencyDropdown';
import ConversionInput from './components/ConversionInput';
import SwapButton from './components/SwapButton';
import { MdRefresh, MdTrendingFlat } from 'react-icons/md';

function App() {
  // State
  const [currencies, setCurrencies] = useState([]);
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [amount, setAmount] = useState(100);
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [rate, setRate] = useState(0);
  const [timestamp, setTimestamp] = useState(null);
  const [isLiveData, setIsLiveData] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [converting, setConverting] = useState(false);

  // Fetch currencies on mount
  useEffect(() => {
    fetchCurrencies();
  }, []);

  // Convert currency when amount or currencies change (with debounce)
  useEffect(() => {
    if (amount > 0 && fromCurrency && toCurrency) {
      const timeoutId = setTimeout(() => {
        convertCurrency();
      }, 300); // 300ms debounce

      return () => clearTimeout(timeoutId);
    }
  }, [amount, fromCurrency, toCurrency]);

  // Fetch available currencies
  const fetchCurrencies = async () => {
    try {
      setLoading(true);
      const data = await apiService.getCurrencies();

      // Debug logging
      console.log('Received data:', data);
      console.log('Is array?', Array.isArray(data));
      console.log('Data type:', typeof data);

      // Ensure data is an array before setting
      if (Array.isArray(data)) {
        setCurrencies(data);
        setError(null);
      } else {
        console.error('Data is not an array. Received:', data);
        throw new Error('Invalid data format received');
      }
    } catch (err) {
      setError('Fehler beim Laden der Währungen. Bitte starten Sie das Backend.');
      console.error('Error fetching currencies:', err);
      // Set empty array on error to prevent crashes
      setCurrencies([]);
    } finally {
      setLoading(false);
    }
  };

  // Convert currency
  const convertCurrency = async () => {
    if (!amount || amount <= 0) {
      setConvertedAmount(0);
      return;
    }

    try {
      setConverting(true);
      const data = await apiService.convertCurrency(fromCurrency, toCurrency, amount);

      setConvertedAmount(data.convertedAmount);
      setRate(data.rate);
      setTimestamp(data.timestamp);
      setIsLiveData(data.isLiveData);
      setError(null);

      // Save to recent currencies
      addRecentCurrencyPair(fromCurrency, toCurrency);
    } catch (err) {
      setError('Fehler bei der Konvertierung');
      console.error('Error converting currency:', err);
    } finally {
      setConverting(false);
    }
  };

  // Swap currencies
  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    // Also swap amounts
    const temp = amount;
    setAmount(convertedAmount);
    setConvertedAmount(temp);
  };

  // Manual refresh
  const handleRefresh = () => {
    convertCurrency();
  };

  // Get currency symbols
  const getSymbol = (code) => {
    if (!Array.isArray(currencies) || currencies.length === 0) {
      return '';
    }
    const currency = currencies.find((c) => c.code === code);
    return currency?.symbol || '';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin-slow text-6xl text-white mb-4">
            <MdRefresh />
          </div>
          <p className="text-white text-lg">Lade Währungen...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen">
      {/* Mock Data Banner */}
      <MockDataBanner isLiveData={isLiveData} />

      {/* Main Container */}
      <div className={`w-full max-w-4xl mx-auto px-4 ${!isLiveData ? 'pt-20' : 'pt-8'}`}>
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 drop-shadow-lg">
            Currency Converter
          </h1>
          <p className="text-white/90 text-lg">
            Echtzeit-Währungsumrechnung mit Live-Wechselkursen
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-6 md:p-8 mb-6">
          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
              {error}
            </div>
          )}

          {/* Live Rate Display */}
          <LiveRateDisplay
            fromCurrency={fromCurrency}
            toCurrency={toCurrency}
            rate={rate}
            timestamp={timestamp}
            isLiveData={isLiveData}
          />

          {/* Currency Selection and Conversion */}
          <div className="space-y-6">
            {/* From Currency */}
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row gap-4 items-start md:items-end">
                <CurrencyDropdown
                  currencies={currencies}
                  value={fromCurrency}
                  onChange={setFromCurrency}
                  label="Von"
                />
                <ConversionInput
                  value={amount}
                  onChange={setAmount}
                  label="Betrag"
                  currencySymbol={getSymbol(fromCurrency)}
                />
              </div>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center">
              <SwapButton onSwap={handleSwap} />
            </div>

            {/* To Currency */}
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row gap-4 items-start md:items-end">
                <CurrencyDropdown
                  currencies={currencies}
                  value={toCurrency}
                  onChange={setToCurrency}
                  label="Nach"
                />
                <ConversionInput
                  value={convertedAmount}
                  onChange={() => {}}
                  label="Konvertierter Betrag"
                  currencySymbol={getSymbol(toCurrency)}
                  readOnly={true}
                />
              </div>
            </div>

            {/* Conversion Details */}
            {rate > 0 && (
              <div className="mt-6 p-4 bg-primary-50 rounded-lg">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2 text-gray-700">
                    <MdTrendingFlat className="text-primary-600 text-xl" />
                    <span className="text-sm">
                      Wechselkurs: <strong>1 {fromCurrency} = {rate.toFixed(4)} {toCurrency}</strong>
                    </span>
                  </div>
                  <button
                    onClick={handleRefresh}
                    disabled={converting}
                    className="flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 font-medium disabled:opacity-50"
                  >
                    <MdRefresh className={converting ? 'animate-spin' : ''} />
                    Aktualisieren
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-white/80 text-sm">
          <p>© 2026 Currency Converter | Powered by Exchange Rate API</p>
        </div>
      </div>
    </div>
  );
}

export default App;
