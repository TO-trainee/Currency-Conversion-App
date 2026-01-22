import React, { useState, useEffect, useRef } from 'react';
import { MdKeyboardArrowDown, MdSearch, MdClose } from 'react-icons/md';
import { FaStar } from 'react-icons/fa';
import { getRecentCurrencies } from '../utils/localStorage';

/**
 * Dropdown component for selecting a currency with search functionality
 * Shows recently used currencies at the top
 *
 * @param {Array} currencies - List of available currencies
 * @param {string} value - Currently selected currency code
 * @param {function} onChange - Callback when currency is selected
 * @param {string} label - Label for the dropdown
 */
const CurrencyDropdown = ({ currencies, value, onChange, label }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [recentCurrencies, setRecentCurrencies] = useState([]);
  const dropdownRef = useRef(null);

  // Load recent currencies on mount
  useEffect(() => {
    setRecentCurrencies(getRecentCurrencies());
  }, [isOpen]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter currencies based on search term
  const filteredCurrencies = currencies.filter((currency) => {
    const search = searchTerm.toLowerCase();
    return (
      currency.code.toLowerCase().includes(search) ||
      currency.name.toLowerCase().includes(search)
    );
  });

  // Get recent currencies that exist in the currencies list
  const recentCurrenciesList = recentCurrencies
    .map((code) => currencies.find((c) => c.code === code))
    .filter(Boolean);

  // Get other currencies (not recent)
  const otherCurrencies = filteredCurrencies.filter(
    (currency) => !recentCurrencies.includes(currency.code)
  );

  const selectedCurrency = currencies.find((c) => c.code === value);

  const handleSelect = (currency) => {
    onChange(currency.code);
    setIsOpen(false);
    setSearchTerm('');
  };

  return (
    <div className="flex-1 min-w-[200px]" ref={dropdownRef}>
      {/* Label */}
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}

      {/* Selected Value Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-left shadow-sm hover:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{selectedCurrency?.symbol || '?'}</span>
            <div>
              <div className="font-semibold text-gray-900">
                {selectedCurrency?.code || 'Select'}
              </div>
              <div className="text-xs text-gray-500">
                {selectedCurrency?.name || 'Select currency'}
              </div>
            </div>
          </div>
          <MdKeyboardArrowDown
            className={`text-2xl text-gray-400 transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </div>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute z-50 mt-2 w-full md:w-96 bg-white border border-gray-300 rounded-lg shadow-xl max-h-96 overflow-hidden">
          {/* Search Input */}
          <div className="p-3 border-b border-gray-200">
            <div className="relative">
              <MdSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
              <input
                type="text"
                placeholder="Suche Währung..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                autoFocus
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <MdClose className="text-xl" />
                </button>
              )}
            </div>
          </div>

          {/* Currency List */}
          <div className="overflow-y-auto max-h-80">
            {/* Recent Currencies Section */}
            {!searchTerm && recentCurrenciesList.length > 0 && (
              <div className="border-b border-gray-200">
                <div className="px-3 py-2 bg-gray-50 text-xs font-semibold text-gray-600 flex items-center gap-1">
                  <FaStar className="text-yellow-500" />
                  Kürzlich verwendet
                </div>
                {recentCurrenciesList.map((currency) => (
                  <button
                    key={`recent-${currency.code}`}
                    onClick={() => handleSelect(currency)}
                    className={`w-full px-4 py-3 text-left hover:bg-primary-50 transition-colors ${
                      currency.code === value ? 'bg-primary-100' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{currency.symbol}</span>
                      <div>
                        <div className="font-semibold text-gray-900">
                          {currency.code}
                        </div>
                        <div className="text-xs text-gray-500">
                          {currency.name}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Other Currencies */}
            {otherCurrencies.length > 0 ? (
              otherCurrencies.map((currency) => (
                <button
                  key={currency.code}
                  onClick={() => handleSelect(currency)}
                  className={`w-full px-4 py-3 text-left hover:bg-primary-50 transition-colors ${
                    currency.code === value ? 'bg-primary-100' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{currency.symbol}</span>
                    <div>
                      <div className="font-semibold text-gray-900">
                        {currency.code}
                      </div>
                      <div className="text-xs text-gray-500">
                        {currency.name}
                      </div>
                    </div>
                  </div>
                </button>
              ))
            ) : (
              <div className="px-4 py-8 text-center text-gray-500">
                Keine Währungen gefunden
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CurrencyDropdown;
