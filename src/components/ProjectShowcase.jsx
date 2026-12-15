import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import InteractivePlaygrounds from './InteractivePlaygrounds';
import ProjectVisuals from './ProjectVisuals';
import Panel from './Panel';

const colors = ['#ff9d82','#73ebcf','#8fb7ff','#c4abff','#ffc578','#89efad'];

function ProjectCard({project, index, open}) {
  const card = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('arrived');
      observer.disconnect();
    }, { threshold:.12 });
    observer.observe(card.current);
    return () => observer.disconnect();
  }, []);

  function tilt(event) {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const {left,top,width,height} = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX-left)/width, y = (event.clientY-top)/height;
    const style = event.currentTarget.style;
    style.setProperty('--rx',(0.5-y)*14+'deg');
    style.setProperty('--ry',(x-0.5)*18+'deg');
    style.setProperty('--mx',x*100+'%');
    style.setProperty('--my',y*100+'%');
  }

  return (
    <button type="button" onClick={open} onPointerMove={tilt} className="project" ref={card}
      style={{'--tone':colors[index]}} aria-label={'Explore '+project.title} aria-haspopup="dialog">
      <span className="artwork">
        <span className="plate"><ProjectVisuals project={project} /></span>
        <span className="open-arrow glass-button"><ArrowUpRight size={19}/></span>
      </span>
      <span className="project-title">{project.title}</span>
      <span className="project-kind">{project.category}</span>
    </button>
  );
}

export default function ProjectShowcase() {
  const [current, setCurrent] = useState(null);
  return (
    <section id="showcase" className="section-wrap chapter">
      <div className="gallery-heading">
        <h2>Selected <em>work</em></h2>
        <p>Open a project to try a demo.</p>
      </div>
      <div className="gallery">
        {PROJECTS.map((p,i) => <ProjectCard key={p.id} project={p} index={i} open={() => setCurrent(p)} />)}
      </div>
      {current && (
        <Panel title={current.title} label={current.category} onClose={() => setCurrent(null)}>
          <div className="details">
            <div>
              <p className="leading-7 text-[#c7cada]">{current.desc}</p>
              <dl className="facts">
                {current.highlights.map(item => <div key={item.label}>
                  <dt className="eyebrow">{item.label}</dt><dd>{item.value}</dd>
                </div>)}
              </dl>
              <p className="text-sm text-[#b5bbcf]">{current.stack.join(' · ')}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={current.repo} target="_blank" rel="noopener noreferrer" className="glass-button pill"><Github size={16}/> Source code</a>
                {current.live && <a href={current.live} target="_blank" rel="noopener noreferrer" className="pill primary">Open app <ArrowUpRight size={16}/></a>}
              </div>
            </div>
            <div className="demo"><InteractivePlaygrounds project={current} /></div>
          </div>
        </Panel>
      )}
    </section>
  );
}
