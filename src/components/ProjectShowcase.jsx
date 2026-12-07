import React, { useRef, useState } from 'react';
import { ArrowUpRight, Github, RotateCcw, X } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import InteractivePlaygrounds from './InteractivePlaygrounds';

const INITIAL_POS = [
  { x: 42, y: 56, rot: -2.5 },
  { x: 375, y: 40, rot: 1.8 },
  { x: 715, y: 68, rot: -1.4 },
  { x: 95, y: 340, rot: 2.2 },
  { x: 430, y: 325, rot: -2.0 },
  { x: 760, y: 348, rot: 1.5 },
];

export default function ProjectShowcase() {
  const deskRef = useRef(null);
  const [positions, setPositions] = useState(INITIAL_POS);
  const [zOrders, setZOrders] = useState([1, 2, 3, 4, 5, 6]);
  const [topZ, setTopZ] = useState(10);
  const [activeIdx, setActiveIdx] = useState(null);

  const handlePointerDown = (idx, e) => {
    const desk = deskRef.current;
    if (!desk) return;
    const card = e.currentTarget;
    const startX = e.clientX;
    const startY = e.clientY;
    const orig = positions[idx];
    let moved = false;

    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setZOrders((prev) => prev.map((z, i) => (i === idx ? nextZ : z)));
    card.setPointerCapture(e.pointerId);

    const onMove = (ev) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) moved = true;
      const maxX = desk.clientWidth - card.offsetWidth - 16;
      const maxY = desk.clientHeight - card.offsetHeight - 16;
      setPositions((prev) =>
        prev.map((p, i) =>
          i === idx
            ? { ...p, x: Math.max(16, Math.min(maxX, orig.x + dx)), y: Math.max(16, Math.min(maxY, orig.y + dy)) }
            : p
        )
      );
    };

    const onUp = (ev) => {
      card.releasePointerCapture(ev.pointerId);
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerup', onUp);
      if (!moved) setActiveIdx(idx);
    };

    card.addEventListener('pointermove', onMove);
    card.addEventListener('pointerup', onUp);
  };

  const current = activeIdx !== null ? PROJECTS[activeIdx] : null;

  return (
    <section id="workbench" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#5C5852]">01 / Spatial Workbench</p>
            <h2 className="font-serif-editorial mt-2 text-4xl text-[#111110] sm:text-6xl">
              An interactive desk of <span className="italic">shipped</span> systems.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="hidden font-mono-tech text-xs text-[#5C5852] lg:inline">
              Drag any specimen to arrange · Click to launch sandbox
            </span>
            <button
              type="button"
              onClick={() => setPositions(INITIAL_POS)}
              className="hidden items-center gap-1.5 rounded-full border border-[#D4CFC5] bg-[#FAF8F3] px-4 py-2 font-mono-tech text-xs font-semibold text-[#111110] transition hover:border-[#111110] lg:inline-flex"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Desk</span>
            </button>
          </div>
        </div>

        {/* Desktop Spatial Draggable Workbench */}
        <div
          ref={deskRef}
          className="relative mt-10 hidden h-[640px] w-full overflow-hidden rounded-[2rem] border border-[#D4CFC5] bg-[#F4F1EA] shadow-inner lg:block"
          style={{
            backgroundImage:
              'radial-gradient(rgba(17,17,16,0.14) 1px, transparent 1px), linear-gradient(to right, rgba(17,17,16,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,16,0.035) 1px, transparent 1px)',
            backgroundSize: '24px 24px, 96px 96px, 96px 96px',
          }}
        >
          <div className="pointer-events-none absolute left-5 top-4 font-mono-tech text-[10px] uppercase tracking-widest text-[#5C5852]/70">
            FIG 01 // ARCHITECTURAL SPECIMEN BOARD · 6 MODULES
          </div>
          <div className="pointer-events-none absolute bottom-4 right-5 font-mono-tech text-[10px] uppercase tracking-widest text-[#5C5852]/70">
            CLICK ANY SPECIMEN FOR LIVE SANDBOX →
          </div>

          {PROJECTS.map((p, idx) => (
            <div
              key={p.id}
              onPointerDown={(e) => handlePointerDown(idx, e)}
              style={{
                left: positions[idx].x,
                top: positions[idx].y,
                transform: `rotate(${positions[idx].rot}deg)`,
                zIndex: zOrders[idx],
              }}
              className="absolute w-[280px] cursor-grab touch-none select-none rounded-3xl border border-[#D4CFC5] bg-white p-5 shadow-lg transition-shadow hover:border-[#111110] active:cursor-grabbing active:shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] font-bold text-white" style={{ background: p.accent }}>
                  0{idx + 1}
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#5C5852]">{p.category}</span>
              </div>
              <h3 className="font-serif-editorial mt-3 text-3xl text-[#111110]">{p.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5C5852]">{p.tagline}</p>
              <div className="mt-4 flex flex-wrap gap-1">
                {p.stack.slice(0, 3).map((s) => (
                  <span key={s} className="rounded-md border border-[#E4E0D8] bg-[#FAF8F3] px-2 py-0.5 font-mono-tech text-[10px]">
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#E4E0D8] pt-3">
                <span className="font-mono-tech text-[10px] text-[#5C5852]">Drag or click</span>
                <span className="font-mono-tech text-[11px] font-semibold" style={{ color: p.accent }}>
                  Launch Sandbox →
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Tactile Shelf */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
          {PROJECTS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className="flex flex-col justify-between rounded-3xl border border-[#E4E0D8] bg-[#FAF8F3] p-5 text-left transition active:scale-[0.98]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] font-bold text-white" style={{ background: p.accent }}>
                    0{idx + 1}
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase text-[#5C5852]">{p.category}</span>
                </div>
                <h3 className="font-serif-editorial mt-3 text-3xl text-[#111110]">{p.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#5C5852]">{p.tagline}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[#E4E0D8] pt-3">
                <span className="font-mono-tech text-[10px] text-[#5C5852]">{p.stack.slice(0, 3).join(' · ')}</span>
                <span className="font-mono-tech text-xs font-semibold" style={{ color: p.accent }}>
                  Open Sandbox →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Split-Curtain Case Study Modal */}
      {current && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 backdrop-blur-md sm:p-6" onClick={() => setActiveIdx(null)}>
          <div className="relative max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-[2rem] border border-[#E4E0D8] bg-[#FAF8F3] p-6 shadow-2xl sm:p-10" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between gap-4 border-b border-[#E4E0D8] pb-4">
              <div className="flex items-center gap-3">
                <span className="rounded-full px-3 py-1 font-mono-tech text-[11px] font-semibold text-white" style={{ background: current.accent }}>
                  0{activeIdx + 1} / 0{PROJECTS.length}
                </span>
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[#5C5852]">{current.category}</span>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setActiveIdx((activeIdx - 1 + PROJECTS.length) % PROJECTS.length)} className="rounded-full border border-[#D4CFC5] bg-white px-3 py-1.5 font-mono-tech text-xs font-semibold hover:border-[#111110]">
                  ← Prev
                </button>
                <button type="button" onClick={() => setActiveIdx((activeIdx + 1) % PROJECTS.length)} className="rounded-full border border-[#D4CFC5] bg-white px-3 py-1.5 font-mono-tech text-xs font-semibold hover:border-[#111110]">
                  Next →
                </button>
                <button type="button" onClick={() => setActiveIdx(null)} className="ml-2 rounded-full bg-[#111110] p-2 text-white hover:bg-[#FF4D2E]">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h3 className="font-serif-editorial text-4xl leading-[0.98] text-[#111110] sm:text-5xl">{current.title}</h3>
                <p className="mt-3 text-base font-semibold text-[#111110]">{current.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5852]">{current.desc}</p>
                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  {current.highlights.map((h) => (
                    <div key={h.label} className="rounded-xl border border-[#E4E0D8] bg-white p-3">
                      <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#5C5852]">{h.label}</p>
                      <p className="mt-0.5 text-xs font-semibold text-[#111110]">{h.value}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {current.stack.map((s) => (
                    <span key={s} className="rounded-full border border-[#E4E0D8] bg-white px-2.5 py-1 font-mono-tech text-[11px] text-[#111110]">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={current.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-[#111110] bg-white px-5 py-2.5 text-xs font-semibold text-[#111110] transition hover:bg-[#111110] hover:text-white">
                    <Github className="h-3.5 w-3.5" />
                    <span>Source Code</span>
                  </a>
                  {current.live && (
                    <a href={current.live} target="_blank" rel="noopener noreferrer" style={{ background: current.accent }} className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold text-white transition hover:opacity-90">
                      <span>Open Live App</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-3xl border border-[#E4E0D8] bg-white p-5 shadow-sm sm:p-6">
                  <InteractivePlaygrounds project={current} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
