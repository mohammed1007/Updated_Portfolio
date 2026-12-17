import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ProjectShowcase from './components/ProjectShowcase';
import JourneySection from './components/JourneySection';
import ContactSection from './components/ContactSection';
import CvModal from './components/CvModal';

export default function App() {
  const [cv, setCv] = useState(false);
  const openCv = () => setCv(true);
  return <>
    <Navbar onOpenCv={openCv}/>
    <main>
      <ProjectShowcase/>
      <JourneySection onOpenCv={openCv}/>
    </main>
    <ContactSection/>
    {cv && <CvModal onClose={() => setCv(false)}/>}
  </>;
}
