import React,{useState} from 'react';
import {ArrowUp,ArrowUpRight,Copy,Check,Phone} from 'lucide-react';
import {PROFILE} from '../data/profile';

export default function ContactSection(){
  const [copied,set]=useState(false);
  async function copy(){
    try{
      await navigator.clipboard.writeText(PROFILE.email);set(true);
      setTimeout(()=>set(false),2000);
    }catch{window.prompt('Copy email address',PROFILE.email)}
  }
  return <footer id="contact">
    <p>Get in touch</p>
    <div className="email"><a href={'mailto:'+PROFILE.email}>{PROFILE.email}</a>
      <button aria-label={copied?'Copied':'Copy email address'} onClick={copy}>{copied?<Check/>:<Copy/>}</button></div>
    <a className="contact-phone" href={'tel:'+PROFILE.phone.replaceAll(' ','')}>
      <Phone size={18} strokeWidth={1.6} aria-hidden="true"/>{PROFILE.phone}
    </a>
    <div className="social">
      <a href={PROFILE.socials.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight/></a>
      <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight/></a>
      <a href="#top">Back to top <ArrowUp/></a>
    </div>
  </footer>
}
