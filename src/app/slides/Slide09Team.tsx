import React from 'react';
import SlideWrapper from '../components/SlideWrapper';
import Image from 'next/image';

const Slide09Team = () => {
  return (
    <SlideWrapper className="bg-gray-300">
      <div className="w-full h-full relative flex">
        {/* Left side - Team photo card */}
        <div className="w-1/2 h-full relative flex flex-col items-center justify-center">
          {/* Team photo card */}
          <div className="bg-white rounded-lg shadow-lg p-4">
            <div className="relative">
              <Image
                src="/allteam.jpg"
                alt="Invisible Space Studio Team"
                height={0}
                width={0}
                sizes="25vw"
                style={{ width: '100%', height: '100%' }}
                className="object-cover rounded"
                priority
              />
            </div>
          </div>
        </div>
        
        {/* Right side - Typography information */}
        <div className="w-1/2 h-full flex items-center justify-start pl-20">
          <div className="space-y-4 text-black">
            <h3 className="text-6xl font-bold mb-12">W007</h3>
            
            <div className="space-y-3 text-xl leading-relaxed">
              <div className="font-extralight">EXTRA LIGHT</div>
              <div className="font-light">LIGHT</div>
              <div className="font-normal">REGULAR</div>
              <div className="font-medium">MEDIUM</div>
              <div className="font-bold">BOLD</div>
              <div className="font-extrabold">EXTRA BOLD</div>
              <div className="font-black">BLACK</div>
            </div>
            
            <div className="mt-8 space-y-2">
              <div className="font-bold text-xl">JAM™ GROTESQUE</div>
              <div className="font-normal text-lg">JAM TYPE</div>
            </div>
            
            <div className="mt-6">
              <div className="font-bold text-lg">FULL FAM. €325.00</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer elements */}
      <div className="absolute bottom-8 left-8 text-xs text-gray-600">
        <div>Typography — Mixed Collection</div>
        <div>Various Sans-serif 1.0</div>
      </div>
      
      <div className="absolute bottom-8 left-64 text-xs text-gray-600">
        <div>JAM GROTESQUE</div>
        <div>FONT</div>
      </div>
      
      <div className="absolute bottom-8 right-64 text-xs text-gray-600">
        <div>FOUNDRY</div>
        <div>ON & OFF</div>
      </div>
      
      <div className="absolute bottom-8 right-8 text-xs text-gray-600">
        <div>©YTVCÜ</div>
      </div>
      
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-xs text-gray-600">
        PRIVACY AND COOKIES POLICY
      </div>
    </SlideWrapper>
  );
};

export default Slide09Team;