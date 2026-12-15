import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play, MoveHorizontal } from 'lucide-react';
import { createSculpture } from './sculpture';

const forms = ['Trefoil', 'Ripple', 'Infinity'];

export default function GlassScene() {
  const canvas = useRef(null);
  const [shape, setShape] = useState(0);
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const motion = useRef({ paused, shape });
  const [interacted, setInteracted] = useState(false);

  useEffect(() => {
    const element = canvas.current;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let scene, id, last = 0, clock = 0, visible = false;
    let x = 0, y = 0, targetX = 0, targetY = 0, drag = null;
    const state = motion.current;

    function draw(now) {
      id = null;
      if (!visible || document.hidden) return;
      const elapsed = now-last;
      if (elapsed >= scene.interval-1 || state.paused || last === 0) {
        const dt = Math.min(.05,elapsed*.001);
        last = now;
        if (!state.paused) clock += dt;
        const follow = state.paused || reduced.matches ? 1 : 1-Math.exp(-10*dt);
        x += (targetX-x)*follow;
        y += (targetY-y)*follow;
        scene.render(state.shape,clock,x,y);
      }
      if (!state.paused) wake();
    }
    function wake() {
      if (visible && !document.hidden && id == null) id = requestAnimationFrame(draw);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !scene) scene = createSculpture(element);
      if (visible) scene.resize(element.clientWidth);
      wake();
    });
    observer.observe(element);
    const resize = new ResizeObserver(() => {
      scene?.resize(element.clientWidth);
      wake();
    });
    resize.observe(element);
    function down(e) {
      if (!e.isPrimary || e.button !== 0) return;
      element.setPointerCapture(e.pointerId);
      drag = { x:e.clientX, y:e.clientY, yaw:targetX, pitch:targetY, id:e.pointerId };
    }
    function move(e) {
      if (drag?.id !== e.pointerId) return;
      const scale = 5 / element.clientWidth;
      targetX = drag.yaw + (e.clientX-drag.x)*scale;
      targetY = drag.pitch - (e.clientY-drag.y)*scale;
      setInteracted(true);
      wake();
    }
    function up() { drag = null; }
    function preference() { setPaused(reduced.matches); }
    function turn(e) {
      if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key)) return;
      e.preventDefault();
      if (e.key === 'Home') targetX = targetY = 0;
      if (e.key === 'ArrowLeft') targetX -= .32;
      if (e.key === 'ArrowRight') targetX += .32;
      if (e.key === 'ArrowUp') targetY += .32;
      if (e.key === 'ArrowDown') targetY -= .32;
      setInteracted(true);
      wake();
    }
    state.wake = wake;
    state.reset = () => { targetX = targetY = 0; };
    const listeners = [[element,'pointerdown',down],[element,'pointermove',move],
      [element,'lostpointercapture',up],[element,'keydown',turn],
      [document,'visibilitychange',wake],[reduced,'change',preference]];
    listeners.forEach(([obj,event,fn]) => obj.addEventListener(event,fn));
    return () => {
      listeners.forEach(([obj,event,fn]) => obj.removeEventListener(event,fn));
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(id);
      scene?.dispose();
    };
  }, []);

  useEffect(() => {
    const state = motion.current;
    if (state.shape !== shape) {
      state.reset();
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        canvas.current.animate([
          { transform:'scale(.76) rotate(-16deg)', opacity:.15, filter:'blur(14px)' },
          { transform:'scale(1.03) rotate(2deg)', opacity:1, filter:'blur(0)' },
          { transform:'scale(1) rotate(0)' },
        ], { duration:660, easing:'cubic-bezier(.2,.75,.2,1)' });
      }
    }
    Object.assign(state,{shape,paused});
    state.wake();
  }, [shape,paused]);

  return (
    <div className="exhibit" data-shape={shape} data-paused={paused}>
      <div className="sculpture">
        <div className="aura" />
        <div className="trajectory" aria-hidden="true"><i /><i /></div>
        <canvas ref={canvas} tabIndex={0} width="640" height="640"
          aria-label={forms[shape] + ' glass sculpture. Drag or use the arrow keys to rotate. Home resets the view.'} />
        <div className="satellites" aria-hidden="true"><i /><i /><i /></div>
        <span className={'drag-hint' + (interacted ? ' used' : '')}><MoveHorizontal size={16} /> Drag to rotate</span>
      </div>
      <div className="controls">
        <div role="group" aria-label="Glass sculptures" className="switcher glass-button">
          <button aria-label="Previous sculpture" onClick={() => setShape((shape+forms.length-1)%forms.length)}><ArrowLeft size={17} /></button>
          <span aria-live="polite"><b>0{shape+1}</b> / 03</span>
          <button aria-label="Next sculpture" onClick={() => setShape((shape+1)%forms.length)}><ArrowRight size={17} /></button>
        </div>
        <button className="glass-button playback" aria-label={paused ? 'Play animation' : 'Pause animation'} onClick={() => setPaused(!paused)}>
          {paused ? <Play size={15} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
        </button>
      </div>
    </div>
  );
}
