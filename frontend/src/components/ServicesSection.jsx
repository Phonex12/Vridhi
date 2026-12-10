import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap, prefersReducedMotion } from '../animations/gsapSetup';

const PALETTE_THEMES = {
  sage: { bg: 'rgba(255, 249, 235, 0.78)', dot: '#C94B2B' },
  coral: { bg: 'rgba(253, 232, 216, 0.78)', dot: '#9E2D18' },
  marigold: { bg: 'rgba(253, 240, 196, 0.78)', dot: '#D99B38' },
  gulab: { bg: 'rgba(252, 228, 212, 0.8)', dot: '#C94B2B' },
  turquoise: { bg: 'rgba(249, 243, 223, 0.78)', dot: '#4E8C88' },
  mint: { bg: 'rgba(255, 245, 214, 0.78)', dot: '#536B42' },
};

const SHORT_SUMMARIES = {
  'business-website': 'Custom homepage, story, gallery & mobile layout.',
  'digital-catalog': 'Organized categories for easy mobile browsing.',
  'online-bookings': 'Simple date, time slot & customer booking form.',
  'qr-code-access': 'Scannable counter & table QR for instant access.',
  'google-and-maps': 'Google Search, Maps, hours & contact links.',
  'website-management': 'Quick owner updates for offers, photos & hours.',
};

/**
 * Generates an authentic 21x21 QR matrix (finder corners + pseudo-random data modules).
 */
function RealisticQrMatrix({ size = 62, seed = 83 }) {
  const cells = 21;
  const isFinder = (r, c) =>
    (r < 7 && c < 7) || (r < 7 && c >= cells - 7) || (r >= cells - 7 && c < 7);

  const finderOn = (r, c, topR, topC) => {
    const lr = r - topR;
    const lc = c - topC;
    if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
    if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
    return false;
  };

  const modules = [];
  for (let r = 0; r < cells; r += 1) {
    for (let c = 0; c < cells; c += 1) {
      let dark = false;
      if (r < 7 && c < 7) {
        dark = finderOn(r, c, 0, 0);
      } else if (r < 7 && c >= cells - 7) {
        dark = finderOn(r, c, 0, cells - 7);
      } else if (r >= cells - 7 && c < 7) {
        dark = finderOn(r, c, cells - 7, 0);
      } else if (
        (r === 7 && c < 8) ||
        (c === 7 && r < 8) ||
        (r === 7 && c >= cells - 8) ||
        (c === cells - 8 && r < 8) ||
        (r === cells - 8 && c < 8) ||
        (c === 7 && r >= cells - 8)
      ) {
        dark = false;
      } else if (r === 6 || c === 6) {
        dark = (r + c) % 2 === 0;
      } else {
        const hash = Math.sin((r + 1) * 19.3 + (c + 1) * 37.7 + seed) * 10000;
        dark = hash - Math.floor(hash) > 0.48;
      }

      if (dark) {
        const isAccent = !isFinder(r, c) && (r + c) % 7 === 0;
        modules.push(
          <rect
            key={`${r}-${c}`}
            x={c + 1}
            y={r + 1}
            width="0.92"
            height="0.92"
            rx="0.18"
            fill={isAccent ? '#C45740' : '#151311'}
          />
        );
      }
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${cells + 2} ${cells + 2}`}
      aria-label="Business QR code preview"
      style={{
        display: 'block',
        flexShrink: 0,
        background: '#FFFDF7',
        borderRadius: '8px',
        border: '1.8px solid #151311',
        boxShadow: '2px 2px 0 #F3C454',
      }}
    >
      {modules}
    </svg>
  );
}

export function ServicesSection({ businessInfo }) {
  const services = businessInfo?.services || [];
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.service-comic-card', {
        y: 16,
        opacity: 0,
        duration: 0.48,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-grid-wrap',
          start: 'top 86%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="section-band" style={{ position: 'relative' }}>
      <div className="section-container">
        <div style={{ textAlign: 'center', maxWidth: '520px', margin: '0 auto 1.4rem' }}>
          <span className="comic-stamp" style={{ background: 'var(--mint)' }}>
            Services
          </span>
          <h2
            className="font-display-comic"
            style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)', marginTop: '0.55rem', lineHeight: 1.2 }}
          >
            Everything Your Business Needs Online.
          </h2>
        </div>

        {/* ULTRA-LIGHT 3x2 SERVICE GRID (Minimal copy, zero duplicate detail box) */}
        <div className="services-grid-wrap services-grid">
          {services.map((service) => {
            const theme = PALETTE_THEMES[service.paletteKey] || PALETTE_THEMES.sage;
            const isQr = service.interactiveType === 'qr';
            const shortLine = SHORT_SUMMARIES[service.id] || `${service.features[0]} · ${service.features[1]}`;

            return (
              <Link
                key={service.id}
                to="/contact"
                data-comic-interactive="true"
                className="service-comic-card comic-card"
                style={{
                  padding: '0.95rem 1.05rem',
                  background: theme.bg,
                  backdropFilter: 'blur(3px)',
                  WebkitBackdropFilter: 'blur(3px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <svg width="11" height="11" viewBox="0 0 14 14" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
                      <path d="M7 1 L13 7 L7 13 L1 7 Z" fill={theme.dot} stroke="#151311" strokeWidth="1.4" />
                    </svg>
                    <h3 className="font-label-comic" style={{ fontSize: '0.94rem', fontWeight: 800 }}>
                      {service.title}
                    </h3>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', lineHeight: 1.42 }}>
                    {shortLine}
                  </p>
                </div>

                {isQr && <RealisticQrMatrix size={58} seed={83} />}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
