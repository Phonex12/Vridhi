import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap, prefersReducedMotion } from '../animations/gsapSetup';
import { useComicParallax } from '../animations/useComicParallax';
import { RangoliMotif } from './RangoliMotif';

export function HeroSection({ businessInfo }) {
  const heroRef = useRef(null);

  useComicParallax(heroRef, {
    layerSelectors: [{ selector: '.hero-visual-stage', strengthX: 10, strengthY: 8 }],
  });

  useEffect(() => {
    if (!heroRef.current || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      introTl
        .from('.hero-stagger', {
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
        })
        .from(
          '.hero-laptop-shell',
          {
            scale: 0.95,
            y: 18,
            opacity: 0,
            duration: 0.68,
          },
          '-=0.38'
        );

      const buildTl = gsap.timeline({ repeat: -1, repeatDelay: 2.6 });
      buildTl
        .set('.wb-piece', { opacity: 0, y: 12 })
        .to('.wb-nav', { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' })
        .to('.wb-hero-copy', { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, '-=0.2')
        .to('.wb-hero-arch', { opacity: 1, y: 0, duration: 0.55, ease: 'back.out(1.25)' }, '-=0.32')
        .to('.wb-strip', { opacity: 1, y: 0, duration: 0.48, stagger: 0.14, ease: 'power3.out' }, '-=0.2')
        .to({}, { duration: 2.8 })
        .to('.wb-piece', { opacity: 0, duration: 0.45, ease: 'power1.in' });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      style={{ position: 'relative', padding: '1.5rem 0 2.25rem', overflow: 'hidden' }}
    >
      <div className="section-container">
        <div className="grid-2">
          {/* LEFT SIDE */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
            <div className="hero-stagger">
              <span className="comic-stamp">
                {businessInfo?.tagline || 'Every Small Business Deserves a Digital Presence.'}
              </span>
            </div>

            <h1
              className="hero-stagger font-display-comic"
              style={{
                fontSize: 'clamp(2.3rem, 4.4vw, 3.65rem)',
                lineHeight: 1.08,
                color: 'var(--ink)',
              }}
            >
              Bring Your Local{' '}
              <span style={{ color: 'var(--coral-deep)', position: 'relative', display: 'inline-block' }}>
                Business
                <svg
                  aria-hidden="true"
                  viewBox="0 0 240 16"
                  style={{ position: 'absolute', left: 0, bottom: '-4px', width: '100%', height: '12px' }}
                  fill="none"
                >
                  <path d="M4 11 Q65 2 125 10 T236 7" stroke="#F3C454" strokeWidth="5.5" strokeLinecap="round" />
                  <path d="M4 11 Q65 2 125 10 T236 7" stroke="#151311" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </span>{' '}
              Story Online.
            </h1>

            <p
              className="hero-stagger"
              style={{ fontSize: '0.98rem', color: 'var(--charcoal)', maxWidth: '32rem', lineHeight: 1.6 }}
            >
              {businessInfo?.heroIntro}
            </p>

            <div className="hero-stagger" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', paddingTop: '0.15rem' }}>
              <button
                type="button"
                onClick={scrollToServices}
                data-comic-interactive="true"
                className="comic-btn-primary"
                style={{ padding: '0.75rem 1.4rem', fontSize: '0.9rem' }}
              >
                Explore Our Services
              </button>

              <Link
                to="/contact"
                data-comic-interactive="true"
                className="comic-btn-secondary"
                style={{ padding: '0.75rem 1.4rem', fontSize: '0.9rem' }}
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE: Hand-Drawn Laptop Building a Universal Small Business Website */}
          <div
            className="hero-visual-stage"
            style={{ position: 'relative', maxWidth: '470px', width: '100%', margin: '0 auto', padding: '0.5rem 0 0.75rem' }}
          >
            <div style={{ position: 'absolute', top: '-26px', right: '-24px', zIndex: 0, pointerEvents: 'none', opacity: 0.8 }}>
              <RangoliMotif
                variant="mandala"
                size={185}
                primaryColor="#E1765F"
                secondaryColor="#5EA2A8"
                accentColor="#F3C454"
                drawOnScroll={false}
                rotateSpeed={58}
              />
            </div>

            <div className="hero-laptop-shell" style={{ position: 'relative', zIndex: 2 }}>
              <div
                style={{
                  background: '#1E1B18',
                  border: '2.5px solid #151311',
                  borderRadius: '18px 18px 6px 6px',
                  padding: '0.55rem 0.55rem 0.65rem',
                  boxShadow: '6px 6px 0 var(--coral), 9px 9px 0 var(--ink)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.35rem' }}>
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#8E8579' }} />
                </div>

                {/* Live Universal Small Business Website Viewport */}
                <div
                  style={{
                    background: 'linear-gradient(155deg, #FFFDF7 0%, #FBF3E1 62%, #EBF5ED 100%)',
                    border: '2px solid #151311',
                    borderRadius: '10px',
                    padding: '0.75rem 0.85rem',
                    minHeight: '252px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.6rem',
                    overflow: 'hidden',
                  }}
                >
                  {/* Top Navbar inside Laptop */}
                  <div
                    className="wb-piece wb-nav"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingBottom: '0.45rem',
                      borderBottom: '1.5px solid rgba(21, 19, 17, 0.14)',
                    }}
                  >
                    <span className="font-display-comic" style={{ fontSize: '1.05rem', color: '#151311' }}>
                      Your <span style={{ color: '#C45740' }}>Business</span>
                    </span>
                    <div
                      className="font-label-comic"
                      style={{ display: 'flex', gap: '0.7rem', fontSize: '0.66rem', fontWeight: 700, color: '#4B3626' }}
                    >
                      <span>Services</span>
                      <span>Catalog</span>
                      <span>Book</span>
                    </div>
                  </div>

                  {/* Editorial Split Inside Website */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1.15fr 0.85fr',
                      gap: '0.75rem',
                      alignItems: 'center',
                    }}
                  >
                    <div className="wb-piece wb-hero-copy" style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <span
                        className="font-label-comic"
                        style={{
                          fontSize: '0.6rem',
                          fontWeight: 800,
                          letterSpacing: '0.09em',
                          textTransform: 'uppercase',
                          color: '#5E805D',
                        }}
                      >
                        Shop · Storefront · Online
                      </span>
                      <p
                        className="font-display-comic"
                        style={{ fontSize: '1.4rem', lineHeight: 1.06, color: '#151311' }}
                      >
                        Your Storefront, Built Online.
                      </p>
                      <p style={{ fontSize: '0.68rem', color: '#575046', lineHeight: 1.4 }}>
                        Tailored website, digital catalog, Google Maps & bookings.
                      </p>
                      <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.15rem' }}>
                        <span
                          className="font-label-comic"
                          style={{
                            padding: '0.24rem 0.65rem',
                            borderRadius: '9999px',
                            background: '#E1765F',
                            color: '#FFFDF7',
                            border: '1.5px solid #151311',
                            fontSize: '0.62rem',
                            fontWeight: 800,
                          }}
                        >
                          Explore
                        </span>
                        <span
                          className="font-label-comic"
                          style={{
                            padding: '0.24rem 0.65rem',
                            borderRadius: '9999px',
                            background: '#FFFDF7',
                            color: '#151311',
                            border: '1.5px solid #151311',
                            fontSize: '0.62rem',
                            fontWeight: 800,
                          }}
                        >
                          Book Visit
                        </span>
                      </div>
                    </div>

                    {/* Hand-Drawn Indian Neighborhood Shopfront Arch Illustration */}
                    <div
                      className="wb-piece wb-hero-arch"
                      style={{
                        borderRadius: '60px 60px 10px 10px',
                        overflow: 'hidden',
                        border: '2px solid #151311',
                        height: '116px',
                        boxShadow: '3px 3px 0 #F3C454, 5px 5px 0 #151311',
                        background: '#FDF0C4',
                      }}
                    >
                      <svg viewBox="0 0 160 120" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                        <rect width="160" height="120" fill="#FDF0C4" />
                        <circle cx="128" cy="24" r="14" fill="#F3C454" opacity="0.65" />
                        {/* Scalloped Shop Awning */}
                        <path
                          d="M14 42 L146 42 L146 58 Q132 68 118 58 Q104 68 90 58 Q76 68 62 58 Q48 68 34 58 Q22 66 14 58 Z"
                          fill="#E1765F"
                          stroke="#151311"
                          strokeWidth="2"
                        />
                        <rect x="22" y="60" width="116" height="54" fill="#FFFDF7" stroke="#151311" strokeWidth="2" />
                        {/* Shop Door & Display Window */}
                        <rect x="32" y="72" width="44" height="28" rx="4" fill="#D5ECEE" stroke="#151311" strokeWidth="1.8" />
                        <path d="M92 114 L92 78 Q108 66 124 78 L124 114 Z" fill="#9EC09C" stroke="#151311" strokeWidth="1.8" />
                        <circle cx="117" cy="96" r="2" fill="#151311" />
                      </svg>
                    </div>
                  </div>

                  {/* Lower Publicity Info Strip (Standard Small Business Website Info) */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.55rem' }}>
                    <div
                      className="wb-piece wb-strip"
                      style={{
                        background: '#FFFDF7',
                        border: '1.6px solid #151311',
                        borderRadius: '10px',
                        padding: '0.4rem 0.55rem',
                      }}
                    >
                      <p className="font-label-comic" style={{ fontSize: '0.66rem', fontWeight: 800, color: '#151311' }}>
                        About Us &amp; Services
                      </p>
                      <p style={{ fontSize: '0.59rem', color: '#575046', lineHeight: 1.32 }}>
                        Our story, offerings &amp; photo gallery
                      </p>
                    </div>

                    <div
                      className="wb-piece wb-strip"
                      style={{
                        background: '#FDEBB6',
                        border: '1.6px solid #151311',
                        borderRadius: '10px',
                        padding: '0.4rem 0.55rem',
                      }}
                    >
                      <p className="font-label-comic" style={{ fontSize: '0.66rem', fontWeight: 800, color: '#151311' }}>
                        Visit, Hours &amp; Contact
                      </p>
                      <p style={{ fontSize: '0.59rem', color: '#4B3626', lineHeight: 1.32 }}>
                        Store timings, phone &amp; directions
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div
                style={{
                  height: '13px',
                  width: '106%',
                  marginLeft: '-3%',
                  background: 'linear-gradient(180deg, #4B3626 0%, #24211D 100%)',
                  border: '2.5px solid #151311',
                  borderTop: 'none',
                  borderRadius: '0 0 14px 14px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <span style={{ width: '54px', height: '3.5px', borderRadius: '9999px', background: '#F3C454' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
