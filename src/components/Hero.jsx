import React, { useEffect, useRef } from 'react';
import { ArrowDownRight, Github } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h, rafId;
    const mouse = { x: -999, y: -999 };

    const resize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    window.addEventListener('mousemove', onMove);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const gap = 36;
      for (let x = gap / 2; x < w; x += gap) {
        for (let y = gap / 2; y < h; y += gap) {
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const dist = Math.hypot(dx, dy);
          let px = x, py = y, r = 1.1, alpha = 0.14;
          if (dist < 130) {
            const force = (130 - dist) / 130;
            px += (dx / dist) * force * 14;
            py += (dy / dist) * force * 14;
            r = 1.1 + force * 1.6;
            alpha = 0.14 + force * 0.45;
          }
          ctx.fillStyle = `rgba(17, 17, 16, ${alpha})`;
          ctx.beginPath();
          ctx.arc(px, py, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      rafId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <section className="relative overflow-hidden border-b border-[#E4E0D8] bg-[#FAF8F3]">
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-20 pt-14 sm:px-8 sm:pb-28 sm:pt-24">
        <div className="max-w-4xl">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#E4E0D8] bg-white/90 px-4 py-1.5 text-xs font-medium text-[#5C5852] backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#FF4D2E]" />
            <span>{PROFILE.location} · Ain Shams × UEL Dual Degree</span>
          </div>

          <h1 className="font-serif-editorial text-5xl leading-[0.92] text-[#111110] sm:text-7xl lg:text-[6.25rem]">
            Systems that <span className="italic text-[#FF4D2E]">scale</span>, compilers that parse, products I <span className="underline decoration-[#D4CFC5] decoration-2 underline-offset-8">actually</span> use.
          </h1>

          <div className="mt-10 flex flex-col justify-between gap-8 border-t border-[#E4E0D8] pt-8 md:flex-row md:items-center">
            <p className="max-w-xl text-base leading-relaxed text-[#5C5852] sm:text-lg">
              I’m <strong className="font-semibold text-[#111110]">{PROFILE.name}</strong>—AI Data Trainer &amp; Technical Writer at Outlier AI (working on AI agent evaluation, RLHF, and code review) and full-stack builder crafting everything from C++ socket balancers to offline-first PWAs.
            </p>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <a href="#workbench" className="inline-flex items-center gap-2.5 rounded-full bg-[#111110] px-6 py-3 text-sm font-semibold text-[#FAF8F3] transition hover:bg-[#FF4D2E] hover:shadow-lg">
                <span>Open Workbench</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#D4CFC5] bg-white px-5 py-3 text-sm font-semibold text-[#111110] transition hover:border-[#111110]">
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
