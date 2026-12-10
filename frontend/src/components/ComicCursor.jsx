import React, { useEffect, useRef, useState } from 'react';
import { isTouchViewport, prefersReducedMotion } from '../animations/gsapSetup';

export function ComicCursor() {
  const spiralRef = useRef(null);
  const dotRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion() || isTouchViewport()) {
      setEnabled(false);
      return undefined;
    }

    setEnabled(true);

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const smooth = { x: pos.x, y: pos.y };
    let angle = 0;
    let scale = 1;
    let targetScale = 1;
    let rafId = 0;

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      const target = e.target;
      const isInteractive = Boolean(
        target?.closest?.('a, button, input, select, textarea, [data-comic-interactive="true"]')
      );
      targetScale = isInteractive ? 1.45 : 1;
    };

    window.addEventListener('pointermove', onMove, { passive: true });

    const tick = () => {
      smooth.x += (pos.x - smooth.x) * 0.16;
      smooth.y += (pos.y - smooth.y) * 0.16;
      scale += (targetScale - scale) * 0.14;
      angle = (angle + 1.15) % 360;

      if (spiralRef.current) {
        spiralRef.current.style.transform = `translate3d(${smooth.x - 24}px, ${smooth.y - 24}px, 0) rotate(${angle}deg) scale(${scale})`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x - 4}px, ${pos.y - 4}px, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 80,
      }}
    >
      {/* Dimensional comic spiral trailing the pointer */}
      <div
        ref={spiralRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 48,
          height: 48,
          willChange: 'transform',
          opacity: 0.72,
        }}
      >
        <svg viewBox="0 0 64 64" width="48" height="48" fill="none">
          <path
            d="M32 32 C32 27, 38 27, 38 32 C38 39, 26 39, 26 31 C26 21, 44 20, 45 32 C46 46, 20 48, 19 31 C18 14, 51 12, 52 32"
            stroke="#E1765F"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M32 32 C30 24, 21 26, 22 34 C23 43, 40 44, 42 32"
            stroke="#5EA2A8"
            strokeWidth="1.4"
            strokeDasharray="3 4"
            strokeLinecap="round"
          />
          <circle cx="52" cy="32" r="2.2" fill="#F3C454" stroke="#151311" strokeWidth="1" />
        </svg>
      </div>

      {/* Crisp ink focal nib */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 8,
          height: 8,
          borderRadius: '9999px',
          backgroundColor: '#151311',
          border: '1.5px solid #FFFDF7',
          willChange: 'transform',
        }}
      />
    </div>
  );
}
