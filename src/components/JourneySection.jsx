import React from 'react';
import { PROFILE } from '../data/profile';

export default function JourneySection() {
  return (
    <section id="journey" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[#57534E]">02 / Story &amp; Craft</p>
          <h2 className="font-serif-editorial mt-3 text-4xl text-[#121212] sm:text-5xl">
            From low-level memory to shipped daily tools.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#57534E]">
            I’m pursuing a dual degree in <strong className="font-semibold text-[#121212]">{PROFILE.education.degree}</strong> at {PROFILE.education.university}.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#57534E]">
            My work sits at the intersection of systems fundamentals—compilers, OS concurrency, relational schemas—and practical software I actually rely on, like GymLog and Life Transformer.
          </p>

          <div className="mt-8 rounded-2xl border border-[#E5E2DC] bg-white p-6">
            <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#57534E]">
              Infrastructure &amp; Data Highlights
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#121212]">
              {PROFILE.highlights.map((item) => (
                <li key={item.title} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: item.accent }} />
                  <span>
                    {item.url ? (
                      <a href={item.url} target="_blank" rel="noopener noreferrer" className="font-semibold underline decoration-[#D6D2C9] underline-offset-4 hover:decoration-[#121212]">
                        {item.title}
                      </a>
                    ) : (
                      <strong>{item.title}</strong>
                    )}
                    : {item.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-7">
          {PROFILE.timeline.map((job) => (
            <div key={job.role} className="rounded-2xl border border-[#E5E2DC] bg-white p-6 transition hover:border-[#121212] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-[#121212]">{job.role} · {job.org}</h3>
                <span className="font-mono-tech text-xs text-[#57534E]">{job.period}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{job.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-[#E5E2DC] bg-[#FAF9F6] px-3 py-1 font-mono-tech text-[11px]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
