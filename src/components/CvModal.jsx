import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Printer, X } from 'lucide-react';
import GlassCard from './GlassCard';
import { profile, projects, skillGroups, timeline } from '../data/profile';

export default function CvModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const experienceItems = timeline.slice(0, 3);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="no-print-backdrop"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 70,
            display: 'grid',
            placeItems: 'center',
            padding: '1.25rem',
            background: 'rgba(2, 6, 23, 0.76)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            style={{ width: '100%', maxWidth: '780px' }}
          >
            <GlassCard
              interactive={false}
              style={{
                padding: '1.75rem',
                background: 'rgba(13, 20, 40, 0.92)',
                maxHeight: '88vh',
                overflowY: 'auto',
              }}
            >
              {/* Modal action toolbar */}
              <div
                className="no-print"
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.75rem',
                  marginBottom: '1.25rem',
                  paddingBottom: '1rem',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
                }}
              >
                <span className="glass-chip">Quick Look — Curriculum Vitae</span>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  {profile.cvPdfUrl && (
                    <a
                      href={profile.cvPdfUrl}
                      download
                      className="glass-btn-primary"
                      style={{ padding: '0.55rem 1rem', fontSize: '0.84rem' }}
                    >
                      <Download size={15} />
                      <span>Download PDF</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className={profile.cvPdfUrl ? 'glass-btn-secondary' : 'glass-btn-primary'}
                    style={{ padding: '0.55rem 1rem', fontSize: '0.84rem' }}
                  >
                    <Printer size={15} />
                    <span>Save / Print PDF</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Close CV preview"
                    onClick={onClose}
                    style={{
                      width: '2.1rem',
                      height: '2.1rem',
                      borderRadius: '9999px',
                      border: '1px solid rgba(255,255,255,0.16)',
                      background: 'rgba(255,255,255,0.08)',
                      color: '#f8fafc',
                      display: 'grid',
                      placeItems: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Printable CV Sheet */}
              <div id="cv-printable-sheet" style={{ display: 'grid', gap: '1.15rem' }}>
                <div>
                  <h2 className="font-display" style={{ fontSize: '1.65rem', margin: '0 0 0.25rem 0' }}>
                    {profile.name}
                  </h2>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {profile.phone} • {profile.email} • linkedin.com/in/mohammedshaaban • github.com/mohammed1007 •{' '}
                    {profile.domain}
                  </div>
                </div>

                <div>
                  <h4
                    style={{
                      margin: '0 0 0.45rem 0',
                      fontSize: '0.8rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: '#7dd3fc',
                    }}
                  >
                    Experience
                  </h4>
                  <div style={{ display: 'grid', gap: '0.65rem' }}>
                    {experienceItems.map((exp) => (
                      <div key={exp.role + exp.period} style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <strong>
                            {exp.role} — {exp.org}
                          </strong>
                          <span style={{ color: 'var(--text-muted)', fontSize: '0.84rem' }}>{exp.period}</span>
                        </div>
                        <div style={{ color: 'var(--text-secondary)' }}>{exp.description}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4
                    style={{
                      margin: '0 0 0.4rem 0',
                      fontSize: '0.8rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: '#7dd3fc',
                    }}
                  >
                    Education
                  </h4>
                  <div style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>
                    <strong>{profile.university}</strong> ({profile.location})
                    <div>{profile.degree}</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.86rem' }}>
                      Relevant coursework: {profile.coursework.join(', ')}.
                    </div>
                  </div>
                </div>

                <div>
                  <h4
                    style={{
                      margin: '0 0 0.45rem 0',
                      fontSize: '0.8rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: '#7dd3fc',
                    }}
                  >
                    Selected Projects
                  </h4>
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    {projects.slice(0, 5).map((proj) => (
                      <div key={proj.id} style={{ fontSize: '0.89rem', lineHeight: 1.5 }}>
                        <strong>{proj.title}</strong> ({proj.stack.slice(0, 3).join(', ')}, {proj.year}) —{' '}
                        <span style={{ color: 'var(--text-secondary)' }}>{proj.tagline}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4
                    style={{
                      margin: '0 0 0.45rem 0',
                      fontSize: '0.8rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: '#7dd3fc',
                    }}
                  >
                    Technical Skills
                  </h4>
                  <div style={{ display: 'grid', gap: '0.35rem', fontSize: '0.89rem' }}>
                    {skillGroups.map((grp) => (
                      <div key={grp.title}>
                        <strong>{grp.title}:</strong>{' '}
                        <span style={{ color: 'var(--text-secondary)' }}>{grp.items.join(', ')}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
