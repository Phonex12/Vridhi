import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap, prefersReducedMotion } from '../animations/gsapSetup';

const PALETTE_THEMES = {
  sage: { bg: '#FFF7DF', dot: '#C94B2B', shadow: 'var(--shadow-comic-sage)' },
  coral: { bg: '#FDE8D8', dot: '#9E2D18', shadow: 'var(--shadow-comic-coral)' },
  marigold: { bg: '#FDF0C4', dot: '#D99B38', shadow: 'var(--shadow-comic-marigold)' },
  gulab: { bg: '#FCE4D4', dot: '#C94B2B', shadow: 'var(--shadow-comic)' },
  turquoise: { bg: '#F9F3DF', dot: '#4E8C88', shadow: 'var(--shadow-comic-turquoise)' },
  mint: { bg: '#FFF5D6', dot: '#536B42', shadow: 'var(--shadow-comic-sage)' },
};

/**
 * Generates an authentic 21x21 QR matrix (finder corners + pseudo-random data modules)
 * so the QR Code Access showcase renders a crisp, eye-catching QR graphic with zero icons.
 */
function RealisticQrMatrix({ size = 108, seed = 83 }) {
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
        background: '#FFFDF7',
        borderRadius: '10px',
        border: '2px solid #151311',
        boxShadow: '3px 3px 0 #F3C454',
      }}
    >
      {modules}
    </svg>
  );
}

export function ServicesSection({ businessInfo }) {
  const services = businessInfo?.services || [];
  const [activeId, setActiveId] = useState(services[0]?.id || 'business-website');
  const [demoSlot, setDemoSlot] = useState('11:00 AM');
  const [demoBooked, setDemoBooked] = useState(false);
  const [offerLive, setOfferLive] = useState(true);

  const sectionRef = useRef(null);
  const stageRef = useRef(null);

  const activeService = services.find((s) => s.id === activeId) || services[0];
  const activeTheme = PALETTE_THEMES[activeService?.paletteKey] || PALETTE_THEMES.sage;

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.service-comic-card', {
        y: 18,
        opacity: 0,
        duration: 0.5,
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

  const handleSelectService = (svc) => {
    setActiveId(svc.id);
    setDemoBooked(false);
    if (!prefersReducedMotion() && stageRef.current) {
      gsap.fromTo(
        stageRef.current,
        { scale: 0.985, opacity: 0.8 },
        { scale: 1, opacity: 1, duration: 0.34, ease: 'power2.out' }
      );
    }
  };

  const renderInteractiveRightPanel = (svc) => {
    if (!svc) return null;
    switch (svc.interactiveType) {
      case 'reservation':
        return (
          <div
            style={{
              width: '100%',
              background: 'var(--paper)',
              border: '1.8px solid var(--ink)',
              borderRadius: '12px',
              padding: '0.85rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '0.55rem',
            }}
          >
            {['11:00 AM', '2:30 PM', '5:00 PM'].map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => {
                  setDemoSlot(slot);
                  setDemoBooked(false);
                }}
                style={{
                  padding: '0.32rem 0.68rem',
                  borderRadius: '8px',
                  border: '1.8px solid var(--ink)',
                  background: demoSlot === slot ? 'var(--marigold)' : 'var(--cream)',
                  fontWeight: 800,
                  fontSize: '0.76rem',
                  cursor: 'pointer',
                }}
              >
                {slot}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setDemoBooked(true)}
              className="comic-btn-primary"
              style={{ padding: '0.42rem 0.9rem', fontSize: '0.78rem' }}
            >
              {demoBooked ? `Confirmed (${demoSlot})` : 'Book Slot'}
            </button>
          </div>
        );

      case 'qr':
        return (
          <div
            className="halftone-dots"
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              background: 'linear-gradient(135deg, #FFFDF7 0%, #FDF0C4 100%)',
              border: '2px solid var(--ink)',
              borderRadius: '14px',
              padding: '0.85rem',
              boxShadow: '4px 4px 0 var(--ink)',
            }}
          >
            <RealisticQrMatrix size={108} seed={83} />
            <div style={{ display: 'grid', gap: '0.28rem' }}>
              <span
                className="font-label-comic"
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                  color: '#C45740',
                }}
              >
                Counter & Table Standee
              </span>
              <p className="font-display-comic" style={{ fontSize: '1.25rem', lineHeight: 1.1, color: '#151311' }}>
                Scan for Website & Catalog
              </p>
              <p style={{ fontSize: '0.78rem', color: '#4B3626', lineHeight: 1.4 }}>
                Works at checkout counters, reception desks & tables—zero reprints when details change.
              </p>
            </div>
          </div>
        );

      case 'info':
        return (
          <div
            style={{
              width: '100%',
              background: 'var(--paper)',
              border: '1.8px solid var(--ink)',
              borderRadius: '12px',
              padding: '0.85rem 1rem',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.8rem',
              fontSize: '0.82rem',
              fontWeight: 700,
            }}
          >
            <span>Google Search & Maps Listing</span>
            <span>·</span>
            <span>Hours, Directions & Contact Links</span>
          </div>
        );

      case 'dashboard':
        return (
          <div
            style={{
              width: '100%',
              background: 'var(--paper)',
              border: '1.8px solid var(--ink)',
              borderRadius: '12px',
              padding: '0.8rem 1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span className="font-label-comic" style={{ fontWeight: 800, fontSize: '0.82rem' }}>
              Featured Offer / Service
            </span>
            <button
              type="button"
              onClick={() => setOfferLive((v) => !v)}
              style={{
                padding: '0.25rem 0.7rem',
                borderRadius: '9999px',
                border: '1.8px solid var(--ink)',
                background: offerLive ? 'var(--mint)' : 'var(--coral-soft)',
                fontWeight: 800,
                fontSize: '0.74rem',
                cursor: 'pointer',
              }}
            >
              {offerLive ? 'Live on Site' : 'Paused'}
            </button>
          </div>
        );

      case 'website':
      case 'menu':
      default: {
        const isMenu = svc.interactiveType === 'menu';
        return (
          <div
            style={{
              width: '100%',
              background: 'var(--paper)',
              border: '1.8px solid var(--ink)',
              borderRadius: '14px',
              padding: '0.95rem 1.1rem',
              boxShadow: '3px 3px 0 var(--ink)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.85rem',
            }}
          >
            <div style={{ flex: '1 1 200px', display: 'grid', gap: '0.2rem' }}>
              <span
                className="font-label-comic"
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                  color: '#C45740',
                }}
              >
                {isMenu ? 'Organized & Mobile-Ready' : 'Tailored to Your Brand'}
              </span>
              <p style={{ fontSize: '0.82rem', color: 'var(--charcoal)', lineHeight: 1.45 }}>
                {isMenu
                  ? 'Clear categories, item descriptions, and instant mobile browsing for every visitor.'
                  : 'Designed around your business story, photos, and offerings—built cleanly for every screen.'}
              </p>
            </div>
            <Link
              to="/contact"
              data-comic-interactive="true"
              className="comic-btn-primary"
              style={{ padding: '0.62rem 1.2rem', fontSize: '0.84rem', flexShrink: 0 }}
            >
              Enquire for This Service
            </Link>
          </div>
        );
      }
    }
  };

  return (
    <section id="services" ref={sectionRef} className="section-band" style={{ position: 'relative' }}>
      <div className="section-container">
        <div style={{ textAlign: 'center', maxWidth: '540px', margin: '0 auto 1.25rem' }}>
          <span className="comic-stamp" style={{ background: 'var(--mint)' }}>
            Services
          </span>
          <h2
            className="font-display-comic"
            style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)', marginTop: '0.55rem', lineHeight: 1.24 }}
          >
            Everything Your Business Needs Online.
          </h2>
        </div>

        <div className="services-grid-wrap services-grid" style={{ marginBottom: '2.25rem' }}>
          {services.map((service) => {
            const theme = PALETTE_THEMES[service.paletteKey] || PALETTE_THEMES.sage;
            const isSelected = service.id === activeId;

            return (
              <article
                key={service.id}
                onClick={() => handleSelectService(service)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectService(service);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-pressed={isSelected}
                data-comic-interactive="true"
                className="service-comic-card comic-card"
                style={{
                  padding: '0.85rem 1rem',
                  background: isSelected ? theme.bg : 'var(--paper)',
                  boxShadow: isSelected ? theme.shadow : 'var(--shadow-comic)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.3rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
                    <path d="M7 1 L13 7 L7 13 L1 7 Z" fill={theme.dot} stroke="#151311" strokeWidth="1.4" />
                  </svg>
                  <h3 className="font-label-comic" style={{ fontSize: '0.92rem', fontWeight: 800 }}>
                    {service.title}
                  </h3>
                </div>
                <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', lineHeight: 1.38 }}>
                  {service.features[0]} · {service.features[1]}
                </p>
              </article>
            );
          })}
        </div>

        {activeService && (
          <div
            ref={stageRef}
            className="comic-panel"
            style={{
              padding: '1.35rem',
              background: activeTheme.bg,
              boxShadow: activeTheme.shadow,
              transition: 'background-color 0.35s ease, box-shadow 0.35s ease',
            }}
          >
            <div className="grid-2" style={{ gap: '1.85rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <h3 className="font-display-comic" style={{ fontSize: 'clamp(1.45rem, 2.4vw, 1.9rem)', lineHeight: 1.15 }}>
                  {activeService.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--charcoal)', lineHeight: 1.55 }}>
                  {activeService.summary}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', paddingTop: '0.15rem' }}>
                  {activeService.features.map((feat) => (
                    <span
                      key={feat}
                      className="font-label-comic"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        background: 'rgba(255, 253, 247, 0.85)',
                        padding: '0.25rem 0.62rem',
                        borderRadius: '9999px',
                        border: '1.5px solid var(--ink)',
                      }}
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                {renderInteractiveRightPanel(activeService)}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
