import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectShowcase from './components/ProjectShowcase';
import JourneySection from './components/JourneySection';
import ContactSection from './components/ContactSection';
import CvModal from './components/CvModal';

export default function App() {
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({ smoothWheel: true });
    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="paper-grid min-h-screen">
      <Navbar onOpenCv={() => setCvOpen(true)} />
      <main id="top">
        <Hero />
        <ProjectShowcase />
        <JourneySection />
        <ContactSection />
      </main>
      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
