'use client';

import BlueprintGrid from '@/components/BlueprintGrid';
import Navbar from '@/components/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Research from '@/components/sections/Research';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Skills from '@/components/sections/Skills';
import Currently from '@/components/sections/Currently';
import Contact from '@/components/sections/Contact';

export default function Home() {
    return (
        <main style={{ position: 'relative', minHeight: '100vh', background: 'var(--paper)' }}>
            <BlueprintGrid />
            <Navbar />

            <div style={{ position: 'relative', zIndex: 1 }}>
                <Hero />
                <About />
                <Research />
                <Projects />
                <Experience />
                <Skills />
                <Currently />
                <Contact />
            </div>
        </main>
    );
}
