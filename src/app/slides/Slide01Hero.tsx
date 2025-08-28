import React from 'react';
import SlideWrapper from '../components/SlideWrapper';

const Slide01Hero = () => {
  return (
    <SlideWrapper className="bg-gray-400">
      <div className="text-center">
        <h1 className="text-[10rem] md:text-[12rem] lg:text-[14rem] xl:text-[16rem] font-bold text-white leading-[0.8] tracking-tight">
          invisible
        </h1>
        <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal text-white mt-4 tracking-wide">
          space
        </h2>
      </div>
      
      {/* Bottom silhouette matching the design */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1400 200" className="w-full h-32 md:h-40 lg:h-48">
          <path
            d="M0,200 
             C50,170 100,150 150,160 
             C200,170 250,140 300,150 
             C350,160 400,130 450,140 
             C500,150 550,120 600,130 
             C650,140 700,110 750,120 
             C800,130 850,100 900,110 
             C950,120 1000,90 1050,100 
             C1100,110 1150,80 1200,90 
             C1250,100 1300,70 1350,80 
             C1380,85 1400,90 1400,95 
             L1400,200 L0,200 Z"
            fill="#6B7280"
            className="opacity-90"
          />
        </svg>
      </div>
    </SlideWrapper>
  );
};

export default Slide01Hero;