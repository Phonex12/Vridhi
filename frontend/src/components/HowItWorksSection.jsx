import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../animations/gsapSetup';

export function HowItWorksSection({ businessInfo }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.how-step-card', {
        y: 22,
        opacity: 0,
        duration: 0.58,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  const steps = businessInfo?.howItWorks || [];

  return (
    <section id="how-it-works" ref={ref} className="section-band" style={{ position: 'relative' }}>
      <div className="section-container">
        <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 2rem' }}>
          <span className="comic-stamp" style={{ background: 'var(--marigold-soft)' }}>
            How the Service Works
          </span>
          <h2
            className="font-display-comic"
            style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.75rem)', marginTop: '0.7rem', lineHeight: 1.25 }}
          >
            Getting Your Business Online Is Simple.
          </h2>
        </div>

        <div className="steps-grid">
          {steps.map((item) => (
            <article
              key={item.step}
              className="how-step-card comic-card"
              style={{
                padding: '1.1rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.45rem',
                background: 'rgba(255, 249, 235, 0.28)',
                backdropFilter: 'blur(3px)',
                WebkitBackdropFilter: 'blur(3px)',
              }}
            >
              <span className="font-display-comic" style={{ fontSize: '1.4rem', color: 'var(--coral-deep)' }}>
                0{item.step}
              </span>
              <h3 className="font-label-comic" style={{ fontSize: '1.02rem', fontWeight: 800 }}>
                {item.title}
              </h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--charcoal)', lineHeight: 1.55 }}>
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
