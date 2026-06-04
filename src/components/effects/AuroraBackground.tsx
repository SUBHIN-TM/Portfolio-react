/** Fixed, full-page ambient background: animated aurora blobs + grid + noise. */
export default function AuroraBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base */}
      <div className="absolute inset-0 bg-ink-950" />

      {/* Faint grid */}
      <div className="absolute inset-0 bg-grid-faint [background-size:64px_64px] opacity-[0.5] mask-fade-y" />

      {/* Aurora blobs */}
      <div className="absolute -left-40 top-[-10%] h-[36rem] w-[36rem] rounded-full bg-accent/25 blur-[140px] animate-float-slow" />
      <div className="absolute right-[-10%] top-[20%] h-[32rem] w-[32rem] rounded-full bg-cyber/20 blur-[150px] animate-float" />
      <div className="absolute bottom-[-15%] left-[30%] h-[34rem] w-[34rem] rounded-full bg-fuchsia-500/15 blur-[150px] animate-float-slow" />

      {/* Top vignette */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink-950 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent" />
    </div>
  );
}
