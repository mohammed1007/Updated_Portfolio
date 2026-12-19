import React,{useState} from 'react';
import { Minus,Plus,Check } from 'lucide-react';

const history=[72,81,78,89,88,95,100];
function Plates({weight}){
  const count=Math.min(6,Math.ceil(weight/25));
  return <div className="barbell" aria-hidden="true">
    {[-1,1].map(side=><span key={side} style={{transform:'scaleX('+side+')'}}>
      {Array.from({length:count},(_,i)=><i key={i===count-1?weight+'-outer':i} style={{height:(100-i*11)+'%'}}/>)}
    </span>)}
  </div>
}
export default function Gym(){
  const [weight,setWeight]=useState(85),[reps,setReps]=useState(8);
  const [sets,log]=useState([]);
  const [count,setCount]=useState(0);
  const [selected,select]=useState(null);
  const max=Math.round(weight*(1+reps/30));
  const chart=[...history,...sets].slice(-8);
  const active=selected??chart.length-1;
  const change=(set,value)=>{set(value);select(null)};
  return <div className="device">
    <div className="workout-head">GymLog <small>Bench press</small></div>
    <Plates weight={weight}/>
    <div className="max"><b>{max}</b> kg <small>Estimated 1RM</small></div>
    {[[weight,setWeight,'kg',2.5,250],[reps,setReps,'reps',1,30]].map(([value,set,label,step,limit])=>
      <div className="adjust" key={label}>
        <button disabled={value<=step} onClick={()=>change(set,value-step)} aria-label={'Decrease '+label}><Minus/></button>
        <span>{value} {label}</span>
        <button disabled={value>=limit} onClick={()=>change(set,value+step)} aria-label={'Increase '+label}><Plus/></button>
      </div>)}
    <button className="log" onClick={()=>{log([...sets.slice(-7),max]);setCount(count+1);select(null)}}>Log workout <Plus/></button>
    <div className="chart-label"><span>1RM history</span><output>{chart[active]} kg</output></div>
    <div className="lifts" role="group" aria-label="Select a workout to inspect its estimated max">
      {chart.map((value,i)=><button key={count+'-'+i} aria-pressed={active===i} aria-label={'Workout '+(history.length+count-chart.length+i+1)+', '+value+' kg'} onClick={()=>select(i)}>
        <i style={{height:(value/Math.max(...chart))*96+'%'}}/></button>)}
    </div>
    <small role="status">{count?<><Check/> {count} {count===1?'workout':'workouts'} logged</>:'Select a bar to inspect'}</small>
  </div>
}
