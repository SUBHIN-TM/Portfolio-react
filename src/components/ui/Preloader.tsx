import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { profile } from '../../data/profile';

/** Premium loading sequence shown once on first paint. */
export default function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let current = 0;
    const tick = () => {
      const step = Math.random() * 18 + 6;
      current = Math.min(100, current + step);
      setCount(Math.floor(current));
      if (current < 100) {
        setTimeout(tick, 130);
      } else {
        setTimeout(() => setDone(true), 450);
      }
    };
    const t = setTimeout(tick, 250);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-ink-950"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          <motion.div
            className="absolute inset-0"
            exit={{ scaleY: 0, originY: 0 }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            style={{
              background:
                'radial-gradient(circle at 50% 60%, rgba(124,92,255,0.18), transparent 60%)',
            }}
          />

          <div className="relative flex flex-col items-center gap-6">
            {/* Monogram */}
            <motion.div
              className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <span className="bg-gradient-to-br from-accent-soft to-cyber bg-clip-text font-mono text-3xl font-bold text-transparent">
                S
              </span>
              <span className="absolute inset-0 rounded-2xl border border-accent/40 animate-pulse-ring" />
            </motion.div>

            <div className="text-center">
              <p className="font-mono text-xs uppercase tracking-[0.4em] text-white/40">
                {profile.name}
              </p>
            </div>

            {/* Progress */}
            <div className="mt-2 w-56">
              <div className="h-px w-full overflow-hidden bg-white/10">
                <motion.div
                  className="h-full bg-gradient-to-r from-accent to-cyber"
                  style={{ width: `${count}%` }}
                />
              </div>
              <div className="mt-3 flex justify-between font-mono text-[11px] text-white/40">
                <span>Loading experience</span>
                <span>{count}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
