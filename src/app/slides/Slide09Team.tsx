import React from 'react';
import SlideWrapper from '../components/SlideWrapper';

const Slide09Team = () => {
  return (
    <SlideWrapper className="bg-gradient-to-b from-gray-200 to-white text-black">
      <div className="w-full max-w-6xl mx-auto px-8">
        <div className="grid grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl leading-tight mb-8">
              OUR CREATIVE HOUSE ASSEMBLES TEAMS FROM DIVERSE MARKETING 
              EXPERTISE — STRATEGY, DESIGN, WEB, 3D, PRODUCTION AND MORE — 
              WITHOUT THE BARRIERS OF SILOS. SILOS.
            </h2>
            <div className="w-80 h-64 bg-gray-400 rounded-lg mb-8"></div>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-4xl font-bold mb-8">W007</h3>
            <div className="space-y-1 text-lg">
              <div>EXTRA LIGHT</div>
              <div>LIGHT</div>
              <div>REGULAR</div>
              <div>MEDIUM</div>
              <div>BOLD</div>
              <div>EXTRA BOLD</div>
              <div>BLACK</div>
              <div className="font-bold">JAM™ GROTESQUE</div>
              <div>JAM TYPE</div>
              <div className="mt-4">FULL FAM. €325,00</div>
            </div>
          </div>
        </div>
      </div>
    </SlideWrapper>
  );
};

export default Slide09Team;