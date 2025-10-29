
import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  const progressPercentage = ((current + 1) / total) * 100;

  return (
    <div className="w-full max-w-lg mx-auto bg-gray-800 rounded-full h-2.5 mb-4 border border-gray-700">
      <div
        className="bg-gradient-to-r from-green-400 to-green-600 h-2.5 rounded-full transition-all duration-500 ease-out"
        style={{ width: `${progressPercentage}%` }}
      ></div>
    </div>
  );
};

export default ProgressBar;
