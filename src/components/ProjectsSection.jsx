import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Code2, ExternalLink, Layers, X } from 'lucide-react';
import GlassCard from './GlassCard';
import { projectCategories, projects } from '../data/profile';

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const visibleProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="projects" className="section-pad">
      <div className="container-shell">
        {/* Section header + segmented iOS filter pill */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1.5rem',
            marginBottom: '2.5rem',
          }}
        >
          <div>
            <div className="glass-chip" style={{ marginBottom: '0.85rem' }}>
              <Layers size={13} color="#38bdf8" />
              <span>Selected Work</span>
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)',
                fontWeight: 700,
                margin: 0,
              }}
            >
              Projects built to flow &amp; scale.
            </h2>
          </div>

          {/* iOS segmented glass filter bar */}
          <div
            className="liquid-pill"
            style={{
              display: 'inline-flex',
              flexWrap: 'wrap',
              gap: '0.25rem',
              padding: '0.3rem',
              borderRadius: '9999px',
            }}
          >
            {projectCategories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    position: 'relative',
                    padding: '0.45rem 0.9rem',
                    borderRadius: '9999px',
                    border: 'none',
                    background: 'transparent',
                    color: isSelected ? '#ffffff' : 'rgba(226, 232, 240, 0.72)',
                    fontSize: '0.83rem',
                    fontWeight: isSelected ? 600 : 500,
                    cursor: 'pointer',
                  }}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: '9999px',
                        background: 'rgba(56, 189, 248, 0.22)',
                        border: '1px solid rgba(125, 211, 252, 0.45)',
                        zIndex: -1,
                      }}
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Project Bento Grid */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '1.35rem',
          }}
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <GlassCard
                  tilt
                  onClick={() => setActiveProject(project)}
                  style={{
                    padding: '1.65rem',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '1.1rem',
                      }}
                    >
                      <span className="glass-chip" style={{ fontSize: '0.74rem' }}>
                        {project.category}
                      </span>
                      <span
                        className="font-mono-code"
                        style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}
                      >
                        {project.year}
                      </span>
                    </div>

                    <h3
                      className="font-display"
                      style={{
                        fontSize: '1.3rem',
                        fontWeight: 700,
                        margin: '0 0 0.55rem 0',
                        color: '#ffffff',
                      }}
                    >
                      {project.title}
                    </h3>

                    <p
                      style={{
                        fontSize: '0.93rem',
                        lineHeight: 1.65,
                        color: 'var(--text-secondary)',
                        margin: '0 0 1.25rem 0',
                      }}
                    >
                      {project.tagline}
                    </p>
                  </div>

                  <div>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '0.45rem',
                        marginBottom: '1.2rem',
                      }}
                    >
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-code"
                          style={{
                            fontSize: '0.72rem',
                            padding: '0.26rem 0.62rem',
                            borderRadius: '9999px',
                            background: 'rgba(255, 255, 255, 0.055)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            color: '#cbd5e1',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingTop: '0.9rem',
                        borderTop: '1px solid rgba(255, 255, 255, 0.09)',
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        color: '#7dd3fc',
                      }}
                    >
                      <span>Inspect architecture</span>
                      <ArrowUpRight size={16} />
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* iOS Liquid Glass Project Detail Sheet Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 60,
              display: 'grid',
              placeItems: 'center',
              padding: '1.25rem',
              background: 'rgba(2, 6, 23, 0.72)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              style={{ width: '100%', maxWidth: '640px' }}
            >
              <GlassCard
                interactive={false}
                style={{
                  padding: '2rem',
                  background: 'rgba(13, 20, 40, 0.84)',
                  maxHeight: '88vh',
                  overflowY: 'auto',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '1rem',
                    marginBottom: '1.25rem',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.65rem' }}>
                      <span className="glass-chip">{activeProject.category}</span>
                      <span className="glass-chip font-mono-code">{activeProject.year}</span>
                    </div>
                    <h3 className="font-display" style={{ fontSize: '1.65rem', margin: 0 }}>
                      {activeProject.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    aria-label="Close project details"
                    onClick={() => setActiveProject(null)}
                    style={{
                      width: '2.25rem',
                      height: '2.25rem',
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

                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.4rem' }}>
                  {activeProject.summary}
                </p>

                <div style={{ marginBottom: '1.4rem' }}>
                  <div
                    style={{
                      fontSize: '0.78rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: '#7dd3fc',
                      fontWeight: 600,
                      marginBottom: '0.65rem',
                    }}
                  >
                    Key Highlights
                  </div>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: '1.15rem',
                      display: 'grid',
                      gap: '0.5rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.6,
                    }}
                  >
                    {activeProject.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.45rem',
                    marginBottom: '1.75rem',
                  }}
                >
                  {activeProject.stack.map((tech) => (
                    <span key={tech} className="glass-chip font-mono-code">
                      {tech}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  {activeProject.repoUrl && (
                    <a
                      href={activeProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="glass-btn-secondary"
                    >
                      <Code2 size={16} />
                      <span>Source Code</span>
                    </a>
                  )}
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="glass-btn-primary"
                    >
                      <span>Live Site</span>
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
