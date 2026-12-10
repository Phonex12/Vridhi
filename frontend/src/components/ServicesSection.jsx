import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap, prefersReducedMotion } from '../animations/gsapSetup';

/**
 * Interactive drag-the-rickshaw track for Custom Business Website:
 * Users drag the mini folk rickshaw from start to end, leaving behind an ink & marigold trace;
 * reaching the end pops up the "Enquire for This Service" button linking to /contact.
 */
function RickshawDragTrack() {
  const trackRef = useRef(null);
  const popRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  const rickshawWidth = 72;

  useEffect(() => {
    if (unlocked && popRef.current && !prefersReducedMotion()) {
      gsap.fromTo(
        popRef.current,
        { scale: 0.55, y: 12, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.45, ease: 'back.out(1.9)' }
      );
    }
  }, [unlocked]);

  const updateProgressFromClientX = (clientX) => {
    const trackEl = trackRef.current;
    if (!trackEl) return;
    const rect = trackEl.getBoundingClientRect();
    const usableWidth = Math.max(rect.width - rickshawWidth - 16, 40);
    const raw = (clientX - rect.left - rickshawWidth / 2 - 8) / usableWidth;
    const clamped = Math.max(0, Math.min(1, raw));
    if (clamped >= 0.88) {
      setProgress(1);
      setUnlocked(true);
      setDragging(false);
    } else {
      setProgress(clamped);
    }
  };

  const handlePointerDown = (e) => {
    if (unlocked) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateProgressFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!dragging || unlocked) return;
    updateProgressFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const handleReset = () => {
    setUnlocked(false);
    setProgress(0);
  };

  const wheelAngle = progress * 540;

  return (
    <div
      style={{
        width: '100%',
        background: 'linear-gradient(155deg, #FFFDF7 0%, #FDF0C4 100%)',
        border: '2px solid var(--ink)',
        borderRadius: '14px',
        padding: '0.85rem 1rem',
        boxShadow: '3.5px 3.5px 0 var(--ink)',
        display: 'grid',
        gap: '0.6rem',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
        <span
          className="font-label-comic"
          style={{
            fontSize: '0.72rem',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: unlocked ? '#536B42' : '#9E2D18',
          }}
        >
          {unlocked ? 'Destination Reached!' : 'Drag Rickshaw to the End to Enquire'}
        </span>
        {unlocked && (
          <button
            type="button"
            onClick={handleReset}
            className="font-label-comic"
            style={{
              background: 'transparent',
              border: 'none',
              padding: 0,
              fontSize: '0.72rem',
              fontWeight: 800,
              color: 'var(--umber)',
              textDecoration: 'underline',
              cursor: 'pointer',
            }}
          >
            Drag Again
          </button>
        )}
      </div>

      {/* Interactive Road Track */}
      <div
        ref={trackRef}
        style={{
          position: 'relative',
          height: '66px',
          borderRadius: '12px',
          border: '1.8px solid var(--ink)',
          background: 'rgba(255, 249, 235, 0.9)',
          overflow: 'hidden',
          touchAction: 'none',
          userSelect: 'none',
        }}
      >
        {/* Dashed baseline road */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '10px',
            right: '14px',
            bottom: '12px',
            height: '2px',
            background:
              'repeating-linear-gradient(90deg, rgba(91,44,22,0.28) 0 10px, transparent 10px 18px)',
          }}
        />

        {/* Traditional Indian Rangoli, Marigold & Kolam Vine Trace left behind the Rickshaw */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '10px',
            bottom: '5px',
            height: '24px',
            width: `calc(${progress} * (100% - ${rickshawWidth + 20}px))`,
            overflow: 'hidden',
            transition: dragging ? 'none' : 'width 0.2s ease-out',
            zIndex: 2,
          }}
        >
          <svg width="640" height="24" viewBox="0 0 640 24" fill="none" style={{ display: 'block' }}>
            <defs>
              <pattern id="indian-trail-motif" width="40" height="24" patternUnits="userSpaceOnUse">
                {/* Flowing terracotta-umber vine wave */}
                <path
                  d="M0 13 Q10 6 20 13 T40 13"
                  stroke="#9E2D18"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Kolam diamond motif */}
                <path d="M10 4 L13.5 8 L10 12 L6.5 8 Z" fill="#F5D35C" stroke="#1E0F07" strokeWidth="1" />
                <circle cx="10" cy="8" r="1.2" fill="#C94B2B" />
                {/* Miniature marigold & lotus blossom */}
                <circle cx="29" cy="13" r="5" fill="#F7D554" stroke="#1E0F07" strokeWidth="1" />
                <circle cx="29" cy="13" r="2.2" fill="#C94B2B" />
                {/* Tiny sage leaf accent */}
                <path d="M21 17 Q24 14 26 18 Q23 20 21 17 Z" fill="#536B42" />
                {/* White kolam dots */}
                <circle cx="3" cy="18" r="1.3" fill="#FFFDF7" stroke="#5B2C16" strokeWidth="0.7" />
                <circle cx="37" cy="6" r="1.3" fill="#FFFDF7" stroke="#5B2C16" strokeWidth="0.7" />
              </pattern>
            </defs>
            <rect width="640" height="24" fill="url(#indian-trail-motif)" />
          </svg>
        </div>

        {/* Destination Arch Marker on the Right */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: '10px',
            bottom: '10px',
            padding: '0.18rem 0.45rem',
            borderRadius: '8px 8px 3px 3px',
            border: '1.6px solid #1E0F07',
            background: unlocked ? '#9EC09C' : '#FDEBB6',
            fontSize: '0.62rem',
            fontWeight: 800,
          }}
          className="font-label-comic"
        >
          {unlocked ? 'Ready' : 'Goal'}
        </div>

        {/* Draggable Mini Folk Auto-Rickshaw */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Drag rickshaw to the end to unlock Enquire for This Service"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={(e) => {
            if (unlocked) return;
            if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              const next = e.key === 'ArrowRight' ? Math.min(1, progress + 0.25) : 1;
              if (next >= 0.88) {
                setProgress(1);
                setUnlocked(true);
              } else {
                setProgress(next);
              }
            }
          }}
          style={{
            position: 'absolute',
            bottom: '6px',
            left: `calc(8px + ${progress} * (100% - ${rickshawWidth + 24}px))`,
            width: `${rickshawWidth}px`,
            height: '54px',
            cursor: unlocked ? 'default' : dragging ? 'grabbing' : 'grab',
            transition: dragging ? 'none' : 'left 0.2s ease-out',
            zIndex: 3,
          }}
        >
          <svg viewBox="0 0 120 88" width="72" height="53" fill="none">
            <path
              d="M22 48 L26 18 Q58 8 90 20 L98 46 L86 46 L82 28 L60 25 L56 48 Z"
              fill="#F5D35C"
              stroke="#1E0F07"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <rect x="28" y="26" width="24" height="22" rx="3" fill="#C94B2B" stroke="#1E0F07" strokeWidth="2.2" />
            <path d="M18 48 L98 46 L106 64 L94 70 L20 70 Z" fill="#C94B2B" stroke="#1E0F07" strokeWidth="2.8" strokeLinejoin="round" />
            <circle cx="105" cy="56" r="4" fill="#F7D554" stroke="#1E0F07" strokeWidth="1.8" />
            <g transform={`translate(34, 72) rotate(${wheelAngle})`}>
              <circle cx="0" cy="0" r="11" fill="#2B160B" stroke="#1E0F07" strokeWidth="2" />
              <circle cx="0" cy="0" r="6" fill="#F5D35C" />
              <line x1="-6" y1="0" x2="6" y2="0" stroke="#1E0F07" strokeWidth="1.6" />
              <line x1="0" y1="-6" x2="0" y2="6" stroke="#1E0F07" strokeWidth="1.6" />
            </g>
            <g transform={`translate(88, 72) rotate(${wheelAngle})`}>
              <circle cx="0" cy="0" r="10" fill="#2B160B" stroke="#1E0F07" strokeWidth="2" />
              <circle cx="0" cy="0" r="5.5" fill="#F5D35C" />
              <line x1="-5.5" y1="0" x2="5.5" y2="0" stroke="#1E0F07" strokeWidth="1.6" />
              <line x1="0" y1="-5.5" x2="0" y2="5.5" stroke="#1E0F07" strokeWidth="1.6" />
            </g>
          </svg>
        </div>
      </div>

      {/* Pop-Up Enquire Button when Rickshaw Reaches the End */}
      {unlocked && (
        <div ref={popRef} style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Link
            to="/contact"
            data-comic-interactive="true"
            className="comic-btn-primary"
            style={{ padding: '0.6rem 1.25rem', fontSize: '0.84rem' }}
          >
            Enquire for This Service
          </Link>
        </div>
      )}
    </div>
  );
}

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
        return <RickshawDragTrack />;

      case 'menu':
      default:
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
                Organized &amp; Mobile-Ready
              </span>
              <p style={{ fontSize: '0.82rem', color: 'var(--charcoal)', lineHeight: 1.45 }}>
                Clear categories, item descriptions, and instant mobile browsing for every visitor.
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
