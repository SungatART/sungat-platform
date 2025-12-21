import React from 'react';

const Logo = ({ className = '' }: { className?: string }) => {
  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <div className="relative">
        {/* Your existing logo */}
        <img 
          src="/sungat-logo.png" 
          alt="SUNGAT Logo" 
          className="h-10 w-auto md:h-12"
        />
        
        {/* Christmas Hat Overlay - Even smaller and better positioned */}
        <svg
          className="absolute top-0 right-0 h-5 w-5 md:h-7 md:w-7"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            d="M30,15 L70,15 C75,15 80,20 80,25 L80,35 C80,40 75,45 70,45 L30,45 C25,45 20,40 20,35 L20,25 C20,20 25,15 30,15Z" 
            fill="#E53935"
            stroke="#B71C1C"
            strokeWidth="1.5"
          />
          <path 
            d="M20,45 L80,45 L80,50 C80,52 78,55 75,55 L25,55 C23,55 20,52 20,50 L20,45Z" 
            fill="#C62828"
            stroke="#B71C1C"
            strokeWidth="1.5"
          />
          <circle cx="70" cy="25" r="2.5" fill="white" />
          <circle cx="60" cy="25" r="2.5" fill="white" />
          <circle cx="50" cy="25" r="2.5" fill="white" />
          <circle cx="40" cy="25" r="2.5" fill="white" />
          <circle cx="30" cy="25" r="2.5" fill="white" />
        </svg>
      </div>
      <span className="ml-2 text-2xl md:text-3xl font-bold text-white">SUNGAT</span>
    </div>
  );
};

export default Logo;
