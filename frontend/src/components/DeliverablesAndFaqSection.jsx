import React, { useState } from 'react';

const BUILD_INCLUDES = [
  'Mobile-friendly custom layout',
  'Domain & launch setup support',
  'Google Search & Maps visibility',
  'Direct phone & WhatsApp links',
  'Easy text & photo update access',
  'Post-launch guidance & support',
];

const FAQ_ITEMS = [
  {
    q: 'Do I need technical knowledge to manage my website?',
    a: 'No. We handle the entire build and setup, and give you simple controls to request or make updates anytime.',
  },
  {
    q: 'Can I update prices, photos, or store timings later?',
    a: 'Yes. Your services, catalog items, opening hours, and photos can be updated easily without rebuilding the site.',
  },
  {
    q: 'How do I share my business requirements?',
    a: 'Use the Contact Us page to select your business category, needed features, and send your details in under two minutes.',
  },
  {
    q: 'Will my website work properly on mobile phones?',
    a: 'Yes. Every website is built mobile-first so customers browsing on phones, tablets, or desktops get a clean experience.',
  },
];

export function DeliverablesAndFaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="section-band" style={{ position: 'relative' }}>
      <div className="section-container">
        <div className="grid-2" style={{ alignItems: 'start', gap: '1.75rem' }}>
          {/* LEFT: Compact "What Every Build Includes" */}
          <div
            className="comic-panel"
            style={{
              padding: '1.25rem',
              background: 'rgba(255, 249, 235, 0.28)',
              backdropFilter: 'blur(3px)',
              WebkitBackdropFilter: 'blur(3px)',
              display: 'grid',
              gap: '0.85rem',
            }}
          >
            <div>
              <span className="comic-stamp" style={{ background: 'var(--marigold-soft)' }}>
                Included With Every Build
              </span>
              <h2 className="font-display-comic" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.1rem)', marginTop: '0.55rem', lineHeight: 1.12 }}>
                What You Receive.
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: '0.5rem' }}>
              {BUILD_INCLUDES.map((item) => (
                <div
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.5rem 0.7rem',
                    borderRadius: '10px',
                    border: '1.6px solid var(--ink)',
                    background: 'rgba(255, 249, 235, 0.65)',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                  }}
                >
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
                    <path d="M6 0.8 L11.2 6 L6 11.2 L0.8 6 Z" fill="#C94B2B" />
                  </svg>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Compact Collapsible FAQ */}
          <div
            className="comic-panel"
            style={{
              padding: '1.25rem',
              background: 'rgba(255, 249, 235, 0.28)',
              backdropFilter: 'blur(3px)',
              WebkitBackdropFilter: 'blur(3px)',
              display: 'grid',
              gap: '0.65rem',
            }}
          >
            <div>
              <span className="comic-stamp" style={{ background: 'var(--mint)' }}>
                Common Questions
              </span>
              <h2 className="font-display-comic" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.1rem)', marginTop: '0.55rem', lineHeight: 1.12 }}>
                Quick Answers.
              </h2>
            </div>

            <div style={{ display: 'grid', gap: '0.45rem' }}>
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div
                    key={item.q}
                    style={{
                      border: '1.6px solid var(--ink)',
                      borderRadius: '11px',
                      background: isOpen ? 'rgba(255, 249, 235, 0.85)' : 'rgba(255, 249, 235, 0.52)',
                      overflow: 'hidden',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="font-label-comic"
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        padding: '0.62rem 0.85rem',
                        background: 'transparent',
                        border: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.75rem',
                        fontWeight: 800,
                        fontSize: '0.84rem',
                        color: 'var(--ink)',
                        cursor: 'pointer',
                      }}
                    >
                      <span>{item.q}</span>
                      <span style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--coral-deep)' }}>
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <p
                        style={{
                          padding: '0 0.85rem 0.65rem',
                          fontSize: '0.82rem',
                          color: 'var(--charcoal)',
                          lineHeight: 1.5,
                        }}
                      >
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
