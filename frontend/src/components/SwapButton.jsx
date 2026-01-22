import React, { useState } from 'react';
import { MdSwapVert } from 'react-icons/md';

/**
 * Button to swap source and target currencies with animation
 * @param {function} onSwap - Callback function when button is clicked
 */
const SwapButton = ({ onSwap }) => {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    setIsAnimating(true);
    onSwap();

    // Reset animation after it completes
    setTimeout(() => {
      setIsAnimating(false);
    }, 300);
  };

  return (
    <div className="flex items-center justify-center px-4 py-2">
      <button
        onClick={handleClick}
        className={`
          bg-white hover:bg-primary-50
          text-primary-600 hover:text-primary-700
          rounded-full p-3 shadow-lg
          transition-all duration-300
          hover:shadow-xl hover:scale-110
          focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
          ${isAnimating ? 'rotate-180' : 'rotate-0'}
        `}
        aria-label="Währungen tauschen"
        title="Währungen tauschen"
      >
        <MdSwapVert className="text-2xl" />
      </button>
    </div>
  );
};

export default SwapButton;
