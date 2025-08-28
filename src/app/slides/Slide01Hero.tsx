import React from 'react';
import SlideWrapper from '../components/SlideWrapper';

const Slide01Hero = () => {
  return (
    <SlideWrapper className="bg-gradient-to-b from-gray-800 to-gray-900">
      <div className="text-center">
        <h1 className="text-[12rem] font-bold text-white leading-none mb-4">
          invisible
        </h1>
        <h2 className="text-6xl font-light text-white">
          space
        </h2>
      </div>
      
      {/* Decorative bottom silhouette */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-600 to-transparent">
        <svg viewBox="0 0 1200 100" className="w-full h-full">
          <path
            d="M0,100 C150,80 300,60 450,70 C600,80 750,40 900,50 C1050,60 1150,80 1200,90 L1200,100 L0,100 Z"
            fill="currentColor"
            className="text-gray-700"
          />
        </svg>
      </div>
    </SlideWrapper>
  );
};

export default Slide01Hero;