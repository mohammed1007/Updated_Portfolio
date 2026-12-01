import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, FileText, MapPin, Sparkles } from 'lucide-react';
import GlassCard from './GlassCard';
import { profile } from '../data/profile';

function getCairoTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Cairo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return 'UTC+2';
  }
}

export default function HeroSection({ onNavigate, onOpenCv }) {
  const [cairoTime, setCairoTime] = useState(getCairoTime);

  useEffect(() => {
    const id = setInterval(() => setCairoTime(getCairoTime()), 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '6.5rem',
        paddingBottom: '4rem',
      }}
    >
      <div className="container-shell">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2.5rem',
            alignItems: 'center',
          }}
        >
          {/* Left column: Display intro */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.08, duration: 0.5 }}
              className="glass-chip"
              style={{ marginBottom: '1.35rem', padding: '0.42rem 0.9rem' }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '9999px',
                  background: '#34d399',
                  boxShadow: '0 0 12px #34d399',
                }}
              />
              <span>{profile.availability}</span>
            </motion.div>

            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(2.35rem, 5vw, 4rem)',
                fontWeight: 800,
                lineHeight: 1.07,
                margin: '0 0 1.25rem 0',
                background: 'linear-gradient(180deg, #ffffff 0%, rgba(226,232,240,0.78) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {profile.headline}
            </h1>

            <p
              style={{
                fontSize: 'clamp(1rem, 1.5vw, 1.14rem)',
                lineHeight: 1.7,
                color: 'var(--text-secondary)',
                margin: '0 0 2rem 0',
                maxWidth: '56ch',
              }}
            >
              {profile.subheadline}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center' }}>
              <button
                type="button"
                className="glass-btn-primary"
                onClick={() => onNavigate('projects')}
              >
                <span>Explore Work</span>
                <ArrowRight size={17} />
              </button>

              <button
                type="button"
                className="glass-btn-secondary"
                onClick={onOpenCv}
              >
                <FileText size={16} />
                <span>View / Download CV</span>
              </button>
            </div>
          </motion.div>

          {/* Right column: iOS Liquid Glass Developer Identity Widget */}
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.16, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <GlassCard tilt style={{ padding: '1.75rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1.4rem',
                  gap: '1rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div
                    style={{
                      width: '3.25rem',
                      height: '3.25rem',
                      borderRadius: '1.1rem',
                      display: 'grid',
                      placeItems: 'center',
                      fontWeight: 800,
                      fontSize: '1.1rem',
                      background: 'linear-gradient(135deg, #38bdf8 0%, #6366f1 100%)',
                      color: '#04101f',
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.65), 0 10px 24px -6px rgba(56,189,248,0.45)',
                    }}
                  >
                    {profile.monogram}
                  </div>
                  <div>
                    <div className="font-display" style={{ fontWeight: 700, fontSize: '1.12rem' }}>
                      {profile.name}
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                      {profile.title}
                    </div>
                  </div>
                </div>

                <span className="glass-chip font-mono-code" style={{ fontSize: '0.72rem' }}>
                  <Sparkles size={12} color="#38bdf8" />
                  <span>v2.0</span>
                </span>
              </div>

              {/* 2x2 iOS widget stat tiles */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                  marginBottom: '1.25rem',
                }}
              >
                {profile.quickStats.map((stat) => (
                  <div
                    key={stat.label}
                    style={{
                      padding: '0.85rem 0.95rem',
                      borderRadius: '1rem',
                      background: 'rgba(255, 255, 255, 0.045)',
                      border: '1px solid rgba(255, 255, 255, 0.09)',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '0.72rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.07em',
                        color: 'var(--text-muted)',
                        marginBottom: '0.25rem',
                      }}
                    >
                      {stat.label}
                    </div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#f8fafc' }}>
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer bar inside glass card */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '1rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <MapPin size={14} color="#38bdf8" />
                  {profile.location} • {cairoTime}
                </span>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#7dd3fc',
                    fontWeight: 600,
                    fontSize: '0.82rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    cursor: 'pointer',
                  }}
                >
                  <span>Let&apos;s talk</span>
                  <ArrowDownRight size={15} />
                </button>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
