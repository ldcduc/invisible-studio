import React from 'react';

// Header Component
const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm">
      <nav className="flex items-center justify-between px-8 py-4">
        <div className="flex items-center space-x-12">
          <div className="text-white font-medium text-sm tracking-wide">
            WORKS
          </div>
          <div className="text-white font-medium text-sm tracking-wide">
            SERVICES
          </div>
        </div>
        
        <div className="absolute left-1/2 transform -translate-x-1/2">
          <div className="bg-white text-black px-4 py-1 text-sm font-bold tracking-wide">
            invisible
          </div>
        </div>
        
        <div className="flex items-center space-x-12">
          <div className="text-white font-medium text-sm tracking-wide">
            OUR TEAM
          </div>
          <div className="text-white font-medium text-sm tracking-wide">
            CONTACT
          </div>
        </div>
      </nav>
    </header>
  );
};

// Individual Slide Component
interface SlideProps {
  children: React.ReactNode;
  className?: string;
}

const Slide: React.FC<SlideProps> = ({ children, className = "" }) => {
  return (
    <section className={`min-h-screen flex items-center justify-center relative ${className}`}>
      {children}
    </section>
  );
};

// Main Homepage Component
export default function HomePage() {
  return (
    <main className="bg-black text-white">
      <Header />
      
      {/* Slide 1 - Hero with large text */}
      <Slide className="bg-gradient-to-b from-gray-800 to-gray-900">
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
      </Slide>

      {/* Slide 2 - About section */}
      <Slide className="bg-black">
        <div className="max-w-4xl mx-auto px-8">
          <p className="text-sm text-gray-400 mb-8">Hi! Welcome to Invisible Space Studio.</p>
          <h2 className="text-5xl leading-tight">
            Started in 2023, Invisible Space Studio in Ho Chi Minh City focuses on strategic, 
            culture-driven, and human-centric design. Our practice is rooted in a strategic approach 
            that places culture and human-centric design at the forefront.
          </h2>
        </div>
      </Slide>

      {/* Slide 3 - Set Design showcase */}
      <Slide className="bg-gradient-to-b from-blue-900 to-blue-700">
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
      </Slide>

      {/* Slide 4 - Portrait/Individual shot */}
      <Slide className="bg-gradient-to-b from-blue-800 to-blue-900">
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-96 h-96 bg-gray-700 rounded-full"></div>
        </div>
      </Slide>

      {/* Slide 5 - Product showcase */}
      <Slide className="bg-gradient-to-r from-red-800 to-pink-700">
        <div className="flex items-center justify-center space-x-12">
          <div className="w-64 h-80 bg-gray-700 rounded-lg"></div>
          <div className="w-64 h-80 bg-gray-700 rounded-lg"></div>
        </div>
      </Slide>

      {/* Slide 6 - Creative work */}
      <Slide className="bg-gradient-to-b from-orange-600 to-yellow-500">
        <div className="w-full max-w-4xl mx-auto px-8">
          <div className="aspect-video bg-gray-700 rounded-lg"></div>
        </div>
      </Slide>

      {/* Slide 7 - Project showcase */}
      <Slide className="bg-gradient-to-b from-gray-800 to-black">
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
      </Slide>

      {/* Slide 8 - Team/Services intro */}
      <Slide className="bg-black">
        <div className="max-w-6xl mx-auto px-8">
          <h2 className="text-5xl leading-tight mb-8">
            OUR CREATIVE HOUSE ASSEMBLES TEAMS FROM DIVERSE MARKETING 
            EXPERTISE — STRATEGY, DESIGN, WEB, 3D, PRODUCTION AND MORE — 
            WITHOUT THE BARRIERS OF SILOS. SILOS.
          </h2>
        </div>
      </Slide>

      {/* Slide 9 - Team photo and details */}
      <Slide className="bg-gradient-to-b from-gray-200 to-white text-black">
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
      </Slide>
    </main>
  );
}