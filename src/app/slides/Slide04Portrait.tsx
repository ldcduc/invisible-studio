import React from 'react';
import SlideWrapper from '../components/SlideWrapper';
import Image from 'next/image';

const Slide04Portrait = () => {
  return (
    <SlideWrapper className="relative">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/portrait.jpg"
          alt="Oneplus portrait"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/10" />
      </div>
      
      {/* Horizontal information bar positioned above bottom */}
      <div className="absolute bottom-16 left-8 right-8 z-20">
        <div className="bg-gray-500/60 backdrop-blur-sm hover:bg-lime-400 transition-all duration-300 cursor-pointer group rounded-lg">
          <div className="flex items-center justify-between px-6 py-4">
            <h3 className="text-xl font-bold text-white group-hover:text-black">Oneplus</h3>
            <div className="flex space-x-3">
              <span className="px-4 py-2 bg-white/20 group-hover:bg-black/10 text-white group-hover:text-black rounded-full text-sm font-medium border border-white/30 group-hover:border-black/30 transition-all duration-300">
                Branding
              </span>
              <span className="px-4 py-2 bg-white/20 group-hover:bg-black/10 text-white group-hover:text-black rounded-full text-sm font-medium border border-white/30 group-hover:border-black/30 transition-all duration-300">
                Photography
              </span>
            </div>
          </div>
        </div>
      </div>
    </SlideWrapper>
  );
};

export default Slide04Portrait;