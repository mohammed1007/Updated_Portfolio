import React,{useState} from 'react';
import {ArrowUp,ArrowUpRight,Copy,Check,Phone} from 'lucide-react';
import {PROFILE} from '../data/profile';

const phone = PROFILE.phone.replace(/\s/g,'');
const message = 'Hi Mohammed! I came across your portfolio and would love to discuss a project with you.';
const whatsapp = 'https://wa.me/' + phone.replace(/\D/g,'') + '?text=' + encodeURIComponent(message);

function WhatsAppIcon(){
  return <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d="M12 1.5a10.5 10.5 0 1 1-5.06 19.7l-5.6 1.48 1.5-5.46A10.5 10.5 0 0 1 12 1.5Zm0 1.77a8.73 8.73 0 0 0-7.46 13.27l.2.33-.9 3.33 3.42-.9.32.19A8.73 8.73 0 1 0 12 3.27Z"/>
    <path d="M9.22 7.1c-.2-.45-.4-.46-.62-.46h-.53c-.28 0-.56.12-.75.34-.27.28-1.04 1.02-1.04 2.47 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.2 5.1 4.48 2.53 1.08 3.04.87 3.6.82.55-.05 1.8-.73 2.05-1.44.25-.7.25-1.3.17-1.43-.07-.12-.27-.2-.57-.35l-2.07-.99c-.3-.1-.5-.15-.7.15l-.98 1.2c-.18.2-.36.22-.66.07a8.23 8.23 0 0 1-2.41-1.5 9.1 9.1 0 0 1-1.67-2.08c-.17-.3-.02-.46.13-.6.13-.14.3-.36.45-.54.15-.17.2-.3.3-.5.1-.2.05-.38-.03-.53Z"/>
  </svg>;
}

export default function ContactSection(){
  const [copied,set]=useState(false);
  async function copy(){
    try{
      await navigator.clipboard.writeText(PROFILE.email);set(true);
      setTimeout(()=>set(false),2000);
    }catch{window.prompt('Copy email address',PROFILE.email)}
  }
  return <footer id="contact">
    <h2>Let's build something.</h2>
    <p>Have a project in mind? I'm available for freelance work, collaborations and select opportunities worldwide.</p>
    <div className="email"><a href={'mailto:'+PROFILE.email}>{PROFILE.email}</a>
      <button aria-label={copied?'Copied':'Copy email address'} onClick={copy}>{copied?<Check/>:<Copy/>}</button></div>
    <div className="contact-options">
      <a href={'tel:'+phone}><Phone size={18} strokeWidth={1.6} aria-hidden="true"/>{PROFILE.phone}</a>
      <a href={whatsapp} target="_blank" rel="noopener noreferrer"><WhatsAppIcon/>WhatsApp</a>
    </div>
    <div className="social">
      <a href={PROFILE.socials.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight/></a>
      <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight/></a>
      <a href="#top">Back to top <ArrowUp/></a>
    </div>
  </footer>
}
