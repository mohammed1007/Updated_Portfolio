import { motion, useScroll, useSpring } from 'framer-motion';
import { FileText } from 'lucide-react';
import { profile } from '../data/profile';

const navItems = [
  { id: 'hero', label: 'Overview' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export default function FloatingNav({ activeSection, onNavigate, onOpenCv }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  return (
    <header
      className="no-print"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        padding: '0.9rem 1rem',
        pointerEvents: 'none',
      }}
    >
      {/* Subtle top scroll progress ribbon */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: 'linear-gradient(90deg, #38bdf8, #818cf8, #34d399)',
          transformOrigin: '0%',
          scaleX,
          zIndex: 50,
        }}
      />

      <div
        style={{
          maxWidth: '940px',
          marginInline: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
        }}
      >
        {/* Dynamic Island brand pill */}
        <motion.button
          type="button"
          onClick={() => onNavigate('hero')}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="liquid-pill"
          style={{
            pointerEvents: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.45rem 0.9rem 0.45rem 0.45rem',
            borderRadius: '9999px',
            color: '#f8fafc',
            cursor: 'pointer',
          }}
        >
          <span
            style={{
              width: '2rem',
              height: '2rem',
              borderRadius: '9999px',
              display: 'grid',
              placeItems: 'center',
              fontSize: '0.78rem',
              fontWeight: 700,
              background: 'linear-gradient(135deg, #38bdf8, #818cf8)',
              color: '#04101f',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.65)',
            }}
          >
            {profile.monogram}
          </span>
          <span style={{ fontSize: '0.86rem', fontWeight: 600, letterSpacing: '-0.01em' }}>
            {profile.shortName}
          </span>
        </motion.button>

        {/* Center section switcher */}
        <nav
          aria-label="Primary"
          className="liquid-pill"
          style={{
            pointerEvents: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
            padding: '0.3rem',
            borderRadius: '9999px',
            overflowX: 'auto',
            maxWidth: '100%',
          }}
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                style={{
                  position: 'relative',
                  padding: '0.45rem 0.85rem',
                  borderRadius: '9999px',
                  border: 'none',
                  background: 'transparent',
                  color: isActive ? '#ffffff' : 'rgba(226, 232, 240, 0.72)',
                  fontSize: '0.83rem',
                  fontWeight: isActive ? 600 : 500,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'color 0.2s ease',
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '9999px',
                      background: 'rgba(255, 255, 255, 0.14)',
                      border: '1px solid rgba(255, 255, 255, 0.22)',
                      boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.25)',
                      zIndex: -1,
                    }}
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Quick CV pill */}
        <motion.button
          type="button"
          onClick={onOpenCv}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="liquid-pill"
          style={{
            pointerEvents: 'auto',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.52rem 0.95rem',
            borderRadius: '9999px',
            color: '#bae6fd',
            fontSize: '0.83rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          <FileText size={15} />
          <span>CV</span>
        </motion.button>
      </div>
    </header>
  );
}
