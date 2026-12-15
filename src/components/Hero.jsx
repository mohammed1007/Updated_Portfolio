import React, { useState, useEffect } from 'react';
import { ArrowDown, ArrowUpRight, Github, Globe2 } from 'lucide-react';
import { PROFILE } from '../data/profile';
import GlassScene from './GlassScene';

const cairoTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Africa/Cairo', hour:'2-digit', minute:'2-digit', hour12:true,
});

function CairoClock() {
  const [time, setTime] = useState(() => cairoTime.format(new Date()));
  useEffect(() => {
    const timer = setInterval(() => setTime(cairoTime.format(new Date())), 10000);
    return () => clearInterval(timer);
  }, []);
  return <div className="clock"><Globe2 size={16} /> {PROFILE.location} <span>/</span> {time}</div>;
}

export default function Hero() {
  return (
    <section className="hero section-wrap" aria-label="Introduction">
      <div className="intro">
        <a className="availability" href="#contact"><i />Available for work</a>
        <h1 aria-label={PROFILE.shortName}>
          <span>Mohammed</span>
          <span><em>Shaaban</em><i>.</i></span>
        </h1>
        <p>I’m a Computer &amp; AI Engineering student in Cairo. I build full-stack apps, program in C++ and evaluate AI agents.</p>
        <div className="hero-actions">
          <a className="pill primary" href="#showcase">View my work <ArrowDown size={17} /></a>
          <a className="pill glass-button" target="_blank" rel="noopener noreferrer" href={PROFILE.socials.github}>
            <Github size={17} /> GitHub <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
      <CairoClock />
      <GlassScene />
    </section>
  );
}
