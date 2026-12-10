import React, { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ArtisticParticles } from './components/ArtisticParticles';
import { ComicCursor } from './components/ComicCursor';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { IndianCityBackground } from './components/IndianCityBackground';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { FALLBACK_BUSINESS_INFO, fetchBusinessInfo } from './services/businessService';

function AppShell() {
  const [businessInfo, setBusinessInfo] = useState(FALLBACK_BUSINESS_INFO);
  const location = useLocation();

  useEffect(() => {
    let active = true;
    fetchBusinessInfo().then((data) => {
      if (active && data) {
        setBusinessInfo(data);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const isContactRoute = location.pathname === '/contact';

  return (
    <div className="universe-shell">
      {/* Subtle Paper Grain Overlay */}
      <div className="paper-grain-overlay" aria-hidden="true" />

      {/* 3-Layer Illustrated Indian City Parallax Universe */}
      <IndianCityBackground variant={isContactRoute ? 'contact' : 'home'} />

      {/* Lightweight Canvas Floating Paper Flecks & Ink Particles */}
      <ArtisticParticles density={24} />

      {/* Desktop Interpolated Custom Cursor & Dimensional Spiral */}
      <ComicCursor />

      {/* Sticky Glassmorphism Navigation Header */}
      <Header />

      {/* Main Content Layer — Exactly Two Pages (/ and /contact) */}
      <main className="page-content-layer">
        <Routes>
          <Route path="/" element={<HomePage businessInfo={businessInfo} />} />
          <Route path="/contact" element={<ContactPage businessInfo={businessInfo} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer businessInfo={businessInfo} />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
