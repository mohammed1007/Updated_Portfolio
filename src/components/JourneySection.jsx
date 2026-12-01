import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Cpu, GraduationCap } from 'lucide-react';
import GlassCard from './GlassCard';
import { skillGroups, timeline } from '../data/profile';

export default function JourneySection() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 75%'],
  });
  const lineScaleY = useSpring(scrollYProgress, { stiffness: 160, damping: 26 });

  return (
    <section id="journey" className="section-pad">
      <div className="container-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: '2.75rem' }}
        >
          <div className="glass-chip" style={{ marginBottom: '0.85rem' }}>
            <GraduationCap size={14} color="#34d399" />
            <span>Education &amp; Capabilities</span>
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)',
              fontWeight: 700,
              margin: '0 0 0.6rem 0',
            }}
          >
            Experience, dual degree &amp; craft.
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '60ch', margin: 0, lineHeight: 1.65 }}>
            From evaluating AI agents and training code models to deploying cloud stacks and studying Computer &amp; AI Engineering at Ain Shams University &amp; UEL.
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '2rem',
            alignItems: 'start',
          }}
        >
          {/* Left: Scroll-drawn Timeline */}
          <div ref={timelineRef} style={{ position: 'relative', paddingLeft: '1.75rem' }}>
            {/* Static subtle track */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '6px',
                top: '0.5rem',
                bottom: '0.5rem',
                width: '2px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '999px',
              }}
            />
            {/* Scroll-animated glowing progress beam */}
            <motion.div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '6px',
                top: '0.5rem',
                bottom: '0.5rem',
                width: '2px',
                transformOrigin: 'top',
                scaleY: lineScaleY,
                background: 'linear-gradient(180deg, #38bdf8, #818cf8, #34d399)',
                boxShadow: '0 0 12px rgba(56, 189, 248, 0.6)',
                borderRadius: '999px',
              }}
            />

            <div style={{ display: 'grid', gap: '1.25rem' }}>
              {timeline.map((item, idx) => (
                <motion.div
                  key={item.period + item.role}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  style={{ position: 'relative' }}
                >
                  {/* Timeline node dot */}
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: '-1.75rem',
                      top: '1.4rem',
                      width: '14px',
                      height: '14px',
                      borderRadius: '9999px',
                      background: '#050814',
                      border: '2px solid #38bdf8',
                      boxShadow: '0 0 14px rgba(56, 189, 248, 0.7)',
                    }}
                  />

                  <GlassCard style={{ padding: '1.35rem 1.5rem' }}>
                    <div
                      className="font-mono-code"
                      style={{
                        fontSize: '0.76rem',
                        color: '#7dd3fc',
                        marginBottom: '0.35rem',
                      }}
                    >
                      {item.period}
                    </div>
                    <h3 className="font-display" style={{ fontSize: '1.12rem', margin: '0 0 0.25rem 0' }}>
                      {item.role}
                    </h3>
                    <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                      {item.org}
                    </div>
                    <p
                      style={{
                        fontSize: '0.9rem',
                        lineHeight: 1.6,
                        color: 'var(--text-secondary)',
                        margin: '0 0 0.9rem 0',
                      }}
                    >
                      {item.description}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {item.tags.map((tag) => (
                        <span key={tag} className="glass-chip" style={{ fontSize: '0.72rem' }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Skills Glass Matrix */}
          <div style={{ display: 'grid', gap: '1.25rem' }}>
            {skillGroups.map((group, idx) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <GlassCard style={{ padding: '1.45rem 1.5rem' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.55rem',
                      marginBottom: '1rem',
                    }}
                  >
                    <Cpu size={16} color="#818cf8" />
                    <h3 className="font-display" style={{ fontSize: '1.05rem', margin: 0 }}>
                      {group.title}
                    </h3>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {group.items.map((skill) => (
                      <motion.span
                        key={skill}
                        whileHover={{ y: -2, scale: 1.03 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                        className="glass-chip"
                        style={{
                          padding: '0.45rem 0.85rem',
                          fontSize: '0.82rem',
                          color: '#f1f5f9',
                        }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
