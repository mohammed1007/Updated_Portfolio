import React from 'react';
import {PROFILE} from '../data/profile';

export default function JourneySection({onOpenCv}){
  return <section id="journey" className="journey">
    <div>
      <h2>About me</h2>
      <p>I’m Mohammed Kashef, a computer and AI engineering student in Cairo. Some of my projects start with a question about how software works. Others start with a problem I run into between sets at the gym.</p>
      <button className="cv-trigger" onClick={onOpenCv}><span className="metal" aria-hidden="true">MK</span> Open CV</button>
    </div>
    <div className="history">
      <small>Education</small>
      <h3>Computer &amp; AI Engineering</h3>
      <p>{PROFILE.education.university}</p>
      {PROFILE.timeline.map(job=><article key={job.org}>
        <small>{job.period}</small>
        <h3>{job.role}</h3><p>{job.org}</p>
      </article>)}
    </div>
  </section>
}
