import React from 'react';
import { PROFILE } from '../data/profile';

export default function Navbar({ onOpenCv }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E2DC] bg-[#FAF9F6]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#121212]">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#121212] font-mono-tech text-xs text-[#FAF9F6]">
            {PROFILE.initials}
          </span>
          <span>{PROFILE.shortName}</span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-[#57534E] md:flex">
          <a href="#showcase" className="transition-colors hover:text-[#121212]">Selected Work</a>
          <a href="#journey" className="transition-colors hover:text-[#121212]">Story &amp; Craft</a>
          <a href="#contact" className="transition-colors hover:text-[#121212]">Contact</a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenCv}
            className="rounded-full border border-[#D6D2C9] bg-white px-4 py-1.5 text-xs font-semibold text-[#121212] transition hover:border-[#121212] hover:bg-[#121212] hover:text-white"
          >
            Curriculum Vitae
          </button>
          <a
            href="#contact"
            className="hidden rounded-full bg-[#121212] px-4 py-1.5 text-xs font-semibold text-[#FAF9F6] transition hover:opacity-85 sm:inline-flex"
          >
            Get in touch
          </a>
        </div>
      </div>
    </header>
  );
}
