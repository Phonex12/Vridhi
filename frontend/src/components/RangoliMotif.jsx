import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../animations/gsapSetup';

export function RangoliMotif({
  variant = 'lotus',
  size = 240,
  primaryColor = '#E1765F',
  secondaryColor = '#5EA2A8',
  accentColor = '#F3C454',
  inkColor = '#151311',
  rotateSpeed = 48,
  drawOnScroll = true,
  className = '',
  style = {},
}) {
  const svgRef = useRef(null);

  useEffect(() => {
    const el = svgRef.current;
    if (!el || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      if (rotateSpeed > 0) {
        gsap.to(el, {
          rotation: 360,
          duration: rotateSpeed,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        });
      }

      if (drawOnScroll) {
        const paths = el.querySelectorAll('.rangoli-draw');
        paths.forEach((p) => {
          const len = p.getTotalLength ? p.getTotalLength() : 260;
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });

        gsap.to(paths, {
          strokeDashoffset: 0,
          duration: 1.5,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      }
    }, svgRef);

    return () => ctx.revert();
  }, [rotateSpeed, drawOnScroll]);

  const petals = variant === 'starburst' ? 12 : 8;
  const angles = Array.from({ length: petals }, (_, idx) => (360 / petals) * idx);

  return (
    <svg
      ref={svgRef}
      width={size}
      height={size}
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ overflow: 'visible', ...style }}
    >
      {/* Watercolor soft halo */}
      <circle cx="120" cy="120" r="106" fill={accentColor} fillOpacity="0.16" />
      <circle cx="120" cy="120" r="78" fill={secondaryColor} fillOpacity="0.14" />

      {/* Outer kolam dotted ring */}
      <circle
        cx="120"
        cy="120"
        r="108"
        stroke={inkColor}
        strokeWidth="2"
        strokeDasharray="3 8"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Hand-drawn scalloped outer ring */}
      <circle
        className="rangoli-draw"
        cx="120"
        cy="120"
        r="96"
        stroke={primaryColor}
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Petal Rings */}
      {angles.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 120 120)`}>
          <path
            className="rangoli-draw"
            d="M120 26 C133 46, 134 72, 120 88 C106 72, 107 46, 120 26 Z"
            fill={primaryColor}
            fillOpacity="0.22"
            stroke={inkColor}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            className="rangoli-draw"
            d="M120 44 C128 58, 128 74, 120 86 C112 74, 112 58, 120 44 Z"
            fill={accentColor}
            fillOpacity="0.45"
            stroke={inkColor}
            strokeWidth="1.5"
          />
          <circle cx="120" cy="17" r="3.5" fill={secondaryColor} stroke={inkColor} strokeWidth="1.5" />
          <path
            d="M104 34 L120 22 L136 34"
            stroke={secondaryColor}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>
      ))}

      {/* Inner mandala geometry */}
      <circle
        className="rangoli-draw"
        cx="120"
        cy="120"
        r="52"
        fill="#FFFDF7"
        fillOpacity="0.72"
        stroke={inkColor}
        strokeWidth="2.2"
      />
      {angles.map((angle) => (
        <g key={`inner-${angle}`} transform={`rotate(${angle + 22.5} 120 120)`}>
          <path
            d="M120 74 L128 96 L120 108 L112 96 Z"
            fill={secondaryColor}
            fillOpacity="0.45"
            stroke={inkColor}
            strokeWidth="1.4"
          />
        </g>
      ))}
      <circle cx="120" cy="120" r="22" fill={accentColor} stroke={inkColor} strokeWidth="2.2" />
      <circle cx="120" cy="120" r="9" fill={primaryColor} stroke={inkColor} strokeWidth="1.8" />
    </svg>
  );
}
