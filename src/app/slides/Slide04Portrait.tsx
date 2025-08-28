import React from 'react';
import SlideWrapper from '../components/SlideWrapper';

const Slide04Portrait = () => {
  return (
    <SlideWrapper className="bg-gradient-to-b from-blue-800 to-blue-900">
      <div className="w-full h-full flex items-center justify-center">
        {/* Placeholder for portrait image */}
        <div className="w-96 h-96 bg-gray-700 rounded-full"></div>
      </div>
    </SlideWrapper>
  );
};

export default Slide04Portrait;