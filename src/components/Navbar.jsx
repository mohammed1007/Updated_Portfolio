import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

const links = [['top','Home'], ['showcase','Work'], ['journey','About'], ['contact','Contact']];

export default function Navbar({ onOpenCv }) {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id));
    function track() {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight-3;
      setActive(bottom ? links.length-1 : Math.max(0,sections.findLastIndex(section => section.getBoundingClientRect().top <= window.innerHeight*.35)));
      setScrolled(window.scrollY > 30);
    }
    const escape = event => { if (event.key === 'Escape') setMenu(false); };
    track();
    window.addEventListener('scroll',track,{passive:true});
    window.addEventListener('resize',track);
    window.addEventListener('keydown',escape);
    return () => {
      window.removeEventListener('scroll',track);
      window.removeEventListener('resize',track);
      window.removeEventListener('keydown',escape);
    };
  }, []);
  return (
    <header className={'masthead' + (scrolled ? ' scrolled' : '')}>
      <div className="section-wrap bar">
        <a href="#top" onClick={() => setMenu(false)} aria-label={PROFILE.shortName + ', home'} className="mark">
          <svg viewBox="0 0 70 36" fill="none" aria-hidden="true">
            <path d="M4 31L12 5L19 24L35 5L27 31M65 5H49C40 5 36 17 45 17H53C64 17 59 31 49 31H35" stroke="currentColor" strokeWidth="6.5" strokeLinejoin="round" />
          </svg>
        </a>
        <nav id="navigation" className={'navigation glass-button' + (menu ? ' open' : '')} aria-label="Main navigation">
          <span className="lens" style={{transform:'translateX('+active*100+'%)'}} />
          {links.map(([id,label],i) => (
            <a key={id} href={'#'+id} onClick={() => setMenu(false)} aria-current={active === i ? 'location' : undefined}>{label}</a>
          ))}
        </nav>
        <div className="bar-actions">
          <button className="glass-button cv-trigger" onClick={() => { setMenu(false); onOpenCv(); }}>View CV <ArrowUpRight size={16} /></button>
          <button className="menu-toggle glass-button" aria-controls="navigation" aria-expanded={menu}
            aria-label={menu ? 'Close navigation' : 'Open navigation'} onClick={() => setMenu(!menu)}>
            {menu ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
