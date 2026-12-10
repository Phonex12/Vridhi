import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../animations/gsapSetup';

/**
 * Hand-drawn traditional Indian lotus & scalloped-arch ornamental divider
 * that reveals via GSAP ScrollTrigger stroke-draw animation.
 */
export function IndianOrnamentDivider({ accent = '#E1765F' }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      const paths = ref.current.querySelectorAll('.ornament-draw');
      paths.forEach((p) => {
        const len = p.getTotalLength ? p.getTotalLength() : 220;
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      gsap.to(paths, {
        strokeDashoffset: 0,
        duration: 1.25,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 90%',
          once: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{
        display: 'flex',
        justifyContent: 'center',
        padding: '0.35rem 1rem',
        opacity: 0.72,
      }}
    >
      <svg viewBox="0 0 420 44" width="320" height="34" fill="none">
        <path
          className="ornament-draw"
          d="M10 22 L152 22 M268 22 L410 22"
          stroke="#4B3626"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="164" cy="22" r="3" fill="#F3C454" stroke="#151311" strokeWidth="1.2" />
        <circle cx="256" cy="22" r="3" fill="#F3C454" stroke="#151311" strokeWidth="1.2" />
        {/* Central Stylized Lotus & Paisley Flourish */}
        <path
          className="ornament-draw"
          d="M210 6 C218 16, 218 28, 210 36 C202 28, 202 16, 210 6 Z"
          fill={accent}
          fillOpacity="0.35"
          stroke="#151311"
          strokeWidth="1.6"
        />
        <path
          className="ornament-draw"
          d="M192 26 C198 14, 206 16, 210 26 C214 16, 222 14, 228 26"
          stroke="#5EA2A8"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          className="ornament-draw"
          d="M178 22 Q186 12 195 22 Q186 32 178 22 Z M225 22 Q234 12 242 22 Q234 32 225 22 Z"
          fill="#F3C454"
          fillOpacity="0.45"
          stroke="#151311"
          strokeWidth="1.4"
        />
      </svg>
    </div>
  );
}
