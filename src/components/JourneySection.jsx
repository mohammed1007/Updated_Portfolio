import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function JourneySection() {
  return (
    <section id="journey" className="section-wrap chapter bio">
      <div>
        <h2>About <em>me</em></h2>
        <p>I use GymLog between sets. It saves each lift on my phone, so I can keep training even when the signal drops. I like building tools I get to use myself.</p>
        <p>I’m studying Computer and Artificial Intelligence Engineering through a dual degree at Ain Shams University and the University of East London.</p>
      </div>
      <div className="career">
        {PROFILE.timeline.map(job => <article key={job.role}>
          <p className="eyebrow">{job.period}</p>
          <h3>{job.role}</h3>
          <p>{job.org}</p>
          <p>{job.description}</p>
        </article>)}
        <details>
          <summary>Infrastructure &amp; data projects</summary>
          {PROFILE.highlights.map(item => <p key={item.title}>
            {item.url ? <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title} <ArrowUpRight className="inline" size={15} /></a> : <strong>{item.title}</strong>}
            <br/>{item.detail}
          </p>)}
        </details>
      </div>
    </section>
  );
}
