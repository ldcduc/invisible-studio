import React from 'react';

const ColorFooter = () => {
  return (
    <footer className="w-full h-6">
      <div className="flex h-full">
        <div className="flex-1 bg-blue-600"></div>
        <div className="flex-1 bg-lime-400"></div>
        <div className="flex-1 bg-red-500"></div>
        <div className="flex-1 bg-black"></div>
        <div className="flex-1 bg-blue-500"></div>
      </div>
    </footer>
  );
};

export default ColorFooter;