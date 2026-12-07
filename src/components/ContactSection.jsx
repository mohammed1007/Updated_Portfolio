import React, { useState } from 'react';
import { Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function ContactSection() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    e.target.reset();
    setTimeout(() => setSent(false), 3600);
  };

  return (
    <section id="contact" className="border-t border-[#E5E2DC] bg-white">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#57534E]">03 / Contact</p>
            <h2 className="font-serif-editorial mt-3 text-4xl text-[#121212] sm:text-6xl">
              Let’s build something <span className="italic text-[#FF4D2E]">worth</span> opening.
            </h2>
            <p className="mt-4 max-w-md text-base text-[#57534E]">
              Open to software engineering, AI evaluation, and full-stack product collaborations.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-2 rounded-full border border-[#121212] px-5 py-2.5 text-sm font-semibold text-[#121212] transition hover:bg-[#121212] hover:text-white">
                <Mail className="h-4 w-4" />
                <span>{PROFILE.email}</span>
              </a>
              <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#D6D2C9] px-5 py-2.5 text-sm font-semibold text-[#121212] transition hover:border-[#121212]">
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#D6D2C9] px-5 py-2.5 text-sm font-semibold text-[#121212] transition hover:border-[#121212]">
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-[#E5E2DC] bg-[#FAF9F6] p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-semibold uppercase tracking-wider text-[#57534E]">Name</label>
                  <input id="c-name" type="text" required placeholder="Your name" className="mt-1.5 w-full rounded-xl border border-[#D6D2C9] bg-white px-4 py-2.5 text-sm text-[#121212] outline-none focus:border-[#121212]" />
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-xs font-semibold uppercase tracking-wider text-[#57534E]">Email</label>
                  <input id="c-email" type="email" required placeholder="you@example.com" className="mt-1.5 w-full rounded-xl border border-[#D6D2C9] bg-white px-4 py-2.5 text-sm text-[#121212] outline-none focus:border-[#121212]" />
                </div>
              </div>
              <div>
                <label htmlFor="c-msg" className="block text-xs font-semibold uppercase tracking-wider text-[#57534E]">Message</label>
                <textarea id="c-msg" rows="4" required placeholder="Tell me what we're building..." className="mt-1.5 w-full rounded-xl border border-[#D6D2C9] bg-white px-4 py-2.5 text-sm text-[#121212] outline-none focus:border-[#121212]" />
              </div>
              <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#121212] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90">
                <span>Send Message</span>
                <Send className="h-4 w-4" />
              </button>
              {sent && (
                <p className="text-center font-mono-tech text-xs text-[#0F766E]">
                  Message captured. Connect a Vercel Function or Formspree endpoint to receive submissions live.
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#E5E2DC] pt-8 text-xs text-[#57534E] sm:flex-row sm:items-center">
          <p>© 2026 {PROFILE.name} · {PROFILE.domain}</p>
          <p className="font-mono-tech">Built with React, GSAP &amp; Lenis</p>
        </div>
      </div>
    </section>
  );
}
