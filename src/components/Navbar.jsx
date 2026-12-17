import React,{useState} from 'react';
import {Menu,X} from 'lucide-react';

export default function Navbar({onOpenCv}){
  const [open,setOpen]=useState(false);
  return <header className={open?'menu-open':''} onKeyDown={e=>{if(e.key==='Escape')setOpen(false)}}>
    <a className="brand" href="#top" onClick={()=>setOpen(false)}>KASHEF</a>
    <nav id="navigation" aria-label="Main" onClick={()=>setOpen(false)}>
      <a href="#work">Showroom</a><a href="#journey">About</a><a href="#contact">Contact</a>
    </nav>
    <button className="cv-trigger" onClick={()=>{setOpen(false);onOpenCv()}} aria-label="Open CV">
      <span className="metal" aria-hidden="true">MK</span> CV
    </button>
    <button className="mobile-menu" aria-label="Menu" aria-controls="navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  </header>;
}
