import React,{useLayoutEffect,useRef,useState} from 'react';
import {Check, Send, RotateCcw, ArrowRight, Gift} from 'lucide-react';

const people=[
  {name:'Maya',wishes:['Linen notebook','Ceramic cup','Silk scarf']},
  {name:'Sam',wishes:['Jazz record','Coffee beans','Film camera']},
  {name:'Jules',wishes:['Watercolours','Clay vase','Canvas tote']}
];
const tabs=['Wishlists','Ask privately','Group chat'];

export default function Exchange(){
  const [opening,unwrap]=useState(false);
  const [recipient,draw]=useState(null);
  const [member,choose]=useState(0);
  const [page,show]=useState(0);
  const [selections,save]=useState({});
  const [draft,type]=useState('');
  const [questions,ask]=useState({});
  const [messages,send]=useState([]);
  const result=useRef(null);
  const previous=useRef(null);
  useLayoutEffect(()=>{
    if(previous.current===recipient)return;
    previous.current=recipient;
    result.current.focus({preventScroll:true});
    if(recipient!==null)result.current.parentElement.scrollIntoView({block:'center'});
  },[recipient]);
  const user=people[member];
  function changeTab(i){show(i);type('')}
  function open(){
    if(opening)return;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){reveal();return}
    unwrap(true);
  }
  function reveal(){
    unwrap(false);
    const i=Math.floor(Math.random()*people.length);
    draw(i);choose(i);changeTab(0);
  }
  function submit(e){
    e.preventDefault();
    const value=draft.trim();
    if(!value)return;
    if(page===1)ask({...questions,[member]:value});
    else send([...messages.slice(-1),value]);
    type('');
  }
  if(recipient===null)return <button ref={result} className={opening?'present untying':'present'} onClick={open} onAnimationEnd={e=>{if(e.target===e.currentTarget && opening)reveal()}} aria-label="Open gift and draw a recipient">
    <span className="gift-box" aria-hidden="true">
      <span className="gift-lid"/>
      <span className="ribbon"/>
      <span className="bow"><i/><i/><b/></span>
      <span className="gift-tag">Hedeya</span>
    </span>
    <span className="unwrap">Open gift <ArrowRight/></span>
  </button>;
  return <div className="exchange">
    <button className="redraw" onClick={()=>draw(null)} aria-label="Wrap gift and draw again"><RotateCcw/></button>
    <small>You're giving to</small>
    <strong ref={result} tabIndex={-1} aria-label={"You are giving to "+people[recipient].name}>{people[recipient].name}</strong>
    <div className="subnav">{tabs.map((t,i)=><button key={t} aria-pressed={page===i} onClick={()=>changeTab(i)}>{t}</button>)}</div>
    {page!==2&&<div className="members">{people.map(({name},i)=><button key={name} onClick={()=>{choose(i);type('')}} aria-pressed={member===i}>{name}</button>)}</div>}
    {page===0?<div className="wishlist">
      {user.wishes.map((wish,i)=><button key={wish} aria-pressed={selections[member]===i} onClick={()=>save({...selections,[member]:selections[member]===i?null:i})}>
        {wish}{selections[member]===i?<Check/>:<Gift/>}
      </button>)}
      <small role="status">{selections[member]!=null?'Saved as a gift idea for '+user.name:'Select a gift idea to save it.'}</small>
    </div>:<form onSubmit={submit}>
      {page===1?<p role="status">{questions[member]?'Sent anonymously to '+user.name+' · '+questions[member]:'Ask '+user.name+' about a gift. Your name stays hidden.'}</p>:
        <div className="chat" role="log"><p><b>Sam</b> Shall we open them on Friday?</p><p><b>Maya</b> Yes, after dinner!</p>
          {messages.slice(-2).map((m,i)=><p key={i}><b>You</b> {m}</p>)}</div>}
      <div className="compose">
        <input value={draft} maxLength={48} aria-label={page===1?'Anonymous question':'Group message'} placeholder={page===1?'Any favourite colours?':'Add a message'} onChange={e=>type(e.target.value)}/>
        <button type="submit" disabled={!draft.trim()} aria-label={page===1?'Send anonymous question':'Send group message'}><Send/></button>
      </div>
    </form>}
  </div>
}
