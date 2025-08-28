import React from 'react';
import SlideWrapper from '../components/SlideWrapper';

const Slide07Project = () => {
  return (
    <SlideWrapper className="bg-gradient-to-b from-gray-800 to-black">
      <div className="w-full max-w-6xl mx-auto px-8">
        <div className="grid grid-cols-2 gap-8">
          <div className="aspect-square bg-gray-700 rounded-lg"></div>
          <div className="space-y-4">
            <h3 className="text-4xl font-bold">Lady Triều</h3>
            <div className="flex space-x-4">
              <span className="px-4 py-2 border border-white rounded-full text-sm">Photography</span>
              <span className="px-4 py-2 border border-white rounded-full text-sm">Set Design</span>
            </div>
          </div>
        </div>
      </div>
    </SlideWrapper>
  );
};

export default Slide07Project;