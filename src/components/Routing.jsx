import React,{useEffect,useState} from 'react';

const routes=[
 'M309,549 C637,527 540,311 895,310',
 'M309,612 C530,572 721,577 914,563',
 'M309,674 C634,659 500,843 928,818'
];

function Stream({path,seconds,count}) {
  return <g>
    <path d={path} stroke="#a9d8ff" strokeWidth="3" opacity=".13" fill="none"/>
    {Array.from({length:count},(_,i)=><circle key={i} r="24" fill="url(#packet-light)">
      <animateMotion path={path} dur={seconds+'s'} begin={-seconds*i/count+'s'} repeatCount="indefinite"/>
    </circle>)}
  </g>
}

function distribute(previous,rate,online){
  const totals=[...previous.totals];
  const active=totals.map((_,i)=>i).filter(i=>online[i]);
  if(!active.length)return {...previous,dropped:previous.dropped+rate};
  // Rotate the first destination when the batch is not evenly divisible.
  for(let i=0;i<rate;i++)totals[active[(previous.cursor+i)%active.length]]++;
  return {...previous,totals,cursor:(previous.cursor+rate)%active.length};
}

export default function Routing({visible}){
  const [rate,adjust]=useState(12);
  const [paused,pause]=useState(false);
  const [stats,record]=useState({totals:[0,0,0],dropped:0,cursor:0});
  const [online,set]=useState([true,true,true]);
  const active=online.filter(Boolean).length;
  const moving=visible&&!paused;
  useEffect(()=>{
    if(!moving)return;
    const timer=setInterval(()=>record(s=>distribute(s,rate,online)),1000);
    return ()=>clearInterval(timer);
  },[moving,rate,online]);
  return <div className="network">
    <div className="row"><span>Tap a server to switch it off or on</span>
      <button onClick={()=>pause(!paused)}>{paused?'Resume':'Pause'}</button></div>
    <div className={'routing'+(active?'':' blackout')}>
    <img src="/routing.jpg" alt="" draggable="false"/>
    {moving&&<svg viewBox="0 0 1254 1254" aria-hidden="true">
      <defs>
        <radialGradient id="packet-light">
          <stop offset="0.24" stopColor="white"/>
          <stop offset="0.29" stopColor="#eaf8ff" stopOpacity=".64"/>
          <stop offset="1" stopColor="#70caff" stopOpacity="0"/>
        </radialGradient>
      </defs>
      {active>0&&<Stream path="M42,1254 Q114,882 224,632 L306,607" seconds={1.6} count={Math.ceil(rate/2)}/>}
      {routes.map((p,i)=>online[i]&&<Stream key={i} path={p} seconds={1.8+.17*i} count={Math.ceil(rate/active)}/>)}
    </svg>}
    {online.map((on,i)=><button key={i} aria-pressed={on} aria-label={'Server 0'+(i+1)} title={'Turn server '+(i+1)+(on?' off':' on')}
      style={{left:[69.5,71.7,72.3][i]+'%',top:[14.8,35.2,55.5][i]+'%'}}
      onClick={()=>set(old=>old.map((v,j)=>j===i?!v:v))}><i/></button>)}
    <output aria-live="polite" className={active===3?'sr-only':''}>{active?active+' of 3 servers online':'All offline. Select a server to restart.'}</output>
    </div>
    <div className="row nodes">
      {stats.totals.map((n,i)=><div key={i}><small>0{i+1} {online[i]?'routed':'offline'}</small>{n}</div>)}
      <div><small>Dropped</small>{stats.dropped}</div>
    </div>
    <label className="row">Traffic<input type="range" aria-label="Traffic intensity" min="1" max="30" value={rate} onChange={e=>adjust(+e.target.value)}/><span>{rate} req/s</span></label>
  </div>;
}
