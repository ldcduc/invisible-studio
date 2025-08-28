import React from 'react';
import SlideWrapper from '../components/SlideWrapper';

const Slide03SetDesign = () => {
  return (
    <SlideWrapper className="bg-gradient-to-b from-blue-900 to-blue-700">
      <div className="w-full max-w-6xl mx-auto px-8">
        <h2 className="text-6xl font-bold text-center mb-16">SET DESIGN</h2>
        <div className="grid grid-cols-3 gap-8">
          {/* Placeholder for project images */}
          <div className="aspect-square bg-gray-700 rounded-lg"></div>
          <div className="aspect-square bg-gray-700 rounded-lg"></div>
          <div className="aspect-square bg-gray-700 rounded-lg"></div>
          <div className="aspect-square bg-gray-700 rounded-lg"></div>
          <div className="aspect-[4/3] bg-gray-700 rounded-lg col-span-2"></div>
        </div>
      </div>
    </SlideWrapper>
  );
};

export default Slide03SetDesign;