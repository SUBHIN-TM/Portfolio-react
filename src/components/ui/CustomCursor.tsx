import { useEffect, useRef, useState } from 'react';
import { useHasPointer } from '../../hooks/useHooks';

/**
 * A premium two-layer custom cursor: a small solid dot that tracks instantly
 * and a larger ring that lags with easing. Grows over interactive elements.
 */
export default function CustomCursor() {
  const hasPointer = useHasPointer();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    if (!hasPointer) return;
    document.body.classList.add('has-custom-cursor');

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: pos.x, y: pos.y };
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      setHidden(false);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
      }
      const target = e.target as HTMLElement;
      setHovering(
        !!target.closest(
          'a, button, [role="button"], input, textarea, .cursor-grow'
        )
      );
    };

    const onLeave = () => setHidden(true);

    const loop = () => {
      ring.x += (pos.x - ring.x) * 0.18;
      ring.y += (pos.y - ring.y) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.x}px, ${ring.y}px)`;
      }
      raf = requestAnimationFrame(loop);
    };
    loop();

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.body.classList.remove('has-custom-cursor');
    };
  }, [hasPointer]);

  if (!hasPointer) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[9999]"
      style={{ opacity: hidden ? 0 : 1, transition: 'opacity 0.3s' }}
    >
      <div
        ref={ringRef}
        className="absolute left-0 top-0 -ml-5 -mt-5 h-10 w-10 rounded-full border border-accent-soft/70 transition-[width,height,opacity,background] duration-300"
        style={{
          width: hovering ? 56 : 40,
          height: hovering ? 56 : 40,
          marginLeft: hovering ? -28 : -20,
          marginTop: hovering ? -28 : -20,
          background: hovering ? 'rgba(124,92,255,0.12)' : 'transparent',
          boxShadow: '0 0 24px rgba(124,92,255,0.35)',
        }}
      />
      <div
        ref={dotRef}
        className="absolute left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-cyber"
        style={{ boxShadow: '0 0 12px rgba(34,211,238,0.9)' }}
      />
    </div>
  );
}
