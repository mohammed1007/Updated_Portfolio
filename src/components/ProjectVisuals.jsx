import React from 'react';

function Trace({ d, delay = 0 }) {
  return <>
    <path d={d} stroke="currentColor" opacity=".26" strokeWidth="2" />
    <path className="trace" d={d} stroke="currentColor" strokeWidth="3" pathLength="100" style={{animationDelay:delay+'s'}} />
  </>;
}

function Preview({ id }) {
  switch (id) {
    case 'gymlog':
      return <>
        <text x="80" y="64" className="caption">BENCH PRESS</text>
        <text x="78" y="111" className="stat">85 kg × 8</text>
        <path d="M80 192H400 M80 158H400 M80 124H400" stroke="#fff" opacity=".12" strokeDasharray="3 5"/>
        <Trace d="M80 192L136 176L186 179L244 151L292 156L346 126L400 91" />
        <circle cx="400" cy="91" r="14" fill="currentColor" opacity=".22" />
        <circle cx="400" cy="91" r="6" fill="currentColor" />
      </>;
    case 'life-transformer':
      return <>
        <circle cx="155" cy="125" r="69" stroke="currentColor" opacity=".14" strokeWidth="13"/>
        <circle className="fund" cx="155" cy="125" r="69" pathLength="100" stroke="currentColor" strokeWidth="13" strokeDasharray="74 100" transform="rotate(-90 155 125)" />
        <text x="155" y="136" textAnchor="middle" className="stat">74%</text>
        {['Inventory','Board','Dream'].map((name,i) =>
          <g key={name} transform={'translate(268 '+(72+i*48)+')'}>
            <text className="label">{name}</text>
            <path d="M0 14H135" stroke="#ffffff26" strokeWidth="5" />
            <path className="fill-bar" d={'M0 14H'+[135,96,50][i]} stroke="currentColor" strokeWidth="5" />
          </g>
        )}
      </>;
    case 'cpp-lb':
      return <>
        {[54,125,196].map((y,i) => <g key={y}>
          <Trace d={'M60 125H220C280 125 262 '+y+' 340 '+y} delay={i*.25} />
          <rect x="340" y={y-22} width="88" height="44" rx="14" fill="#0d1429" stroke="currentColor" />
          <text x="384" y={y+5} textAnchor="middle" className="label">0{i+1}</text>
        </g>)}
        <circle cx="60" cy="125" r="8" fill="currentColor" />
        <rect x="146" y="88" width="88" height="74" rx="22" fill="currentColor" />
        <text x="190" y="133" textAnchor="middle" fill="#0c1121" fontWeight="700" fontSize="23">C++</text>
      </>;
    case 'tiny-compiler':
      return <>
        <text x="240" y="55" textAnchor="middle" className="caption">if x &lt; 10 then write x end</text>
        <Trace d="M240 94V123H129V184M240 123H351V184" />
        {[[240,94,'IF'],[129,184,'x < 10'],[351,184,'write x']].map(([x,y,label]) =>
          <g key={label}><rect x={x-56} y={y-22} width="112" height="44" rx="14" fill="#181529" stroke="currentColor" />
            <text x={x} y={y+5} textAnchor="middle" className="label">{label}</text></g>
        )}
      </>;
    case 'java-rules':
      return ['Authentication','Quota','Schema'].map((name,i) =>
        <g key={name} transform={'translate(80 '+(46+54*i)+')'}>
          <rect width="320" height="48" rx="12" stroke="currentColor" strokeOpacity=".3" fill="#ffffff0a"/>
          <text x="22" y="30" className="label">{name}</text>
          <Trace d="M275 24l7 7 15-16" delay={i*.26} />
        </g>
      );
    default:
      return <>
        {Array.from({length:60},(_,i) => <rect key={i} width="27" height="27" rx="5"
          x={77+i%10*33} y={29+Math.floor(i/10)*33}
          fill={[3,4,6,11,16,18,21,23,24,26,33,38,43,45,46,48,57].includes(i) ? '#66777d' : '#ffffff0c'} />)}
        <Trace d="M90 42H156V75H189V108H156V141H222V75H255V141H321V42H387V207" />
        <circle cx="90" cy="42" r="7" fill="currentColor" /><circle cx="387" cy="207" r="7" fill="currentColor" />
      </>;
  }
}

export default function ProjectVisuals({ project }) {
  if (project.media) return <img src={project.media} alt="" />;
  return (
    <svg viewBox="0 0 480 250" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <Preview id={project.id} />
    </svg>
  );
}
