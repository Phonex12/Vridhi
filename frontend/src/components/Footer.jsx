import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export function Footer({ businessInfo }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleJump = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const placeholders = businessInfo?.contactPlaceholders || {};

  return (
    <footer
      style={{
        position: 'relative',
        zIndex: 12,
        background: 'rgba(255, 249, 235, 0.22)',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
        color: 'var(--ink)',
        borderTop: '2.5px solid var(--ink)',
        paddingTop: '3.25rem',
        paddingBottom: '2rem',
        marginTop: '2rem',
      }}
    >
      {/* Decorative Indian Geometric Border Strip */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-8px',
          left: 0,
          right: 0,
          height: '10px',
          background:
            'repeating-linear-gradient(90deg, #F5D35C 0 28px, #C94B2B 28px 56px, #D99B38 56px 84px, #FFF9EB 84px 112px)',
          borderTop: '2px solid var(--ink)',
          borderBottom: '2px solid var(--ink)',
        }}
      />

      <div className="section-container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '2rem',
            paddingBottom: '2rem',
            borderBottom: '1.5px solid rgba(30, 15, 7, 0.18)',
          }}
        >
          {/* Brand Summary */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div>
              <span className="font-display-comic" style={{ fontSize: '1.55rem', color: 'var(--ink)' }}>
                {businessInfo?.name || 'ProgBuild'}
              </span>
              <p style={{ fontSize: '0.74rem', color: 'var(--coral-deep)', fontWeight: 700, marginTop: '0.15rem' }}>
                {businessInfo?.tagline || 'Every Small Business Deserves a Digital Presence.'}
              </p>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--charcoal)', lineHeight: 1.6 }}>
              {businessInfo?.about?.mission}
            </p>
          </div>

          {/* Page 01 Sections */}
          <div>
            <h3
              className="font-label-comic"
              style={{
                fontSize: '0.8rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--coral-deep)',
                fontWeight: 800,
                marginBottom: '0.8rem',
              }}
            >
              Explore Home Page
            </h3>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '0.5rem' }}>
              {[
                { id: 'hero', label: 'Home' },
                { id: 'about', label: 'About Us' },
                { id: 'services', label: 'Complete Services' },
                { id: 'how-it-works', label: 'How It Works' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleJump(item.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      color: 'var(--ink)',
                      fontSize: '0.88rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Supplied Services */}
          <div>
            <h3
              className="font-label-comic"
              style={{
                fontSize: '0.8rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--coral-deep)',
                fontWeight: 800,
                marginBottom: '0.8rem',
              }}
            >
              Services Offered
            </h3>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '0.5rem' }}>
              {(businessInfo?.services || []).map((svc) => (
                <li key={svc.id}>
                  <button
                    type="button"
                    onClick={() => handleJump('services')}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      color: 'var(--ink)',
                      fontSize: '0.88rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    {svc.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div>
            <h3
              className="font-label-comic"
              style={{
                fontSize: '0.8rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--coral-deep)',
                fontWeight: 800,
                marginBottom: '0.8rem',
              }}
            >
              Contact Details
            </h3>
            <div style={{ display: 'grid', gap: '0.6rem', fontSize: '0.84rem', color: 'var(--charcoal)', fontWeight: 600 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {(placeholders.phones || ['8010195792', '8793818185']).map((num) => (
                  <a key={num} href={`tel:${num}`} style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                    {num}
                  </a>
                ))}
              </div>
              <a
                href={`mailto:${placeholders.email || 'vridhibuild@gmail.com'}`}
                style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}
              >
                {placeholders.email || 'vridhibuild@gmail.com'}
              </a>
              <Link
                to="/contact"
                className="comic-btn-secondary"
                style={{ padding: '0.5rem 0.95rem', fontSize: '0.8rem', width: 'fit-content', marginTop: '0.25rem' }}
              >
                Go to Contact Page
              </Link>
            </div>
          </div>
        </div>

        <div
          style={{
            paddingTop: '1.25rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            fontSize: '0.8rem',
            color: 'var(--umber)',
            fontWeight: 600,
          }}
        >
          <span>© {new Date().getFullYear()} {businessInfo?.name || 'ProgBuild'}. Original Indian Folk-Art Showcase.</span>
          <button
            type="button"
            onClick={scrollTop}
            aria-label="Scroll back to top"
            style={{
              padding: '0.45rem 0.9rem',
              borderRadius: '9999px',
              border: '2px solid var(--ink)',
              background: 'rgba(255, 249, 235, 0.55)',
              color: 'var(--ink)',
              cursor: 'pointer',
              fontWeight: 800,
            }}
          >
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
