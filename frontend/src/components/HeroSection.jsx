import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap, prefersReducedMotion } from '../animations/gsapSetup';
import { useComicParallax } from '../animations/useComicParallax';
import { RangoliMotif } from './RangoliMotif';

const LAPTOP_THEMES = {
  traditional: {
    label: 'Traditional',
    screenBg: 'linear-gradient(155deg, #FFFDF7 0%, #FBF3E1 62%, #FDEBB6 100%)',
    accent: '#C94B2B',
    secondaryBg: '#FDEBB6',
    archBg: '#FDF0C4',
    awning: '#E1765F',
    door: '#9EC09C',
    eyebrow: '#9E2D18',
  },
  minimal: {
    label: 'Minimal',
    screenBg: 'linear-gradient(155deg, #FFFFFF 0%, #F6F5F0 100%)',
    accent: '#24211D',
    secondaryBg: '#ECEAE2',
    archBg: '#F6F5F0',
    awning: '#5B2C16',
    door: '#B8C4B8',
    eyebrow: '#575046',
  },
  vibrant: {
    label: 'Vibrant',
    screenBg: 'linear-gradient(155deg, #FFFDF7 0%, #D5ECEE 58%, #FCE4D4 100%)',
    accent: '#4E8C88',
    secondaryBg: '#D5ECEE',
    archBg: '#FCE8EC',
    awning: '#4E8C88',
    door: '#F5D35C',
    eyebrow: '#4E8C88',
  },
};

export function HeroSection({ businessInfo }) {
  const heroRef = useRef(null);
  const screenRef = useRef(null);
  const [laptopThemeKey, setLaptopThemeKey] = useState('traditional');
  const activeLaptopTheme = LAPTOP_THEMES[laptopThemeKey];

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

      const buildTl = gsap.timeline();
      buildTl
        .from('.wb-nav', { opacity: 0, y: 8, duration: 0.4, ease: 'power3.out' })
        .from('.wb-hero-copy', { opacity: 0, y: 10, duration: 0.45, ease: 'power3.out' }, '-=0.2')
        .from('.wb-hero-arch', { opacity: 0, y: 10, duration: 0.5, ease: 'back.out(1.25)' }, '-=0.3')
        .from('.wb-strip', { opacity: 0, y: 10, duration: 0.42, stagger: 0.12, ease: 'power3.out' }, '-=0.2');

      gsap.to('.wb-hero-arch', {
        y: -3,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleThemeSwitch = (key) => {
    setLaptopThemeKey(key);
    if (!prefersReducedMotion() && screenRef.current) {
      gsap.fromTo(
        screenRef.current,
        { opacity: 0.72, scale: 0.985 },
        { opacity: 1, scale: 1, duration: 0.3, ease: 'power2.out' }
      );
    }
  };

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
                lineHeight: 1.12,
                color: 'var(--ink)',
              }}
            >
              Bring Your Local{' '}
              <span
                style={{
                  fontFamily: 'var(--font-accent-shivaraja)',
                  color: 'var(--coral-deep)',
                  position: 'relative',
                  display: 'inline-block',
                  letterSpacing: '0.02em',
                }}
              >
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

          {/* RIGHT SIDE: Laptop with Interactive Style / Theme Switcher */}
          <div
            className="hero-visual-stage"
            style={{ position: 'relative', maxWidth: '470px', width: '100%', margin: '0 auto', padding: '0.5rem 0 0.75rem' }}
          >
            <div style={{ position: 'absolute', top: '-26px', right: '-24px', zIndex: 0, pointerEvents: 'none', opacity: 0.8 }}>
              <RangoliMotif
                variant="mandala"
                size={185}
                primaryColor="#C94B2B"
                secondaryColor="#4E8C88"
                accentColor="#F3C454"
                inkColor="#1E0F07"
                drawOnScroll={false}
                rotateSpeed={58}
              />
            </div>

            <div className="hero-laptop-shell" style={{ position: 'relative', zIndex: 2 }}>
              {/* Style Switcher Bar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.4rem',
                  marginBottom: '0.45rem',
                  padding: '0 0.2rem',
                }}
              >
                <span className="font-label-comic" style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--ink)' }}>
                  Preview Style:
                </span>
                <div style={{ display: 'flex', gap: '0.35rem' }}>
                  {Object.entries(LAPTOP_THEMES).map(([key, cfg]) => {
                    const active = key === laptopThemeKey;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleThemeSwitch(key)}
                        className="font-label-comic"
                        style={{
                          padding: '0.2rem 0.58rem',
                          borderRadius: '9999px',
                          border: '1.6px solid var(--ink)',
                          background: active ? 'var(--ink)' : 'rgba(255, 249, 235, 0.85)',
                          color: active ? 'var(--paper)' : 'var(--ink)',
                          fontSize: '0.66rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                        }}
                      >
                        {cfg.label}
                      </button>
                    );
                  })}
                </div>
              </div>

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

                {/* Live Adaptive Small Business Website Viewport */}
                <div
                  ref={screenRef}
                  style={{
                    background: activeLaptopTheme.screenBg,
                    border: '2px solid #151311',
                    borderRadius: '10px',
                    padding: '0.75rem 0.85rem',
                    minHeight: '252px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.6rem',
                    overflow: 'hidden',
                    transition: 'background 0.35s ease',
                  }}
                >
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
                      Your <span style={{ color: activeLaptopTheme.accent }}>Business</span>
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
                          color: activeLaptopTheme.eyebrow,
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
                            background: activeLaptopTheme.accent,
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

                    <div
                      className="wb-piece wb-hero-arch"
                      style={{
                        borderRadius: '60px 60px 10px 10px',
                        overflow: 'hidden',
                        border: '2px solid #151311',
                        height: '116px',
                        boxShadow: '3px 3px 0 #F3C454, 5px 5px 0 #151311',
                        background: activeLaptopTheme.archBg,
                      }}
                    >
                      <svg viewBox="0 0 160 120" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                        <rect width="160" height="120" fill={activeLaptopTheme.archBg} />
                        <circle cx="128" cy="24" r="14" fill="#F3C454" opacity="0.65" />
                        <path
                          d="M14 42 L146 42 L146 58 Q132 68 118 58 Q104 68 90 58 Q76 68 62 58 Q48 68 34 58 Q22 66 14 58 Z"
                          fill={activeLaptopTheme.awning}
                          stroke="#151311"
                          strokeWidth="2"
                        />
                        <rect x="22" y="60" width="116" height="54" fill="#FFFDF7" stroke="#151311" strokeWidth="2" />
                        <rect x="32" y="72" width="44" height="28" rx="4" fill="#D5ECEE" stroke="#151311" strokeWidth="1.8" />
                        <path d="M92 114 L92 78 Q108 66 124 78 L124 114 Z" fill={activeLaptopTheme.door} stroke="#151311" strokeWidth="1.8" />
                        <circle cx="117" cy="96" r="2" fill="#151311" />
                      </svg>
                    </div>
                  </div>

                  {/* Lower Publicity Info Strip */}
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
                        background: activeLaptopTheme.secondaryBg,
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
