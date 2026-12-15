import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectShowcase from './components/ProjectShowcase';
import JourneySection from './components/JourneySection';
import ContactSection from './components/ContactSection';
import CvModal from './components/CvModal';

export default function App() {
  const [cvOpen, setCvOpen] = useState(false);
  return (
    <div className="site-shell" id="top">
      <Navbar onOpenCv={() => setCvOpen(true)} />
      <main>
        <Hero />
        <ProjectShowcase />
        <JourneySection />
      </main>
      <ContactSection />
      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
