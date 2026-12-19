import React, { useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowLeft, Check, Search, RotateCcw } from 'lucide-react';

// Fictional examples only. This component has no connection to the event service.
const guests = ['Lina Vale','Theo Birch','Noor Bay','Mira Rose','Leo Finch','Jade North'];

function Sunset(){
  return <svg viewBox="0 0 240 142" fill="none" aria-hidden="true" className="sunset">
    <defs>
      <linearGradient id="sun-metal" x2="1" y2="1"><stop stopColor="#94612d"/><stop offset=".53" stopColor="#e3bd78"/><stop offset="1" stopColor="#97612e"/></linearGradient>
    </defs>
    <g stroke="url(#sun-metal)" strokeWidth=".95">
      {Array.from({length:49},(_,i)=><path key={i} stroke="#b88442" d={'M120 50V'+(i%2?14:4)} transform={'rotate('+(i*3.75-90)+' 120 100)'}/>)}
      <path fill="url(#sun-metal)" d="M76 100a44 44 0 0 1 88 0Z"/>
      {Array.from({length:8},(_,i)=><path key={i} d={'M'+(13+i*10)+' '+(103+i*4)+' q'+(27-i*2.5)+' -3 '+(54-i*5)+' 0 t'+(54-i*5)+' 0 t'+(54-i*5)+' 0 t'+(54-i*5)+' 0'}/>)}
    </g>
  </svg>;
}

export default function Reception(){
  const [screen,setScreen]=useState('invite');
  const [guest,select]=useState(guests[0]);
  const [present,setPresent]=useState([guests[2],guests[4]]);
  const [query,search]=useState('');
  const [notice,announce]=useState('');
  const container=useRef(null);
  const lastScreen=useRef(screen);
  useLayoutEffect(()=>{
    if(lastScreen.current===screen)return;
    lastScreen.current=screen;
    const next=container.current.querySelector(screen==='desk'?'.desk-title strong':screen==='pass'?'.guest-pass strong':'.invite');
    next.focus({preventScroll:true});
    const bounds=container.current.getBoundingClientRect();
    if(bounds.top<80 || bounds.bottom>innerHeight)container.current.scrollIntoView({block:'center'});
  },[screen]);
  const matches=guests.filter(name=>name.toLowerCase().includes(query.toLowerCase().trim()));
  function arrive(name){
    if(present.includes(name)){announce(name+' is already checked in.');return}
    setPresent([...present,name]);
    announce(name+' checked in.');
  }
  function desk(){
    search('');announce('');setScreen('desk');
  }
  return <div className="reception" ref={container}>
    {screen==='invite'?<div className="stationery" key="invite">
      <div className="envelope" aria-hidden="true"/>
      <button className="invite" aria-label="Open digital invitation" onClick={()=>setScreen('pass')}>
        <span className="invite-kicker">You are invited</span>
        <Sunset/>
        <strong>Mawsemi <i>×</i> IOS</strong>
        <span className="invite-location">The sunset reception</span>
        <span className="open-letter">Open invitation <ArrowRight/></span>
      </button>
    </div>:screen==='pass'?<div className="guest-pass" key="pass">
      <div className="pass-top"><span>Mawsemi × IOS</span><Sunset/></div>
      <small>Evening invitation</small><strong tabIndex={-1}>{guest}</strong>
      <p>Sunset reception · 6 PM<br/>The Garden Terrace</p>
      <button className="olive-action" onClick={()=>{arrive(guest);setScreen('desk');search('')}}>Check in {guest.split(' ')[0]} <ArrowRight/></button>
      <button onClick={desk}>Browse guest list</button>
    </div>:<div className="desk" key="desk">
      <div className="desk-title"><button onClick={()=>setScreen('invite')} aria-label="Back to invitation"><ArrowLeft/></button>
        <strong tabIndex={-1}>Guest desk</strong>
        <button onClick={()=>{setPresent([guests[2],guests[4]]);select(guests[0]);desk()}} aria-label="Reset guest list"><RotateCcw/></button></div>
      <div className="attendance"><span><b key={present.length}>{present.length}</b> / {guests.length} checked in</span><span>{guests.length-present.length} expected</span></div>
      <div className="progress-line"><i style={{width:100*present.length/guests.length+'%'}}/></div>
      <label className="search-guest"><Search/><input type="search" placeholder="Search guests" aria-label="Search guests" value={query} onChange={e=>{search(e.target.value);announce('')}}/></label>
      <div className="guests">
        {matches.map(name=><div key={name}>
          <button aria-label={'Open invitation for '+name} onClick={()=>{select(name);setScreen('pass')}}>{name} <ArrowRight/></button>
          <button aria-label={'Check in '+name} onClick={()=>arrive(name)} className={present.includes(name)?'arrived':''}>{present.includes(name)?<><Check/>Checked in</>:'Check in'}</button>
        </div>)}
        {!matches.length&&<p>No matching guests.</p>}
      </div>
      <div className="notice" role="status">{notice||'Select a name to view their invitation.'}</div>
    </div>}
  </div>
}
