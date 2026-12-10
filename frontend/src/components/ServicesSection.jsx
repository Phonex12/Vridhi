import React, { useCallback, useEffect, useRef, useState } from 'react';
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
 * Generates an authentic 21x21 QR matrix (finder corners + pseudo-random data modules).
 */
function RealisticQrMatrix({ size = 76, seed = 83 }) {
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
        borderRadius: '10px',
        border: '1.8px solid #151311',
        boxShadow: '2.5px 2.5px 0 #F3C454',
      }}
    >
      {modules}
    </svg>
  );
}

export function ServicesSection({ businessInfo }) {
  const services = businessInfo?.services || [];
  const total = services.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [demoSlot, setDemoSlot] = useState('11:00 AM');
  const [demoBooked, setDemoBooked] = useState(false);
  const [offerLive, setOfferLive] = useState(true);

  const cardRefs = useRef([]);
  const touchStartX = useRef(null);
  const prevActiveRef = useRef(0);

  const goTo = useCallback(
    (nextIdx) => {
      if (!total) return;
      const normalized = ((nextIdx % total) + total) % total;
      setDemoBooked(false);
      setActiveIndex(normalized);
    },
    [total]
  );

  const handleNext = useCallback(() => {
    goTo(activeIndex + 1);
  }, [activeIndex, goTo]);

  const handlePrev = useCallback(() => {
    goTo(activeIndex - 1);
  }, [activeIndex, goTo]);

  // Animate stacked Card Swap positions with GSAP whenever activeIndex changes
  useEffect(() => {
    if (!total) return;
    const reduced = prefersReducedMotion();
    const prevIdx = prevActiveRef.current;
    prevActiveRef.current = activeIndex;

    services.forEach((_, idx) => {
      const el = cardRefs.current[idx];
      if (!el) return;

      // Offset in circular deck order: 0 = front card, 1..n-1 = stacked behind
      const offset = ((idx - activeIndex) % total + total) % total;
      const isVisibleInStack = offset <= 3;

      const targetX = offset * 14;
      const targetY = offset * 10;
      const targetScale = 1 - offset * 0.045;
      const targetRot = offset === 0 ? 0 : offset % 2 === 1 ? 2.2 : -1.8;
      const targetOpacity = isVisibleInStack ? 1 - offset * 0.14 : 0;
      const targetZ = total - offset;

      el.style.zIndex = String(targetZ);
      el.style.pointerEvents = offset === 0 ? 'auto' : 'none';

      if (reduced) {
        gsap.set(el, {
          x: targetX,
          y: targetY,
          scale: targetScale,
          rotation: targetRot,
          opacity: targetOpacity,
        });
        return;
      }

      // Outgoing front card sweeps leftward slightly before tucking behind stack
      if (idx === prevIdx && prevIdx !== activeIndex) {
        const tl = gsap.timeline();
        tl.to(el, {
          x: -56,
          y: -14,
          rotation: -6,
          opacity: 0.25,
          duration: 0.18,
          ease: 'power2.in',
        }).to(el, {
          x: targetX,
          y: targetY,
          scale: targetScale,
          rotation: targetRot,
          opacity: targetOpacity,
          duration: 0.36,
          ease: 'power3.out',
        });
      } else {
        gsap.to(el, {
          x: targetX,
          y: targetY,
          scale: targetScale,
          rotation: targetRot,
          opacity: targetOpacity,
          duration: 0.44,
          ease: 'power3.out',
        });
      }
    });
  }, [activeIndex, services, total]);

  // Gentle auto-swap every 4.5s unless paused by user hover/interaction or reduced motion
  useEffect(() => {
    if (isPaused || prefersReducedMotion() || total <= 1) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  const renderCardExtra = (svc) => {
    if (svc.interactiveType === 'qr') {
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginTop: '0.2rem' }}>
          <RealisticQrMatrix size={72} seed={83} />
          <span style={{ fontSize: '0.78rem', color: 'var(--umber)', fontWeight: 600, lineHeight: 1.4 }}>
            Scannable QR standee for counters, reception desks &amp; tables.
          </span>
        </div>
      );
    }

    if (svc.interactiveType === 'reservation') {
      return (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.4rem', marginTop: '0.2rem' }}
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
                padding: '0.24rem 0.55rem',
                borderRadius: '8px',
                border: '1.6px solid var(--ink)',
                background: demoSlot === slot ? 'var(--marigold)' : 'var(--paper)',
                fontWeight: 800,
                fontSize: '0.72rem',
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
            style={{ padding: '0.28rem 0.72rem', fontSize: '0.72rem' }}
          >
            {demoBooked ? `Confirmed (${demoSlot})` : 'Book Slot'}
          </button>
        </div>
      );
    }

    if (svc.interactiveType === 'dashboard') {
      return (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.65rem',
            padding: '0.35rem 0.65rem',
            borderRadius: '10px',
            border: '1.6px solid var(--ink)',
            background: 'var(--paper)',
            width: 'fit-content',
            marginTop: '0.2rem',
          }}
        >
          <span className="font-label-comic" style={{ fontSize: '0.74rem', fontWeight: 800 }}>
            Featured Offer:
          </span>
          <button
            type="button"
            onClick={() => setOfferLive((v) => !v)}
            style={{
              padding: '0.18rem 0.58rem',
              borderRadius: '9999px',
              border: '1.5px solid var(--ink)',
              background: offerLive ? 'var(--mint)' : 'var(--coral-soft)',
              fontWeight: 800,
              fontSize: '0.7rem',
              cursor: 'pointer',
            }}
          >
            {offerLive ? 'Live on Site' : 'Paused'}
          </button>
        </div>
      );
    }

    return null;
  };

  return (
    <section
      id="services"
      className="section-band"
      style={{ position: 'relative' }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="section-container">
        <div style={{ textAlign: 'center', maxWidth: '540px', margin: '0 auto 1.75rem' }}>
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

        <div className="grid-2" style={{ gap: '2rem', alignItems: 'center' }}>
          {/* LEFT: Clean Service Selector List + Controls + Enquire CTA */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'grid', gap: '0.45rem' }}>
              {services.map((svc, idx) => {
                const theme = PALETTE_THEMES[svc.paletteKey] || PALETTE_THEMES.sage;
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    data-comic-interactive="true"
                    className="font-label-comic"
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '0.6rem 0.85rem',
                      borderRadius: '12px',
                      border: '1.8px solid var(--ink)',
                      background: isActive ? theme.bg : 'rgba(255, 249, 235, 0.56)',
                      boxShadow: isActive ? '3px 3px 0 var(--ink)' : 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.6rem',
                      cursor: 'pointer',
                      fontWeight: 800,
                      fontSize: '0.88rem',
                      color: 'var(--ink)',
                      transition: 'background-color 0.2s ease, box-shadow 0.2s ease',
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="M6 1 L11 6 L6 11 L1 6 Z" fill={theme.dot} stroke="#151311" strokeWidth="1.2" />
                      </svg>
                      {svc.title}
                    </span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--umber)' }}>0{idx + 1}</span>
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.65rem', paddingTop: '0.2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous service card"
                  className="font-label-comic"
                  style={{
                    padding: '0.42rem 0.8rem',
                    borderRadius: '9999px',
                    border: '1.8px solid var(--ink)',
                    background: 'var(--paper)',
                    fontWeight: 800,
                    fontSize: '0.76rem',
                    cursor: 'pointer',
                    boxShadow: '2px 2px 0 var(--ink)',
                  }}
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next service card"
                  className="font-label-comic"
                  style={{
                    padding: '0.42rem 0.8rem',
                    borderRadius: '9999px',
                    border: '1.8px solid var(--ink)',
                    background: 'var(--marigold-soft)',
                    fontWeight: 800,
                    fontSize: '0.76rem',
                    cursor: 'pointer',
                    boxShadow: '2px 2px 0 var(--ink)',
                  }}
                >
                  Next Card
                </button>
              </div>

              <Link
                to="/contact"
                data-comic-interactive="true"
                className="comic-btn-primary"
                style={{ padding: '0.58rem 1.2rem', fontSize: '0.84rem' }}
              >
                Enquire Now
              </Link>
            </div>
          </div>

          {/* RIGHT: GSAP Stacked Card Swap Deck */}
          <div
            className="card-swap-deck"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const delta = endX - touchStartX.current;
              if (delta < -36) handleNext();
              if (delta > 36) handlePrev();
              touchStartX.current = null;
            }}
            style={{
              position: 'relative',
              height: '335px',
              width: '100%',
              maxWidth: '470px',
              margin: '0 auto',
              paddingRight: '2.2rem',
            }}
          >
            {services.map((svc, idx) => {
              const theme = PALETTE_THEMES[svc.paletteKey] || PALETTE_THEMES.sage;
              const isFront = idx === activeIndex;

              return (
                <article
                  key={svc.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  onClick={() => {
                    if (isFront) handleNext();
                  }}
                  className="comic-panel"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    right: '2.2rem',
                    padding: '1.35rem',
                    background: theme.bg,
                    boxShadow: isFront ? theme.shadow : '3px 3px 0 var(--ink)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.65rem',
                    cursor: isFront ? 'pointer' : 'default',
                    userSelect: 'none',
                    willChange: 'transform, opacity',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span
                      className="font-label-comic"
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 800,
                        letterSpacing: '0.07em',
                        textTransform: 'uppercase',
                        padding: '0.2rem 0.55rem',
                        borderRadius: '9999px',
                        border: '1.5px solid var(--ink)',
                        background: 'var(--paper)',
                      }}
                    >
                      0{idx + 1} / 0{total}
                    </span>
                    <span className="font-label-comic" style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--umber)' }}>
                      Click card to swap
                    </span>
                  </div>

                  <div style={{ display: 'grid', gap: '0.45rem' }}>
                    <h3 className="font-display-comic" style={{ fontSize: 'clamp(1.55rem, 2.6vw, 2rem)', lineHeight: 1.15 }}>
                      {svc.title}
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--charcoal)', lineHeight: 1.52 }}>
                      {svc.summary}
                    </p>
                  </div>

                  {renderCardExtra(svc)}

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.38rem', marginTop: 'auto' }}>
                    {svc.features.map((feat) => (
                      <span
                        key={feat}
                        className="font-label-comic"
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          background: 'rgba(255, 253, 247, 0.88)',
                          padding: '0.22rem 0.55rem',
                          borderRadius: '9999px',
                          border: '1.4px solid var(--ink)',
                        }}
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 520px) {
          .card-swap-deck {
            height: 390px !important;
          }
        }
      `}</style>
    </section>
  );
}
