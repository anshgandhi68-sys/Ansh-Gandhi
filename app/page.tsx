import React from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Doors from '@/components/Doors';
import About from '@/components/About';
import Journey from '@/components/Journey';
import Research from '@/components/Research';
import Achievements from '@/components/Achievements';
import Philosophy from '@/components/Philosophy';
import Interests from '@/components/Interests';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-x-clip">
      {/* Top bar with the hanging lamp */}
      <Navigation />

      <main id="main-content" tabIndex={-1} className="relative z-10">
        {/* Hero: "Hi, I'm Ansh. I build ___" */}
        <Hero />

        {/* Projects: pick a door, step into the project's room */}
        <Doors />

        {/* About: who Ansh is */}
        <About />

        {/* Journey: a scroll-driven trip through a solar system, ending in a constellation */}
        <Journey />

        {/* Research: dimensions, time & space */}
        <Research />

        {/* Milestones */}
        <Achievements />

        {/* Philosophy + interests */}
        <Philosophy />
        <Interests />

        {/* Contact: "Have a project in mind?" */}
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
