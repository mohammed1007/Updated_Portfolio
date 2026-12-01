import { useRef } from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Apple iOS Liquid Glass surface with pointer-tracked specular glow
 * and optional gentle 3D tilt on hover.
 */
export default function GlassCard({
  children,
  className = '',
  style = {},
  interactive = true,
  tilt = false,
  onClick,
  ...rest
}) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!interactive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--mx', `${x}px`);
    cardRef.current.style.setProperty('--my', `${y}px`);

    if (tilt) {
      const px = (x / rect.width - 0.5) * 2;
      const py = (y / rect.height - 0.5) * 2;
      cardRef.current.style.transform = `perspective(900px) rotateX(${(-py * 4).toFixed(2)}deg) rotateY(${(px * 4).toFixed(2)}deg) translateY(-2px)`;
    }
  };

  const handleMouseLeave = () => {
    if (tilt && cardRef.current) {
      cardRef.current.style.transform = '';
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`liquid-glass ${interactive ? 'liquid-glass-interactive' : ''} ${className}`}
      style={{ borderRadius: '1.5rem', ...style }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
