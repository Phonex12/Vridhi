import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../animations/gsapSetup';
import { RangoliMotif } from './RangoliMotif';

export function AboutSection({ businessInfo }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.58,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      gsap.to('.gmap-pin-float', {
        y: -7,
        duration: 1.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.gmap-pulse-ring', {
        scale: 1.45,
        opacity: 0,
        transformOrigin: '50% 50%',
        duration: 1.8,
        repeat: -1,
        ease: 'power2.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const about = businessInfo?.about || {};

  return (
    <section id="about" ref={sectionRef} className="section-band" style={{ position: 'relative' }}>
      <div
        aria-hidden="true"
        style={{ position: 'absolute', top: '0.5rem', left: '-4rem', opacity: 0.3, pointerEvents: 'none' }}
      >
        <RangoliMotif
          variant="lotus"
          size={190}
          primaryColor="#5EA2A8"
          secondaryColor="#E1765F"
          accentColor="#9EC09C"
          rotateSpeed={64}
        />
      </div>

      <div className="section-container">
        <div className="grid-2">
          {/* Illustrated Google Search & Google Maps Publishing Visual */}
          <div className="about-reveal" style={{ maxWidth: '410px', width: '100%', margin: '0 auto' }}>
            <div
              className="comic-panel halftone-dots"
              style={{
                padding: '0.85rem',
                background: 'linear-gradient(155deg, #FFFDF7 0%, #EEF7F0 55%, #D5ECEE 100%)',
                boxShadow: 'var(--shadow-comic-turquoise)',
                display: 'grid',
                gap: '0.7rem',
              }}
            >
              {/* Google Search Result Card */}
              <div
                style={{
                  background: '#FFFDF7',
                  border: '2px solid #151311',
                  borderRadius: '12px',
                  padding: '0.65rem 0.75rem',
                  boxShadow: '3px 3px 0 #151311',
                }}
              >
                {/* Search Query Pill */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: '#FBF5E8',
                    border: '1.6px solid #151311',
                    borderRadius: '9999px',
                    padding: '0.24rem 0.65rem',
                    marginBottom: '0.55rem',
                  }}
                >
                  <span className="font-label-comic" style={{ fontSize: '0.68rem', fontWeight: 700, color: '#24211D' }}>
                    local business near me
                  </span>
                  <span
                    className="font-label-comic"
                    style={{ fontSize: '0.62rem', fontWeight: 800, color: '#4285F4' }}
                  >
                    Google
                  </span>
                </div>

                {/* Live Listed Website Result */}
                <div style={{ display: 'grid', gap: '0.2rem' }}>
                  <span
                    className="font-label-comic"
                    style={{ fontSize: '0.62rem', fontWeight: 700, color: '#5E805D' }}
                  >
                    https://your-business.in
                  </span>
                  <p className="font-display-comic" style={{ fontSize: '1.15rem', lineHeight: 1.1, color: '#1A4B9C' }}>
                    Your Business — Official Website
                  </p>
                  <p style={{ fontSize: '0.7rem', color: '#575046', lineHeight: 1.38 }}>
                    Explore services, catalog, opening hours, directions & online booking.
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.25rem' }}>
                    {['Website Live', 'Catalog', 'Directions', 'Book'].map((tag) => (
                      <span
                        key={tag}
                        className="font-label-comic"
                        style={{
                          fontSize: '0.6rem',
                          fontWeight: 800,
                          padding: '0.14rem 0.48rem',
                          borderRadius: '9999px',
                          border: '1.3px solid #151311',
                          background: tag === 'Website Live' ? '#DCECE0' : '#FBF5E8',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Illustrated Google Maps Pin Panel */}
              <div
                style={{
                  position: 'relative',
                  borderRadius: '12px',
                  border: '2px solid #151311',
                  overflow: 'hidden',
                  height: '132px',
                  background: '#EAF3E8',
                }}
              >
                <svg
                  viewBox="0 0 380 132"
                  width="100%"
                  height="100%"
                  preserveAspectRatio="xMidYMid slice"
                  aria-label="Business website published on Google Maps"
                >
                  {/* Hand-drawn Street Map Background */}
                  <rect width="380" height="132" fill="#EBF5ED" />
                  <path d="M-10 38 Q120 55 215 28 T395 45" stroke="#FFFDF7" strokeWidth="14" fill="none" />
                  <path d="M-10 38 Q120 55 215 28 T395 45" stroke="#4B3626" strokeWidth="1.2" strokeDasharray="4 4" fill="none" />
                  <path d="M68 -5 Q92 66 72 140" stroke="#FFFDF7" strokeWidth="11" fill="none" />
                  <path d="M245 -5 Q232 62 268 140" stroke="#F3C454" strokeOpacity="0.65" strokeWidth="12" fill="none" />
                  <path d="M-10 105 Q160 88 395 108" stroke="#FFFDF7" strokeWidth="10" fill="none" />

                  {/* Park & Neighborhood Blocks */}
                  <rect x="108" y="62" width="88" height="32" rx="6" fill="#DCECE0" stroke="#5E805D" strokeWidth="1.4" />
                  <rect x="282" y="54" width="66" height="36" rx="6" fill="#FDF0C4" stroke="#E39354" strokeWidth="1.4" />

                  {/* Animated Pulse Ring on Map Location */}
                  <circle className="gmap-pulse-ring" cx="190" cy="80" r="15" fill="#E1765F" fillOpacity="0.38" />
                  <ellipse cx="190" cy="82" rx="10" ry="4" fill="#151311" fillOpacity="0.22" />

                  {/* Comic Map Pin */}
                  <g className="gmap-pin-float" transform="translate(190, 74)">
                    <path
                      d="M0 -34 C-11 -34 -18 -25 -18 -15 C-18 -2 0 11 0 11 C0 11 18 -2 18 -15 C18 -25 11 -34 0 -34 Z"
                      fill="#E1765F"
                      stroke="#151311"
                      strokeWidth="2.4"
                    />
                    <circle cx="0" cy="-16" r="6.5" fill="#FFFDF7" stroke="#151311" strokeWidth="2" />
                  </g>

                  {/* Map Label Tag */}
                  <g transform="translate(216, 56)">
                    <rect width="128" height="28" rx="8" fill="#FFFDF7" stroke="#151311" strokeWidth="1.8" />
                    <text x="10" y="18" fill="#151311" fontSize="10.5" fontWeight="800" fontFamily="Manrope, sans-serif">
                      Listed on Google Maps
                    </text>
                  </g>
                </svg>
              </div>
            </div>
          </div>

          {/* Concise About Narrative & Pillars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className="about-reveal">
              <span className="comic-stamp" style={{ background: 'var(--gulab-soft)' }}>
                About {businessInfo?.name || 'ProgBuild'}
              </span>
            </div>

            <h2
              className="about-reveal font-display-comic"
              style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.45rem)', lineHeight: 1.12 }}
            >
              {about.headline}
            </h2>

            <p className="about-reveal" style={{ fontSize: '0.94rem', lineHeight: 1.58, color: 'var(--charcoal)' }}>
              {about.mission}
            </p>

            <div style={{ display: 'grid', gap: '0.5rem', paddingTop: '0.15rem' }}>
              {(about.pillars || []).map((pillar) => (
                <div
                  key={pillar.id || pillar.title}
                  className="about-reveal comic-card"
                  style={{
                    padding: '0.68rem 0.95rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
                    <path d="M8 1 L15 8 L8 15 L1 8 Z" fill="#F3C454" stroke="#151311" strokeWidth="1.6" />
                    <circle cx="8" cy="8" r="2.2" fill="#E1765F" />
                  </svg>
                  <h3 className="font-label-comic" style={{ fontSize: '0.9rem', fontWeight: 800 }}>
                    {pillar.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
