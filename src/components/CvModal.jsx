import React from 'react';
import { X } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function CvModal({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E5E2DC] bg-[#FAF9F6] p-6 shadow-2xl sm:p-8" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E2DC] pb-4">
          <div>
            <h3 className="font-serif-editorial text-3xl text-[#121212]">{PROFILE.name}</h3>
            <p className="mt-1 text-sm text-[#57534E]">{PROFILE.education.degree} · {PROFILE.location}</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-full border border-[#D6D2C9] bg-white p-2 text-[#121212] hover:bg-[#121212] hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm text-[#57534E]">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-wider text-[#121212]">Experience</p>
            <ul className="mt-2 space-y-2">
              {PROFILE.timeline.map((t) => (
                <li key={t.role}>
                  <strong className="text-[#121212]">{t.role}</strong> — {t.org} ({t.period})
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-wider text-[#121212]">Coursework &amp; Systems</p>
            <p className="mt-1.5">{PROFILE.education.coursework.join(', ')}.</p>
          </div>
          {PROFILE.cvPdfUrl && (
            <a href={PROFILE.cvPdfUrl} download className="inline-flex rounded-full bg-[#121212] px-5 py-2 text-xs font-semibold text-white">
              Download PDF CV
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
