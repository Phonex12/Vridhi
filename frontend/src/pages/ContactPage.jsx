import React, { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../animations/gsapSetup';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { RangoliMotif } from '../components/RangoliMotif';
import { SeoHead } from '../components/SeoHead';
import { submitContactForm, validateContactForm } from '../services/contactService';

const BUSINESS_CATEGORIES = [
  'Retail Shop',
  'Salon & Studio',
  'Clinic / Vet Care',
  'Restaurant / Cafe',
  'Local Service',
  'Other',
];

const REQUIREMENT_FEATURES = [
  'Custom Website',
  'Digital Catalog / Menu',
  'Online Bookings',
  'QR Code Standee',
  'Google Search & Maps',
  'Owner Update Access',
];

const PROJECT_STATUSES = ['Starting from scratch', 'Redesigning existing site'];

export function ContactPage({ businessInfo }) {
  const pageRef = useRef(null);
  const services = businessInfo?.services || [];
  const placeholders = businessInfo?.contactPlaceholders || {};
  const configuredWhatsapp = (import.meta.env.VITE_WHATSAPP_NUMBER || '918010195792').replace(/[^\d]/g, '');

  const [form, setForm] = useState({
    name: '',
    businessName: '',
    phone: '',
    email: '',
    serviceRequired: services[0]?.title || 'Custom Business Website',
    businessCategory: 'Retail Shop',
    selectedFeatures: ['Custom Website', 'Google Search & Maps'],
    projectStatus: 'Starting from scratch',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [whatsappNotice, setWhatsappNotice] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    if (!pageRef.current || prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.62,
        stagger: 0.08,
        ease: 'power3.out',
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) setSubmitError('');
  };

  const toggleFeature = (feature) => {
    setForm((prev) => {
      const exists = prev.selectedFeatures.includes(feature);
      return {
        ...prev,
        selectedFeatures: exists
          ? prev.selectedFeatures.filter((item) => item !== feature)
          : [...prev.selectedFeatures, feature],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateContactForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError('');
    setSubmitting(true);

    try {
      const response = await submitContactForm(form);
      if (response?.success && response?.data) {
        setSubmittedRecord(response.data);
      } else {
        setSubmitError('Unexpected response from server. Please try again.');
      }
    } catch (err) {
      if (err.errors) {
        setErrors(err.errors);
      }
      setSubmitError(err.message || 'Unable to send enquiry. Please ensure the backend server is running.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleWhatsAppClick = () => {
    if (configuredWhatsapp) {
      const text = encodeURIComponent(
        `Hello ${businessInfo?.name || 'ProgBuild'}, I would like to enquire about a website for my business.`
      );
      window.open(`https://wa.me/${configuredWhatsapp}?text=${text}`, '_blank', 'noopener,noreferrer');
      return;
    }
    setWhatsappNotice(
      'WhatsApp CTA is ready—add the actual business WhatsApp number in VITE_WHATSAPP_NUMBER to launch a direct WhatsApp chat.'
    );
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setSubmitError('');
    setForm({
      name: '',
      businessName: '',
      phone: '',
      email: '',
      serviceRequired: services[0]?.title || 'Custom Business Website',
      businessCategory: 'Retail Shop',
      selectedFeatures: ['Custom Website', 'Google Search & Maps'],
      projectStatus: 'Starting from scratch',
      message: '',
    });
  };

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Contact Us — ProgBuild Digital Services for Small Businesses"
        description="Contact ProgBuild to build a custom website, digital catalog, QR code tool, or online booking flow for your local shop, salon, vet clinic, restaurant, or service business."
      />

      <section className="section-band" style={{ paddingTop: '3.25rem', position: 'relative' }}>
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '0.5rem',
            right: '-4rem',
            opacity: 0.3,
            pointerEvents: 'none',
          }}
        >
          <RangoliMotif variant="mandala" size={230} drawOnScroll={false} rotateSpeed={58} />
        </div>

        <div className="section-container">
          <div style={{ maxWidth: '680px', marginBottom: '2rem' }}>
            <div className="contact-reveal">
              <span className="comic-stamp" style={{ background: 'var(--marigold-soft)' }}>
                Contact Us
              </span>
            </div>
            <h1
              className="contact-reveal font-display-comic"
              style={{
                fontSize: 'clamp(2.25rem, 4.4vw, 3.45rem)',
                marginTop: '0.75rem',
                lineHeight: 1.1,
              }}
            >
              Let&apos;s Build Your Business&apos;s Digital Home.
            </h1>
            <p
              className="contact-reveal"
              style={{
                marginTop: '0.7rem',
                fontSize: '1rem',
                color: 'var(--charcoal)',
                lineHeight: 1.65,
              }}
            >
              Select your requirements below and share your contact information—we build tailored websites for every small local business.
            </p>
          </div>

          <div className="grid-2" style={{ alignItems: 'start' }}>
            {/* LEFT: WhatsApp CTA, Phone/Email, Location & Social Placeholders */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              <div
                className="contact-reveal comic-panel halftone-dots"
                style={{
                  padding: '1.15rem',
                  background: 'rgba(255, 249, 235, 0.78)',
                  backdropFilter: 'blur(3px)',
                  boxShadow: 'var(--shadow-comic-sage)',
                  display: 'grid',
                  gap: '0.65rem',
                }}
              >
                <h2 className="font-label-comic" style={{ fontSize: '1.02rem', fontWeight: 800 }}>
                  WhatsApp Direct Enquiry
                </h2>
                <p style={{ fontSize: '0.86rem', color: 'var(--charcoal)' }}>
                  {placeholders.whatsapp}
                </p>
                <button
                  type="button"
                  onClick={handleWhatsAppClick}
                  data-comic-interactive="true"
                  className="comic-btn-secondary"
                  style={{ width: 'fit-content', background: 'var(--mint)', padding: '0.7rem 1.25rem', fontSize: '0.88rem' }}
                >
                  Chat on WhatsApp
                </button>
                {whatsappNotice && (
                  <p
                    role="status"
                    style={{
                      fontSize: '0.82rem',
                      background: 'var(--paper)',
                      border: '1.8px solid var(--ink)',
                      borderRadius: '10px',
                      padding: '0.5rem 0.7rem',
                    }}
                  >
                    {whatsappNotice}
                  </p>
                )}
              </div>

              <div
                className="contact-reveal comic-panel"
                style={{
                  padding: '1.2rem',
                  background: 'rgba(255, 249, 235, 0.78)',
                  backdropFilter: 'blur(3px)',
                  display: 'grid',
                  gap: '0.9rem',
                }}
              >
                <h2 className="font-label-comic" style={{ fontSize: '1.04rem', fontWeight: 800 }}>
                  Business Contact Information
                </h2>

                <div style={{ display: 'grid', gap: '0.7rem', fontSize: '0.9rem' }}>
                  <div>
                    <strong className="font-label-comic" style={{ display: 'block', fontSize: '0.74rem', textTransform: 'uppercase', color: '#C45740' }}>
                      Phone
                    </strong>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                      {(placeholders.phones || ['8010195792', '8793818185']).map((num) => (
                        <a
                          key={num}
                          href={`tel:${num}`}
                          style={{ fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: '3px' }}
                        >
                          {num}
                        </a>
                      ))}
                    </div>
                  </div>

                  <div>
                    <strong className="font-label-comic" style={{ display: 'block', fontSize: '0.74rem', textTransform: 'uppercase', color: '#C45740' }}>
                      Email
                    </strong>
                    <a
                      href={`mailto:${placeholders.email || 'vridhibuild@gmail.com'}`}
                      style={{ fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: '3px' }}
                    >
                      {placeholders.email || 'vridhibuild@gmail.com'}
                    </a>
                  </div>
                </div>

                <div style={{ borderTop: '2px dashed rgba(21, 19, 17, 0.2)', paddingTop: '0.8rem' }}>
                  <p
                    className="font-label-comic"
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      marginBottom: '0.5rem',
                    }}
                  >
                    Social Media Channels
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {(placeholders.socials || []).map((soc) => (
                      <span
                        key={soc.platform}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          padding: '0.34rem 0.65rem',
                          borderRadius: '10px',
                          border: '1.6px solid var(--ink)',
                          background: 'var(--cream)',
                          fontSize: '0.76rem',
                          fontWeight: 600,
                        }}
                      >
                        {soc.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Express-Connected Contact Form + Requirement Builder */}
            <div
              className="contact-reveal comic-panel"
              style={{
                padding: 'clamp(1.25rem, 3vw, 2rem)',
                background: 'rgba(255, 249, 235, 0.88)',
                backdropFilter: 'blur(4px)',
                boxShadow: 'var(--shadow-comic-coral)',
              }}
            >
              {submittedRecord ? (
                <div style={{ textAlign: 'center', padding: '1.4rem 0.5rem', display: 'grid', gap: '0.9rem' }}>
                  <span className="comic-stamp" style={{ margin: '0 auto', background: 'var(--marigold-soft)' }}>
                    Confirmed · Ref {submittedRecord.referenceId}
                  </span>
                  <h2 className="font-display-comic" style={{ fontSize: '1.9rem' }}>
                    Thank You, {submittedRecord.name}!
                  </h2>
                  <p style={{ fontSize: '0.95rem', color: 'var(--charcoal)', lineHeight: 1.6 }}>
                    Your requirements for <strong>{submittedRecord.businessName}</strong> ({submittedRecord.serviceRequired}) have been saved successfully.
                  </p>
                  {submittedRecord.selectedFeatures?.length > 0 && (
                    <p style={{ fontSize: '0.82rem', color: 'var(--umber)' }}>
                      Selected features: {submittedRecord.selectedFeatures.join(', ')}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={handleReset}
                    className="comic-btn-secondary"
                    style={{ margin: '0.4rem auto 0' }}
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate style={{ display: 'grid', gap: '0.9rem' }}>
                  <div style={{ borderBottom: '2px solid var(--ink)', paddingBottom: '0.6rem' }}>
                    <h2 className="font-display-comic" style={{ fontSize: '1.75rem' }}>
                      Share Your Requirements
                    </h2>
                    <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginTop: '0.15rem' }}>
                      Fields marked with * are required.
                    </p>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      style={{
                        padding: '0.7rem 0.85rem',
                        borderRadius: '12px',
                        border: '2px solid var(--ink)',
                        background: 'var(--coral-soft)',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                      }}
                    >
                      {submitError}
                    </div>
                  )}

                  {/* Interactive Requirement Builder: Business Category & Project Status */}
                  <div>
                    <span className="font-label-comic" style={{ display: 'block', fontSize: '0.76rem', fontWeight: 800, marginBottom: '0.35rem' }}>
                      Business Category
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {BUSINESS_CATEGORIES.map((cat) => {
                        const active = form.businessCategory === cat;
                        return (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => updateField('businessCategory', cat)}
                            className="font-label-comic"
                            style={{
                              padding: '0.28rem 0.65rem',
                              borderRadius: '9999px',
                              border: '1.6px solid var(--ink)',
                              background: active ? 'var(--marigold)' : 'var(--cream)',
                              fontSize: '0.74rem',
                              fontWeight: 800,
                              cursor: 'pointer',
                            }}
                          >
                            {cat}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="font-label-comic" style={{ display: 'block', fontSize: '0.76rem', fontWeight: 800, marginBottom: '0.35rem' }}>
                      Needed Features
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {REQUIREMENT_FEATURES.map((feat) => {
                        const active = form.selectedFeatures.includes(feat);
                        return (
                          <button
                            key={feat}
                            type="button"
                            onClick={() => toggleFeature(feat)}
                            className="font-label-comic"
                            style={{
                              padding: '0.28rem 0.65rem',
                              borderRadius: '9999px',
                              border: '1.6px solid var(--ink)',
                              background: active ? 'var(--coral)' : 'var(--cream)',
                              color: active ? 'var(--paper)' : 'var(--ink)',
                              fontSize: '0.74rem',
                              fontWeight: 800,
                              cursor: 'pointer',
                            }}
                          >
                            {feat}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="font-label-comic" style={{ display: 'block', fontSize: '0.76rem', fontWeight: 800, marginBottom: '0.35rem' }}>
                      Current Status
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                      {PROJECT_STATUSES.map((status) => {
                        const active = form.projectStatus === status;
                        return (
                          <button
                            key={status}
                            type="button"
                            onClick={() => updateField('projectStatus', status)}
                            className="font-label-comic"
                            style={{
                              padding: '0.3rem 0.72rem',
                              borderRadius: '10px',
                              border: '1.6px solid var(--ink)',
                              background: active ? 'var(--mint)' : 'var(--cream)',
                              fontSize: '0.75rem',
                              fontWeight: 800,
                              cursor: 'pointer',
                            }}
                          >
                            {status}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.85rem' }}>
                    <div>
                      <label htmlFor="dc-name" className="font-label-comic" style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, marginBottom: '0.3rem' }}>
                        Name *
                      </label>
                      <input
                        id="dc-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        placeholder="Your full name"
                        style={inputStyle(errors.name)}
                      />
                      {errors.name && <p style={errorTextStyle}>{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="dc-business" className="font-label-comic" style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, marginBottom: '0.3rem' }}>
                        Business Name *
                      </label>
                      <input
                        id="dc-business"
                        type="text"
                        required
                        value={form.businessName}
                        onChange={(e) => updateField('businessName', e.target.value)}
                        placeholder="Your shop, salon, clinic, or business"
                        style={inputStyle(errors.businessName)}
                      />
                      {errors.businessName && <p style={errorTextStyle}>{errors.businessName}</p>}
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.85rem' }}>
                    <div>
                      <label htmlFor="dc-phone" className="font-label-comic" style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, marginBottom: '0.3rem' }}>
                        Phone Number *
                      </label>
                      <input
                        id="dc-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="e.g., +91 98XXXXXXXX"
                        style={inputStyle(errors.phone)}
                      />
                      {errors.phone && <p style={errorTextStyle}>{errors.phone}</p>}
                    </div>

                    <div>
                      <label htmlFor="dc-email" className="font-label-comic" style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, marginBottom: '0.3rem' }}>
                        Email Address *
                      </label>
                      <input
                        id="dc-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="owner@yourbusiness.com"
                        style={inputStyle(errors.email)}
                      />
                      {errors.email && <p style={errorTextStyle}>{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="dc-service" className="font-label-comic" style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, marginBottom: '0.3rem' }}>
                      Primary Service *
                    </label>
                    <select
                      id="dc-service"
                      value={form.serviceRequired}
                      onChange={(e) => updateField('serviceRequired', e.target.value)}
                      style={inputStyle(errors.serviceRequired)}
                    >
                      {services.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                      <option value="Complete Business Website Package">
                        Complete Business Website Package
                      </option>
                    </select>
                    {errors.serviceRequired && <p style={errorTextStyle}>{errors.serviceRequired}</p>}
                  </div>

                  <div>
                    <label htmlFor="dc-message" className="font-label-comic" style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, marginBottom: '0.3rem' }}>
                      Message
                    </label>
                    <textarea
                      id="dc-message"
                      rows={3}
                      value={form.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      placeholder="Share any specific goals, timeline, or ideas..."
                      style={{ ...inputStyle(errors.message), resize: 'vertical' }}
                    />
                    {errors.message && <p style={errorTextStyle}>{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    data-comic-interactive="true"
                    className="comic-btn-primary"
                    style={{ width: '100%', opacity: submitting ? 0.65 : 1 }}
                  >
                    {submitting ? 'Submitting Enquiry...' : 'Submit Requirements'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection
        title="Want to Review Our Complete Services?"
        subtitle="Explore how we build websites, digital catalogs, QR access, and Google visibility for small businesses."
        primaryLabel="Explore Services on Home"
        primaryTo="/#services"
        secondaryLabel="Back to Home"
        secondaryTo="/"
      />
    </div>
  );
}

function inputStyle(hasError) {
  return {
    width: '100%',
    padding: '0.72rem 0.88rem',
    borderRadius: '12px',
    border: `2px solid ${hasError ? '#C45740' : '#151311'}`,
    background: 'var(--cream)',
    color: 'var(--ink)',
    fontSize: '0.9rem',
  };
}

const errorTextStyle = {
  color: '#C45740',
  fontSize: '0.76rem',
  fontWeight: 700,
  marginTop: '0.28rem',
};
