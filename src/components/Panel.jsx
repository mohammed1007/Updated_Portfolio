import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export default function Panel({ title, label, onClose, children, small }) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog ref={dialog} className={'panel' + (small ? ' small' : '')} aria-labelledby="panel-title"
      onCancel={onClose} onClick={event => { if (event.target === dialog.current) onClose(); }}>
      <div className="panel-body">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">{label}</p>
            <h2 id="panel-title">{title}</h2>
          </div>
          <button type="button" className="glass-button playback" onClick={onClose} aria-label="Close">
            <X size={18}/>
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
