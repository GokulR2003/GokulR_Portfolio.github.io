'use client';

import CircuitBackground from '@/components/CircuitBackground';
import Navbar from '@/components/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Research from '@/components/sections/Research';
import PowerElectronics from '@/components/sections/PowerElectronics';
import PCBDesign from '@/components/sections/PCBDesign';
import Teaching from '@/components/sections/Teaching';
import Hackathons from '@/components/sections/Hackathons';
import Publications from '@/components/sections/Publications';
import Skills from '@/components/sections/Skills';
import FPGAVisualization from '@/components/sections/FPGAVisualization';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <main style={{ position: 'relative', minHeight: '100vh', background: '#0B0F19' }}>
      {/* Animated circuit background */}
      <CircuitBackground />

      {/* Navigation */}
      <Navbar />

      {/* All sections */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <About />
        <Research />
        <PowerElectronics />
        <PCBDesign />
        <Teaching />
        <Hackathons />
        <Publications />
        <Skills />
        <FPGAVisualization />
        <Contact />
      </div>
    </main>
  );
}
