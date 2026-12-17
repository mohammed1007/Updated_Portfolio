import { useLayoutEffect } from 'react';
import { transition } from './transition';

const clamp = x => Math.max(0, Math.min(1, x));
const ease = t => t * t * (3 - 2 * t);

export default function useStage(track) {
  useLayoutEffect(() => {
    const root = track.current;
    const scenes = [...root.querySelectorAll('.scene')];
    const last = scenes.length - 1;
    const glass = root.querySelector('.sculpture canvas');
    const dust = root.querySelector('.dust');
    const header = document.querySelector('header');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const progress = [];
    let frame = 0, previousTime = 0, position = 0, velocity = 0, previousReveal;
    let unit = root.offsetHeight / scenes.length;

    function render() {
      const current = Math.min(Math.round(position), last);
      const atEnd = position > last + .9;
      header.classList.toggle('dark', current > 0 && !atEnd);
      header.classList.toggle('over', atEnd);
      transition(dust, position, reduced.matches);

      scenes.forEach((scene, i) => {
        const distance = i === last ? Math.min(position - i, 0) : position - i;
        const active = current === i && !atEnd;
        if (scene.inert === active) scene.inert = !active;
        scene.classList.toggle('active', active);
        const t = reduced.matches ? Number(i !== current) : ease(clamp((Math.abs(distance) - .05) / .9));
        const shift = -Math.sign(distance) * t;
        if (progress[i] === shift) return;
        progress[i] = shift;
        scene.style.visibility = t === 1 ? 'hidden' : 'visible';
        scene.classList.toggle('moving', t > 0 && t < 1);
        if (t === 1) return;
        scene.style.setProperty('--in', Math.max(0, shift));
        scene.style.setProperty('--out', Math.max(0, -shift));
        scene.style.setProperty('--shift', shift);
        // Keep the DOM paint order stable even as keyboard / pointer ownership changes.
        scene.style.opacity = 1 - ease(clamp((t - .04) / .83));
      });
      const reveal = reduced.matches ? 0 : ease(clamp((position - .04) / .78));
      if (previousReveal !== reveal) {
        glass.dispatchEvent(new CustomEvent('reveal', { detail: reveal }));
        previousReveal = reveal;
      }
    }

    function update(now) {
      frame = 0;
      const goal = Math.max(0, window.scrollY / unit);
      if (reduced.matches || goal > last || position > last || Math.abs(goal - position) > 1.75) {
        position = goal;
        velocity = 0;
      } else {
        // Critically damped follower with an analytic time step. Scroll and snapping
        // stay native, including on touchscreens. Only the presentation trails input.
        const dt = previousTime ? Math.min(.05, Math.max(0, now - previousTime) / 1000) : 1 / 60;
        const rate = 17;
        const delta = position - goal;
        const v = velocity + rate * delta;
        const decay = Math.exp(-rate * dt);
        velocity = (velocity - rate * v * dt) * decay;
        position = goal + (delta + v * dt) * decay;
        if (Math.abs(position - goal) < .001 && Math.abs(velocity) < .02) {
          position = goal;
          velocity = 0;
        }
      }
      render();
      previousTime = 0;
      if (position !== goal || velocity !== 0) {
        previousTime = now;
        schedule();
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function sync() {
      unit = root.offsetHeight / scenes.length;
      position = Math.max(0, window.scrollY / unit);
      velocity = previousTime = 0;
      render();
    }

    // A long index jump should not race through every intermediate exhibition.
    function navigate(event) {
      const link = event.target.closest('a[href^="#"]');
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey || reduced.matches) return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target || Math.abs(target.getBoundingClientRect().top) < 1.3 * unit) return;
      event.preventDefault();
      const jump = () => {
        if (location.hash !== link.hash) history.pushState(null, '', link.hash);
        target.scrollIntoView({ behavior: 'instant', block: 'start' });
        sync();
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      };
      // Allow React to dismiss the index / mobile menu before capturing the page.
      requestAnimationFrame(() => {
        if (document.startViewTransition) document.startViewTransition(jump);
        else jump();
      });
    }

    const anchor = document.getElementById(location.hash.slice(1));
    if (anchor && !window.scrollY) anchor.scrollIntoView({ behavior: 'instant' });
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(root);
    window.addEventListener('scroll', schedule, { passive: true });
    document.addEventListener('click', navigate, true);
    reduced.addEventListener('change', sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      document.removeEventListener('click', navigate, true);
      reduced.removeEventListener('change', sync);
    };
  }, [track]);
}
