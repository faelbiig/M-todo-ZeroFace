
import React from 'react';

const ZeroFaceLogo: React.FC = () => {
  return (
    <div className="flex items-center justify-center space-x-4">
      <svg width="60" height="60" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 70V10H30L50 40L30 70H10Z" fill="white"/>
        <path d="M70 10V70H50L30 40L50 10H70Z" fill="white"/>
      </svg>
      <div className="text-white text-left">
        <div className="text-sm font-light tracking-widest">MÉTODO</div>
        <div className="text-3xl font-extrabold tracking-wider">ZEROFACE</div>
      </div>
    </div>
  );
};

export default ZeroFaceLogo;
