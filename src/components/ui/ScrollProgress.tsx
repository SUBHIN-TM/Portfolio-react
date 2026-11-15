import { motion, useScroll } from 'framer-motion';

/**
 * Thin gradient progress bar fixed to the top of the viewport.
 * Driven by a motion value, so scrolling never triggers a React re-render.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[9998] h-[3px] bg-transparent"
    >
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-accent via-accent-soft to-cyber"
        style={{
          scaleX: scrollYProgress,
          boxShadow: '0 0 12px rgba(124,92,255,0.8)',
        }}
      />
    </div>
  );
}
