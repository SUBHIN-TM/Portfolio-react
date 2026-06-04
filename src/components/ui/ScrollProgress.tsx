import { useScrollProgress } from '../../hooks/useHooks';

/** Thin gradient progress bar fixed to the top of the viewport. */
export default function ScrollProgress() {
  const progress = useScrollProgress();
  return (
    <div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[9998] h-[3px] bg-transparent"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-accent via-accent-soft to-cyber"
        style={{
          transform: `scaleX(${progress})`,
          boxShadow: '0 0 12px rgba(124,92,255,0.8)',
        }}
      />
    </div>
  );
}
