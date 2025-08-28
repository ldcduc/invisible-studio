import React from 'react';
import SlideWrapper from '../components/SlideWrapper';

const Slide05Products = () => {
  return (
    <SlideWrapper className="bg-gradient-to-r from-red-800 to-pink-700">
      <div className="flex items-center justify-center space-x-12">
        {/* Product showcase placeholders */}
        <div className="w-64 h-80 bg-gray-700 rounded-lg"></div>
        <div className="w-64 h-80 bg-gray-700 rounded-lg"></div>
      </div>
    </SlideWrapper>
  );
};

export default Slide05Products;