import React,{useRef,useState} from 'react';
import {ArrowDown,ArrowUpRight,LayoutGrid} from 'lucide-react';
import {PROJECTS} from '../data/projects';
import useStage from './useStage';
import Hero from './Hero';
import Panel from './Panel';
import ProjectVisuals from './ProjectVisuals';

const exhibits=[
 ['cpp-lb','C++ Load Balancer','Switch off a server and watch the traffic reroute.'],
 ['gymlog','GymLog','I built this for my own workouts. Change the weight or reps to estimate a one-rep max.'],
 ['life-transformer','Life Transformer','How much of a $2,500 budget goes toward your next goal? Move the slider to decide.'],
 ['tiny-compiler','TINY Compiler','Edit an expression and see how the parser groups it into a tree.'],
 ['java-rules','Rules Engine','Change the checks for an incoming request. See which rule stops it first.'],
 ['astar','A* Pathfinding','Build a wall between the two points. Watch the shortest route shift around it.']
].map(([id,name,prompt])=>({...PROJECTS.find(p=>p.id===id),name,prompt}));

export default function ProjectShowcase(){
  const ref=useRef();
  const [panel,setPanel]=useState(null);
  useStage(ref);
  return <>
    <div ref={ref} id="top" className="track" style={{'--count':exhibits.length+1}}>
      {['top',...exhibits.map(p=>p.id)].map((id,i)=><div className="stop" key={id} id={i?id:undefined} style={{top:(100*i/(exhibits.length+1))+'%'}}>
        {i===1&&<div id="work"/>}
      </div>)}
      <div className="stage">
        <div className="scene"><Hero/></div>
        {exhibits.map((project,index)=>{
          const next=exhibits[index+1];
          return <section key={project.id} className={'scene exhibit '+project.id} aria-label={project.name}>
            <div className="copy">
              <span className="number">0{index+1}　/　0{exhibits.length}</span>
              <h2>{project.name}</h2>
              <p>{project.prompt}</p>
              <div className="actions">
                {project.live&&<a href={project.live} target="_blank" rel="noreferrer">Open app <ArrowUpRight/></a>}
                <a href={project.repo} target="_blank" rel="noreferrer">View source <ArrowUpRight/></a>
                <button onClick={()=>setPanel(project)}>Details</button>
              </div>
            </div>
            <div className="visual"><ProjectVisuals project={project}/></div>
            <div className="scene-footer">
              <button onClick={()=>setPanel('index')}><LayoutGrid size={17}/>Index</button>
              <a href={next?'#'+next.id:'#journey'}>Next <strong>{next?.name||'About'}</strong><ArrowDown size={18}/></a>
            </div>
          </section>
        })}
        <canvas className="dust" aria-hidden="true" hidden/>
      </div>
    </div>
    {panel==='index'?<Panel title="Showroom" label="Project index" onClose={()=>setPanel(null)}>
      {exhibits.map((p,i)=><a className="index-link" key={p.id} href={'#'+p.id} onClick={()=>setPanel(null)}><small>0{i+1}</small>{p.name}<ArrowUpRight/></a>)}
    </Panel>:panel&&<Panel title={panel.title} label={panel.category} onClose={()=>setPanel(null)}>
      <p>{panel.desc}</p>
      {panel.highlights.map(h=><div className="detail" key={h.label}><b>{h.label}</b><span>{h.value}</span></div>)}
      <div className="actions"><a href={panel.repo} target="_blank" rel="noreferrer">View source <ArrowUpRight/></a>
        {panel.live&&<a href={panel.live} target="_blank" rel="noreferrer">Open app <ArrowUpRight/></a>}</div>
    </Panel>}
  </>;
}
