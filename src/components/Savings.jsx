import React,{useState} from 'react';

const money = n => '$'+n.toLocaleString('en-US');
const income=2500, saved=1400;
export default function Savings(){
  const [living,spend]=useState(1450);
  const [extras,allocate]=useState(400);
  const [goal,target]=useState(10000);
  const monthly=income-living-extras;
  const year=saved+12*monthly;
  const months=monthly?Math.ceil((goal-saved)/monthly):null;
  const scale=Math.max(year,goal)*1.05;
  return <div className="savings">
    <div className="row"><span>After 12 months</span><span>+{money(monthly)} / mo</span></div>
    <strong>{money(year)}</strong>
    <div className="forecast" aria-hidden="true">
      {Array.from({length:13},(_,i)=><i key={i} className={saved+i*monthly>=goal?'hit':''} style={{height:100*(saved+i*monthly)/scale+'%'}}/>)}
      <div style={{bottom:100*goal/scale+'%'}}>Goal</div>
    </div>
    <div className="row timeline"><span>Today · {money(saved)}</span><span>12 mo</span></div>
    <div className="row budget"><span>Monthly budget</span>{money(income)}</div>
    {[[living,spend,500,income-extras,'Essentials'],[extras,allocate,0,income-living,'Flexible spending'],[goal,target,2000,20000,'Savings goal']].map(([value,set,min,max,label],i)=>
      <label key={label}><span className="row">{label}<span>{money(value)}</span></span>
        <input type="range" aria-label={label} min={min} max={max} step={i===2?500:50} value={value} aria-valuetext={money(value)} onChange={e=>set(+e.target.value)}/>
      </label>)}
    <output>{months?'Goal reached in '+months+(months===1?' month':' months'):'Reduce spending to start saving'}</output>
  </div>
}
