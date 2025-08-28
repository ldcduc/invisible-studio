import React from 'react';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm">
      <nav className="flex items-center justify-between px-8 py-4">
        <div className="flex items-center space-x-12">
          <div className="text-white font-medium text-sm tracking-wide">
            WORKS
          </div>
          <div className="text-white font-medium text-sm tracking-wide">
            SERVICES
          </div>
        </div>
        
        <div className="absolute left-1/2 transform -translate-x-1/2">
          <div className="bg-white text-black px-4 py-1 text-sm font-bold tracking-wide">
            invisible
          </div>
        </div>
        
        <div className="flex items-center space-x-12">
          <div className="text-white font-medium text-sm tracking-wide">
            OUR TEAM
          </div>
          <div className="text-white font-medium text-sm tracking-wide">
            CONTACT
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;