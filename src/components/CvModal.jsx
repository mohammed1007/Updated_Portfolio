import React from 'react';
import { PROFILE } from '../data/profile';
import Panel from './Panel';

export default function CvModal({ open, onClose }) {
  if (!open) return null;
  return (
    <Panel title={PROFILE.name} label="Curriculum vitae" onClose={onClose} small>
      <div className="resume">
        <a href={'mailto:'+PROFILE.email}>{PROFILE.email}</a> · {PROFILE.location}
        <h3>Experience</h3>
        {PROFILE.timeline.map(job => <article key={job.role}>
          <strong>{job.role}</strong>
          <p>{job.org} · {job.period}</p>
          <p>{job.description}</p>
        </article>)}
        <h3>Education</h3>
        <strong>{PROFILE.education.university}</strong>
        <p>{PROFILE.education.degree}</p>
        <p>{PROFILE.education.coursework.join(' · ')}</p>
        {PROFILE.cvPdfUrl && <a href={PROFILE.cvPdfUrl} download className="pill primary mt-5">Download PDF</a>}
      </div>
    </Panel>
  );
}
