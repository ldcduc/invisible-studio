import React from 'react';
import Header from './components/Header';
import Slide01Hero from './slides/Slide01Hero';
import Slide02About from './slides/Slide02About';
import Slide03SetDesign from './slides/Slide03SetDesign';
import Slide04Portrait from './slides/Slide04Portrait';
import Slide05Products from './slides/Slide05Products';
import Slide06Creative from './slides/Slide06Creative';
import Slide07Project from './slides/Slide07Project';
import Slide08Services from './slides/Slide08Services';
import Slide09Team from './slides/Slide09Team';
import ColorFooter from './components/Footer';

export default function HomePage() {
  return (
    <main className="bg-black text-white">
      <Header />
      <Slide01Hero />
      <Slide02About />
      <Slide03SetDesign />
      <Slide04Portrait />
      <Slide05Products />
      <Slide06Creative />
      <Slide07Project />
      <Slide08Services />
      <Slide09Team />
      <ColorFooter />
    </main>
  );
}