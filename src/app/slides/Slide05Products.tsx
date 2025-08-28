import React from 'react';
import SlideWrapper from '../components/SlideWrapper';
import Image from 'next/image';

const Slide05Products = () => {
  return (
    <SlideWrapper className="relative">
      {/* Split background images */}
      <div className="absolute inset-0 flex">
        {/* Left side - Nimai perfume */}
        <div className="w-1/2 h-full relative">
          <Image
            src="/nimai.jpg"
            alt="Nimai perfume"
            fill
            className="object-cover"
            priority
          />
        </div>
        
        {/* Right side - Colorkey cosmetics */}
        <div className="w-1/2 h-full relative">
          <Image
            src="/colorkey.jpg"
            alt="Colorkey cosmetics"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
      
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/10" />
      
      {/* Two separate information bars for each side */}
      
      {/* Left bar - over Nimai image */}
      <div className="absolute bottom-16 left-8 z-20 w-5/12">
        <div className="bg-gray-500/60 backdrop-blur-sm hover:bg-lime-400 transition-all duration-300 cursor-pointer group rounded-lg">
          <div className="flex items-center justify-between px-6 py-4">
            <h3 className="text-xl font-bold text-white group-hover:text-black">Ep Phe</h3>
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
      
      {/* Right bar - over Colorkey image */}
      <div className="absolute bottom-16 right-8 z-20 w-5/12">
        <div className="bg-gray-500/60 backdrop-blur-sm hover:bg-lime-400 transition-all duration-300 cursor-pointer group rounded-lg">
          <div className="flex items-center justify-between px-6 py-4">
            <h3 className="text-xl font-bold text-white group-hover:text-black">Ep Phe</h3>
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

export default Slide05Products;