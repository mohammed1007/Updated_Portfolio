import React, { useLayoutEffect, useRef } from 'react';
import { X } from 'lucide-react';

export default function Panel({ title, label, onClose, children, small }) {
  const dialog = useRef(null);
  useLayoutEffect(() => {
    const element = dialog.current;
    const trigger = document.activeElement;
    // Preserve the layout width behind the blur on classic-scrollbar systems.
    const page = document.documentElement;
    page.style.setProperty('--scroll-space', (innerWidth - page.clientWidth) + 'px');
    if (small && trigger?.matches('.cv-trigger')) {
      const rect = trigger.getBoundingClientRect();
      // Hint at the card's origin without flying the full document across the page.
      const offset = (v) => Math.max(-42, Math.min(42, v * .08)) + 'px';
      element.style.setProperty('--origin-x', offset(rect.left - innerWidth / 2));
      element.style.setProperty('--origin-y', offset(rect.top - innerHeight / 2));
    }
    element.showModal();
    return () => {
      element.close();
      page.style.removeProperty('--scroll-space');
    };
  }, [small]);

  function dismiss() {
    const element = dialog.current;
    if (!small || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onClose();
      return;
    }
    if (element.classList.contains('leaving')) return;
    element.classList.add('leaving');
    const animation = element.getAnimations().find(a => a.animationName === 'card-close');
    if (!animation) return onClose();
    const finish = () => { if (element.open) onClose(); };
    animation.finished.then(finish, finish);
  }

  return (
    <dialog ref={dialog} className={'panel' + (small ? ' small' : '')} aria-labelledby="panel-title"
      onCancel={event => { event.preventDefault(); dismiss(); }}
      onClick={event => { if (event.target === dialog.current) dismiss(); }}>
      <div className="panel-body">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">{label}</p>
            <h2 id="panel-title">{title}</h2>
          </div>
          <button type="button" className="glass-button playback" onClick={dismiss} aria-label="Close">
            <X size={18}/>
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
