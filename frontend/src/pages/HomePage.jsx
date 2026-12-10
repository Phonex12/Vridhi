import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AboutSection } from '../components/AboutSection';
import { DeliverablesAndFaqSection } from '../components/DeliverablesAndFaqSection';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { HeroSection } from '../components/HeroSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { IndianOrnamentDivider } from '../components/IndianOrnamentDivider';
import { SeoHead } from '../components/SeoHead';
import { ServicesSection } from '../components/ServicesSection';

export function HomePage({ businessInfo }) {
  const location = useLocation();

  useEffect(() => {
    const scrollTarget = location.state?.scrollTo || (location.hash ? location.hash.slice(1) : '');
    if (scrollTarget) {
      const timer = window.setTimeout(() => {
        document.getElementById(scrollTarget)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return undefined;
  }, [location]);

  return (
    <>
      <SeoHead
        title="ProgBuild — Websites & Digital Presence for Small Businesses"
        description="ProgBuild helps small and independent businesses—shops, salons, vet clinics, restaurants, and local services—build their online presence."
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'ProfessionalService',
          name: businessInfo?.name || 'ProgBuild',
          description: businessInfo?.about?.mission,
        }}
      />

      <HeroSection businessInfo={businessInfo} />
      <IndianOrnamentDivider accent="#E1765F" />
      <AboutSection businessInfo={businessInfo} />
      <IndianOrnamentDivider accent="#5EA2A8" />
      <ServicesSection businessInfo={businessInfo} />
      <IndianOrnamentDivider accent="#F3C454" />
      <HowItWorksSection businessInfo={businessInfo} />
      <DeliverablesAndFaqSection />
      <FinalCtaSection />
    </>
  );
}
