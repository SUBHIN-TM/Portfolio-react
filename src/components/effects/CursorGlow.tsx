import { useEffect, useRef } from 'react';
import { useHasPointer } from '../../hooks/useHooks';

/** A large, soft radial glow that follows the cursor across the whole page. */
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const hasPointer = useHasPointer();

  useEffect(() => {
    if (!hasPointer) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const cur = { ...pos };

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
    };
    const loop = () => {
      cur.x += (pos.x - cur.x) * 0.08;
      cur.y += (pos.y - cur.y) * 0.08;
      el.style.transform = `translate(${cur.x}px, ${cur.y}px)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    window.addEventListener('mousemove', onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
    };
  }, [hasPointer]);

  if (!hasPointer) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 -z-[5] h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{
        marginLeft: -300,
        marginTop: -300,
        background:
          'radial-gradient(circle, rgba(124,92,255,0.10), rgba(34,211,238,0.05) 40%, transparent 70%)',
      }}
    />
  );
}
