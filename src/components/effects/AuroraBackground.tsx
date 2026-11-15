/**
 * Fixed, full-page ambient background: soft aurora glows + faint grid.
 *
 * The glows are radial gradients rather than `filter: blur()` blobs. A large
 * blur filter on a fixed layer gets re-rasterised while scrolling and was the
 * main cause of scroll jank; gradients look the same and are nearly free.
 */
export default function AuroraBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-950"
      style={{ contain: 'strict' }}
    >
      {/* Faint grid */}
      <div className="absolute inset-0 bg-grid-faint [background-size:64px_64px] opacity-[0.5] mask-fade-y" />

      {/* Aurora glows */}
      <div
        className="absolute -left-60 top-[-20%] h-[56rem] w-[56rem] animate-float-slow will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgb(var(--accent) / 0.22), transparent 62%)',
        }}
      />
      <div
        className="absolute right-[-20%] top-[10%] h-[52rem] w-[52rem] animate-float will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgb(var(--cyber) / 0.16), transparent 62%)',
        }}
      />
      <div
        className="absolute bottom-[-30%] left-[20%] h-[54rem] w-[54rem]"
        style={{
          background:
            'radial-gradient(circle, rgb(var(--accent-soft) / 0.12), transparent 62%)',
        }}
      />

      {/* Top / bottom vignette */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink-950 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent" />
    </div>
  );
}
