import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const CENTER_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname !== '/') return undefined;

    const elements = CENTER_LINKS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  const handleSectionNav = (sectionId) => {
    setMobileOpen(false);

    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
      return;
    }

    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: '0.85rem',
        zIndex: 55,
        padding: '0 1rem',
      }}
    >
      <div
        className="glass-nav-shell"
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          borderRadius: '26px',
          padding: '0.65rem 1.1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        {/* Left: Business Name (no logo badge) */}
        <button
          type="button"
          onClick={() => handleSectionNav('hero')}
          aria-label="ProgBuild Home"
          style={{
            display: 'flex',
            alignItems: 'center',
            background: 'transparent',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          <span
            className="font-display-comic"
            style={{
              display: 'block',
              fontSize: '1.5rem',
              lineHeight: 1,
              color: 'var(--ink)',
            }}
          >
            Prog<span style={{ color: 'var(--coral-deep)' }}>Build</span>
          </span>
        </button>

        {/* Centre: Home, Services, About */}
        <nav
          aria-label="Primary Navigation"
          className="desktop-nav-center"
          style={{
            display: 'none',
            alignItems: 'center',
            gap: '0.4rem',
          }}
        >
          {CENTER_LINKS.map((link) => {
            const isActive = location.pathname === '/' && activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleSectionNav(link.id)}
                className="font-label-comic"
                style={{
                  padding: '0.55rem 1.05rem',
                  borderRadius: '9999px',
                  border: isActive ? '2px solid var(--ink)' : '2px solid transparent',
                  background: isActive ? 'var(--mint)' : 'transparent',
                  color: 'var(--ink)',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  boxShadow: isActive ? '2px 2px 0 var(--ink)' : 'none',
                  transition: 'all 0.2s ease',
                }}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Contact Us CTA */}
        <div
          className="desktop-nav-right"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
          }}
        >
          <Link
            to="/contact"
            className="comic-btn-primary nav-contact-desktop"
            style={{
              padding: '0.6rem 1.25rem',
              fontSize: '0.88rem',
              background:
                location.pathname === '/contact'
                  ? 'linear-gradient(135deg, var(--turquoise) 0%, var(--sage-deep) 100%)'
                  : undefined,
            }}
          >
            Contact Us
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="mobile-menu-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '42px',
              height: '42px',
              borderRadius: '14px',
              border: '2px solid var(--ink)',
              background: 'var(--cream)',
              color: 'var(--ink)',
              cursor: 'pointer',
              boxShadow: '2px 2px 0 var(--ink)',
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="glass-nav-shell mobile-drawer"
          style={{
            maxWidth: '1200px',
            margin: '0.6rem auto 0',
            borderRadius: '22px',
            padding: '1rem',
            display: 'grid',
            gap: '0.55rem',
          }}
        >
          {CENTER_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleSectionNav(link.id)}
              className="font-label-comic"
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '0.75rem 1rem',
                borderRadius: '14px',
                border: '2px solid var(--ink)',
                background:
                  location.pathname === '/' && activeSection === link.id
                    ? 'var(--mint)'
                    : 'var(--paper)',
                fontWeight: 800,
                fontSize: '0.95rem',
                cursor: 'pointer',
              }}
            >
              {link.label}
            </button>
          ))}
          <Link
            to="/contact"
            onClick={() => {
              setMobileOpen(false);
            }}
            className="comic-btn-primary"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            Contact Us
          </Link>
        </div>
      )}

      <style>{`
        @media (min-width: 860px) {
          .desktop-nav-center {
            display: flex !important;
          }
          .mobile-menu-btn,
          .mobile-drawer {
            display: none !important;
          }
        }
        @media (max-width: 540px) {
          .nav-contact-desktop {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}
