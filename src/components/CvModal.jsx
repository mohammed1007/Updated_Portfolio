import React,{useState} from 'react';
import {Download,RotateCw} from 'lucide-react';
import {PROFILE as p} from '../data/profile';
import Panel from './Panel';
import {downloadResume} from './resume';

export default function CvModal({onClose}){
  const [flipped,set]=useState(false);
  return <Panel title={p.name} label="Curriculum vitae" small onClose={onClose}>
    <button className={'id-card'+(flipped?' flip':'')} onClick={()=>set(!flipped)} aria-label="Flip identity card" aria-pressed={flipped}>
      <span className="metal front"><b>MK</b><span>{p.name}<small>Computer &amp; AI Engineering</small></span><RotateCw size={18}/></span>
      <span className="metal back"><b>KASHEF</b><span>{p.location}<small>{p.email}</small></span><RotateCw size={18}/></span>
    </button>
    <button className="download" onClick={downloadResume}><Download size={18}/>Download PDF</button>
    <div className="paper">
      <h3>Education</h3>
      <b>{p.education.university}</b><p>{p.education.degree} · In progress</p>
      <h3>Experience</h3>
      {p.timeline.map(job=><article key={job.role}>
        <b>{job.role}</b><small>{job.org} · {job.period}</small><p>{job.description}</p>
      </article>)}
      <h3>Coursework</h3><p>{p.education.coursework.join(' · ')}</p>
      <div className="cv-contact">
        <a href={'mailto:'+p.email}>{p.email}</a>
        <a href={'tel:'+p.phone.replaceAll(' ','')}>{p.phone}</a>
      </div>
    </div>
  </Panel>
}
