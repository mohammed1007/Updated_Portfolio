import React,{useState} from 'react';
import {Check,Minus,Plus,RotateCcw,X} from 'lucide-react';
import Routing from './Routing';

function Gym(){
  const [weight,setWeight]=useState(85),[reps,setReps]=useState(8);
  const max=Math.round(weight*(1+reps/30));
  return <div className="phone">
    <b>GymLog</b>
    <div className="dial" style={{'--fill':Math.min(100,max/2)+'%'}}><div><small>Estimated max</small><strong>{max}</strong>kg</div></div>
    <h3>Bench press</h3>
    {[[weight,setWeight,'kg',2.5,250],[reps,setReps,'reps',1,30]].map(([val,set,label,step,cap])=>
      <div className="adjust" key={label}>
        <button disabled={val<=step} onClick={()=>set(val-step)} aria-label={'Decrease '+label}><Minus/></button>
        <span>{val} {label}</span>
        <button disabled={val>=cap} onClick={()=>set(val+step)} aria-label={'Increase '+label}><Plus/></button>
      </div>)}
  </div>
}

function Budget(){
  const [value,set]=useState(60);
  return <div className="budget">
    <div className="discs" aria-hidden="true">{Array.from({length:10},(_,i)=><i key={i} style={{bottom:i*7+'%',opacity:i<value/10?1:.12}}/>)}</div>
    <output>${(value*25).toLocaleString('en-US')} <small> / $2,500</small></output>
    <input type="range" min="0" max="100" value={value} onChange={e=>set(+e.target.value)} aria-label="Percent allocated to goal"/>
    <span>{value}% allocated</span>
  </div>
}

function Rules(){
  const [checks,set]=useState([true,true,false]);
  const fail=checks.indexOf(false);
  return <div className="checks">
    {['Authorization','Request format','Quota available'].map((name,i)=>
      <button key={name} aria-pressed={checks[i]} onClick={()=>set(checks.map((v,j)=>i===j?!v:v))}>
        <small>0{i+1}</small>{name}<span>{checks[i]?<Check/>:<X/>}</span>
      </button>)}
    <output>{fail<0?'Request accepted':'Stopped at check 0'+(fail+1)}</output>
  </div>
}

// Tiny arithmetic subset. Precedence climbing keeps subtraction left associative.
function parse(code){
  const tokens=code.match(/[a-z]+|\d+|[^\s]/gi)||[];
  const precedence={'+':1,'-':1,'*':2,'/':2};
  let pos=0;
  function expression(min=1){
    const value=tokens[pos++];
    let node={value};
    if(value==='('){
      node=expression();
      if(tokens[pos++]!==')') throw Error();
    }else if(!value||!/^([a-z]+|\d+)$/i.test(value))throw Error();
    while(precedence[tokens[pos]]>=min){
      const op=tokens[pos++];
      node={value:op,left:node,right:expression(precedence[op]+1)};
    }
    return node;
  }
  try{
    const root=expression();
    return pos===tokens.length?root:null;
  }catch{return null}
}
function Compiler(){
  const [code,set]=useState('a + b * 3');
  const tree=parse(code);
  const nodes=[],edges=[];
  let x=0,depth=0;
  function visit(node,d){
    depth=Math.max(d,depth);
    const left=node.left&&visit(node.left,d+1);
    const center=46+84*x++;
    const right=node.right&&visit(node.right,d+1);
    const y=45+108*d;
    if(node.left)edges.push(<path key={center} d={'M'+left+' '+(y+108)+' L'+center+' '+y+' L'+right+' '+(y+108)}/>);
    nodes.push(<g key={center} transform={'translate('+center+','+y+')'}><circle r="36"/><text textAnchor="middle" dy=".34em" fontSize={Math.min(30,90/node.value.length)}>{node.value}</text></g>);
    return center;
  }
  if(tree)visit(tree,0);
  return <div className="compiler">
    {tree?<svg viewBox={'0 0 '+Math.max(320,x*84+8)+' '+Math.max(300,depth*108+90)} aria-label="Expression tree">
      {edges}{nodes}</svg>:<p>Use names, numbers, parentheses and + − * /</p>}
    <input aria-label="Arithmetic expression" spellCheck="false" maxLength="21" value={code} onChange={e=>set(e.target.value.replaceAll('−','-'))}/>
  </div>
}

const size=9,goal=80,initial=[3,12,21,30,39,48,57,24,33,42,51,60,69,78];
function route(walls){
  const open=new Set([0]),cost={0:0},from={};
  const score=i=>cost[i]+16-i%size-Math.floor(i/size);
  while(open.size){
    let curr=[...open].reduce((a,b)=>score(a)<score(b)?a:b);
    if(curr===goal){
      const path=[];
      while(curr!==undefined){path.push(curr);curr=from[curr]}
      return path.reverse();
    }
    open.delete(curr);
    for(const n of [curr-1,curr+1,curr-size,curr+size]){
      if(n<0||n>goal||Math.abs(n%size-curr%size)>1||walls.includes(n))continue;
      if(cost[curr]+1>=(cost[n]??Infinity))continue;
      from[n]=curr;cost[n]=cost[curr]+1;open.add(n);
    }
  }
  return [];
}
function MapDemo(){
  const [walls,set]=useState(initial);
  const path=route(walls);
  return <div className="map">
    <div className="city">
      {Array.from({length:81},(_,i)=>{
        const wall=walls.includes(i),step=path.indexOf(i);
        return <button key={i} disabled={i===0||i===goal} aria-label={i===0?'Start':i===goal?'End':'Cell '+(i+1)} aria-pressed={wall}
          className={wall?'wall':step!==-1?'path':''} style={{transitionDelay:Math.max(step,0)*13+'ms'}}
          onClick={()=>set(wall?walls.filter(n=>i!==n):[...walls,i])}>{i===0?'A':i===goal?'B':''}</button>
      })}
    </div>
    <div><output>{path.length?path.length-1+' steps':'No route'}</output>
      <button onClick={()=>set(initial)}><RotateCcw size={16}/>Reset</button></div>
  </div>
}

const scenes={'cpp-lb':Routing,gymlog:Gym,'life-transformer':Budget,'tiny-compiler':Compiler,'java-rules':Rules,astar:MapDemo};
export default function ProjectVisuals({project}){
  const Scene=scenes[project.id];
  return <Scene/>;
}
