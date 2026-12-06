import { useEffect, useState } from 'react';

export function CursorGlow() {
  const [pos, setPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: -400,
    y: -400,
    visible: false,
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isCoarsePointer) return;

    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      const nextX = e.clientX;
      const nextY = e.clientY;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setPos({ x: nextX, y: nextY, visible: true });
      });
    };

    const handleLeave = () => {
      setPos((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!pos.visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      style={{
        background: `radial-gradient(280px circle at ${pos.x}px ${pos.y}px, rgba(29, 111, 232, 0.13), rgba(56, 189, 248, 0.06) 45%, transparent 72%)`,
      }}
    />
  );
}
