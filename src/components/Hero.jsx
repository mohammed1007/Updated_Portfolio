import React,{useRef} from 'react';
import {ArrowDown,MoveHorizontal} from 'lucide-react';
import GlassScene from './GlassScene';
import {PROFILE} from '../data/profile';

export default function Hero(){
  const sculpture=useRef(null);
  return <div className="hero">
    <GlassScene ref={sculpture}/>
    <div className="title"><h1>{PROFILE.name}</h1><p>Full-Stack Developer &amp; Creative Engineer</p></div>
    <div className="scene-footer">
      <span>{PROFILE.location}</span>
      <a className="availability" href="#contact">Available for freelance projects</a>
      <a className="explore" href="#work">Scroll to explore<ArrowDown strokeWidth={1.3}/></a>
      <button className="rotate" onClick={()=>sculpture.current?.spin()}><MoveHorizontal size={21} strokeWidth={1.35}/> Drag to rotate</button>
    </div>
  </div>;
}
