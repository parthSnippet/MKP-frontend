import React, { useState, useEffect } from 'react';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show button when page is scrolled down 300px
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-6 right-6 z-50 group transition-all duration-500 transform ${
        isVisible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-75 translate-y-4'
      }`}
      style={{ pointerEvents: isVisible ? 'auto' : 'none' }}
      aria-label="Scroll to top"
    >
      {/* Main Button */}
      <div className="relative">
        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-full shadow-lg hover:shadow-xl hover:shadow-blue-600/50 flex items-center justify-center transition-all duration-300 group-hover:scale-110 cursor-pointer">
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          
          {/* Arrow Icon */}
          <svg 
            className="w-6 h-6 sm:w-7 sm:h-7 text-white group-hover:text-blue-100 transition-all duration-300 group-hover:-translate-y-0.5" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2.5} 
              d="M5 15l7-7 7 7" 
            />
          </svg>
        </div>

        {/* Pulse Ring */}
        <div className="absolute inset-0 rounded-full bg-blue-600 opacity-20 group-hover:opacity-30 animate-ping"></div>
        
        {/* Glow Effect */}
        <div className="absolute -inset-2 rounded-full bg-blue-600/30 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Tooltip */}
      <div className="absolute bottom-full right-0 mb-2 px-3 py-1.5 bg-gray-900/90 text-white text-xs rounded-lg backdrop-blur-sm opacity-0 group-hover:opacity-100 transform translate-y-1 group-hover:translate-y-0 transition-all duration-300 whitespace-nowrap">
        Back to top
        <div className="absolute top-full right-3 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-900/90"></div>
      </div>
    </button>
  );
};

export default ScrollToTop;