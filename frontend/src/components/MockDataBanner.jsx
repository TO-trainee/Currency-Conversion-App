import React from 'react';
import { MdWarning } from 'react-icons/md';

/**
 * Banner component to display when mock data is being used
 * @param {boolean} isLiveData - Whether the data is live or mock
 */
const MockDataBanner = ({ isLiveData }) => {
  if (isLiveData) return null;

  return (
    <div className="fixed top-0 left-0 right-0 bg-yellow-500 text-white px-4 py-3 shadow-lg z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
        <MdWarning className="text-2xl flex-shrink-0" />
        <p className="text-sm md:text-base font-medium text-center">
          Achtung: Es werden Mock-Daten verwendet. Keine Live-Wechselkurse verfügbar.
        </p>
      </div>
    </div>
  );
};

export default MockDataBanner;
