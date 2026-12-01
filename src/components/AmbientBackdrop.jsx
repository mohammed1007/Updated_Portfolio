import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Scroll-reactive ambient mesh lighting behind all Liquid Glass surfaces.
 * As the user scrolls, the orbs glide subtly to shift light refraction through the glass.
 */
export default function AmbientBackdrop() {
  const { scrollYProgress } = useScroll();
  const orbOneY = useTransform(scrollYProgress, [0, 1], ['0%', '42%']);
  const orbTwoY = useTransform(scrollYProgress, [0, 1], ['0%', '-35%']);
  const orbThreeX = useTransform(scrollYProgress, [0, 1], ['-10%', '20%']);

  return (
    <>
      <div className="ambient-canvas" aria-hidden="true">
        <motion.div
          className="ambient-orb"
          style={{
            top: '-10%',
            left: '-6%',
            width: '44vw',
            height: '44vw',
            minWidth: '320px',
            minHeight: '320px',
            background: 'radial-gradient(circle, rgba(56, 189, 248, 0.34), transparent 70%)',
            y: orbOneY,
          }}
        />
        <motion.div
          className="ambient-orb"
          style={{
            top: '28%',
            right: '-10%',
            width: '42vw',
            height: '42vw',
            minWidth: '300px',
            minHeight: '300px',
            background: 'radial-gradient(circle, rgba(129, 140, 248, 0.32), transparent 70%)',
            y: orbTwoY,
          }}
        />
        <motion.div
          className="ambient-orb"
          style={{
            bottom: '-14%',
            left: '26%',
            width: '48vw',
            height: '38vw',
            minWidth: '320px',
            minHeight: '280px',
            background: 'radial-gradient(circle, rgba(52, 211, 153, 0.22), transparent 72%)',
            x: orbThreeX,
          }}
        />
      </div>
      <div className="ambient-grid" aria-hidden="true" />
    </>
  );
}
