import React,{useEffect,useState} from 'react';
import {Play,Square} from 'lucide-react';

const examples=[
  {name:'Studio website',rate:45,seconds:5400,earned:67.5},
  {name:'Booking app',rate:60,seconds:8100,earned:135},
];
function clock(s){
  return [Math.floor(s/3600),Math.floor(s/60)%60,Math.floor(s%60)].map(v=>String(v).padStart(2,'0')).join(':');
}
export default function Timer({visible}){
  const [projects,set]=useState(examples);
  const [id,select]=useState(0);
  const [start,run]=useState(null);
  const [now,tick]=useState(0);
  const project=projects[id];
  const running=start!==null;
  useEffect(()=>{
    if(!visible||!running)return;
    tick(performance.now());
    const interval=setInterval(()=>tick(performance.now()),150);
    return ()=>clearInterval(interval);
  },[visible,running]);
  const elapsed=running?(now-start)/1000:0;
  const amount=elapsed*project.rate/3600;
  function update(changes){
    set(projects.map((p,i)=>id===i?{...p,...changes}:p));
  }
  function toggle(){
    const time=performance.now();
    if(!running){tick(time);run(time);return}
    const duration=(time-start)/1000;
    update({seconds:project.seconds+duration,earned:project.earned+duration*project.rate/3600});
    run(null);
  }
  return <div className="tracker">
    <div className="subnav">{projects.map((p,i)=><button key={p.name} aria-pressed={id===i} onClick={()=>{if(i!==id){if(running)toggle();select(i)}}}>{p.name}</button>)}</div>
    <div className={'dial'+(running?' running':'')}>
      <i aria-hidden="true" style={{transform:'rotate('+elapsed*6+'deg)'}}/>
      <small>{running?'Session earnings':'Project earnings'}</small>
      <strong>${(running?amount:project.earned).toFixed(2)}</strong>
      <span role="timer">{clock(elapsed)}</span>
      <button onClick={toggle}>{running?<><Square/> Stop</>:<><Play/> Start</>}</button>
    </div>
    <label className="row">Hourly rate
      <input type="range" min="10" max="200" step="5" value={project.rate} aria-label="Hourly rate" disabled={running} onChange={e=>update({rate:+e.target.value})}/>
      <span>${project.rate}</span>
    </label>
    <div className="row totals"><span>Project total</span><span>{clock(project.seconds+elapsed)} &nbsp; · &nbsp; ${(project.earned+amount).toFixed(2)}</span></div>
    <small>{running?'Stop to edit your rate. Switching projects saves this session.':'Sample hours included. Rate applies to new sessions.'}</small>
  </div>
}
