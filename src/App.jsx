import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import AmbientBackdrop from './components/AmbientBackdrop';
import FloatingNav from './components/FloatingNav';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import JourneySection from './components/JourneySection';
import ContactSection from './components/ContactSection';
import CvModal from './components/CvModal';

const SECTION_IDS = ['hero', 'projects', 'journey', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [cvOpen, setCvOpen] = useState(false);
  const lenisRef = useRef(null);

  // Smooth inertia scrolling powered by Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Track active section in viewport for the Dynamic Island nav pill
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.05 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigate = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -20 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <AmbientBackdrop />
      <FloatingNav
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenCv={() => setCvOpen(true)}
      />

      <main style={{ position: 'relative', zIndex: 10 }}>
        <HeroSection onNavigate={handleNavigate} onOpenCv={() => setCvOpen(true)} />
        <ProjectsSection />
        <JourneySection />
        <ContactSection />
      </main>

      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
