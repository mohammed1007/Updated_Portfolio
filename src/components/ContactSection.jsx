import React from 'react';
import { ArrowUp, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function ContactSection() {
  return (
    <footer id="contact" className="chapter section-wrap">
      <h2>Let’s <em>talk.</em></h2>
      <a href={'mailto:'+PROFILE.email} className="email">{PROFILE.email} <ArrowUpRight /></a>
      <div className="footer-row">
        <span>© {new Date().getFullYear()} {PROFILE.shortName}</span>
        <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer"><Github size={16}/> GitHub</a>
        <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16}/> LinkedIn</a>
        <a href="#top">Back to top <ArrowUp size={16}/></a>
      </div>
    </footer>
  );
}
