import React from 'react';

interface InterestCardProps {
  label: string;
  selected: boolean;
  onClick: () => void;
}

const InterestCard: React.FC<InterestCardProps> = ({ label, selected, onClick }) => {
  return (
    <div className="flex justify-center">
      <button
        onClick={onClick}
        className={`w-80 text-sm text-left px-4 py-1 rounded-xl border-2 mb-2 cursor-pointer hover:bg-gray-300
          ${selected ? 'bg-blue-100 border-blue-500 text-blue-700' : 'bg-gray-50 border-gray-200 text-blue-900 font-semibold'}`}
      >
        {label}
      </button>
    </div>
  );
};

export default InterestCard;
