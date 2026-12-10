import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap, prefersReducedMotion } from '../animations/gsapSetup';
import { RangoliMotif } from './RangoliMotif';

export function FinalCtaSection({
  title = 'Ready to Bring Your Business Into the Spotlight?',
  subtitle = 'Tell us about your shop, salon, clinic, restaurant, or service—we will help you launch a clean, mobile-friendly online home.',
  primaryLabel = 'Contact Us Today',
  primaryTo = '/contact',
  secondaryLabel = 'Explore Our Services',
  secondaryTo = '/#services',
}) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.final-cta-panel', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          once: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} style={{ padding: '1.5rem 0 3rem', position: 'relative' }}>
      <div className="section-container">
        <div
          className="final-cta-panel comic-panel"
          style={{
            padding: 'clamp(1.75rem, 3.5vw, 2.75rem)',
            background: 'rgba(255, 249, 235, 0.24)',
            backdropFilter: 'blur(3px)',
            WebkitBackdropFilter: 'blur(3px)',
            boxShadow: 'var(--shadow-comic-lg)',
            overflow: 'hidden',
            textAlign: 'center',
          }}
        >
          <div
            aria-hidden="true"
            style={{ position: 'absolute', right: '-65px', top: '-65px', opacity: 0.28, pointerEvents: 'none' }}
          >
            <RangoliMotif variant="mandala" size={210} drawOnScroll={false} rotateSpeed={55} />
          </div>

          <div style={{ position: 'relative', zIndex: 2, maxWidth: '660px', margin: '0 auto' }}>
            <h2
              className="font-display-comic"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.75rem)', lineHeight: 1.25 }}
            >
              {title}
            </h2>
            <p style={{ marginTop: '0.65rem', fontSize: '0.98rem', color: 'var(--charcoal)', lineHeight: 1.6 }}>
              {subtitle}
            </p>

            <div style={{ marginTop: '1.35rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.85rem' }}>
              <Link to={primaryTo} data-comic-interactive="true" className="comic-btn-primary">
                {primaryLabel}
              </Link>
              {secondaryTo.startsWith('/#') ? (
                <a
                  href={secondaryTo}
                  onClick={(e) => {
                    const targetId = secondaryTo.replace('/#', '');
                    const targetEl = document.getElementById(targetId);
                    if (targetEl) {
                      e.preventDefault();
                      targetEl.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  data-comic-interactive="true"
                  className="comic-btn-secondary"
                >
                  {secondaryLabel}
                </a>
              ) : (
                <Link to={secondaryTo} data-comic-interactive="true" className="comic-btn-secondary">
                  {secondaryLabel}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
