import React, { useState, useEffect } from 'react';
import { formatInputGerman, parseGermanNumber, formatNumberGerman } from '../utils/formatNumber';

/**
 * Input component for entering amounts with German number formatting
 * - Thousands separator: . (dot)
 * - Decimal separator: , (comma)
 * - Real-time formatting
 *
 * @param {number} value - Current value
 * @param {function} onChange - Callback when value changes
 * @param {string} label - Label for the input
 * @param {string} currencySymbol - Currency symbol to display
 * @param {boolean} readOnly - Whether the input is read-only
 */
const ConversionInput = ({ value, onChange, label, currencySymbol, readOnly = false }) => {
  const [displayValue, setDisplayValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  // Update display value when value prop changes (external update)
  useEffect(() => {
    if (!isFocused && value !== null && value !== undefined) {
      setDisplayValue(formatNumberGerman(value, 2));
    }
  }, [value, isFocused]);

  const handleChange = (e) => {
    if (readOnly) return;

    const inputValue = e.target.value;
    const formatted = formatInputGerman(inputValue);
    setDisplayValue(formatted);

    // Parse and notify parent
    const numericValue = parseGermanNumber(formatted);
    onChange(numericValue);
  };

  const handleFocus = () => {
    setIsFocused(true);
    // Show current value without formatting for easier editing
    if (value) {
      setDisplayValue(formatNumberGerman(value, 2));
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    // Format the value when user leaves the field
    if (value !== null && value !== undefined) {
      setDisplayValue(formatNumberGerman(value, 2));
    }
  };

  return (
    <div className="flex-1 min-w-[200px]">
      {/* Label */}
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}

      {/* Input with Currency Symbol */}
      <div className="relative">
        <input
          type="text"
          inputMode="decimal"
          value={displayValue}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          readOnly={readOnly}
          placeholder="0,00"
          className={`
            w-full px-4 py-3 pr-16 text-lg font-semibold
            border border-gray-300 rounded-lg
            focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
            ${readOnly ? 'bg-gray-50 text-gray-700' : 'bg-white text-gray-900'}
            transition-colors shadow-sm
          `}
        />
        {currencySymbol && (
          <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-lg font-semibold text-gray-500">
            {currencySymbol}
          </span>
        )}
      </div>

      {/* Helper text */}
      {!readOnly && (
        <p className="mt-1 text-xs text-gray-500">
          Format: 1.234,56 (Punkt als Tausender, Komma als Dezimal)
        </p>
      )}
    </div>
  );
};

export default ConversionInput;
