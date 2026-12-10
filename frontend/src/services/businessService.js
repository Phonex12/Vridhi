import { apiRequest } from './apiClient';

/**
 * ProgBuild business & service catalog for all small local businesses
 * (mirrored cleanly and hydrated from the Express / future Python REST API).
 */
export const FALLBACK_BUSINESS_INFO = {
  name: 'ProgBuild',
  tagline: 'Every Small Business Deserves a Digital Presence.',
  heroIntro:
    'We build custom websites, digital catalogs, QR tools, and online bookings for local shops, salons, vet clinics, restaurants, and independent businesses.',
  about: {
    headline: 'Helping Local Businesses Go Digital.',
    mission:
      'We believe every local business deserves an opportunity to grow online. ProgBuild helps small business owners establish their digital identity through affordable, attractive, and easy-to-manage website solutions.',
    pillars: [
      {
        id: 'affordable',
        title: 'Affordable Digital Solutions',
        description:
          'Tailored website solutions built for independent local shops, studios, clinics, and eateries without heavy agency costs.',
      },
      {
        id: 'modern-experience',
        title: 'Modern Online Experiences',
        description:
          'Clean mobile-first layouts, digital catalogs, and smooth customer booking flows designed to build trust.',
      },
      {
        id: 'simple-management',
        title: 'Simple & Easy Management',
        description:
          'Update your services, offers, opening hours, and business details effortlessly from one clean view.',
      },
    ],
  },
  services: [
    {
      id: 'business-website',
      title: 'Custom Business Website',
      summary:
        'A warm, modern website tailored around your shop, salon, clinic, restaurant, or local service.',
      features: [
        'Custom business homepage',
        'Story & overview section',
        'Clean photo & service gallery',
        'Mobile-friendly layout',
      ],
      paletteKey: 'sage',
      interactiveType: 'website',
    },
    {
      id: 'digital-catalog',
      title: 'Digital Catalog & Menu',
      summary:
        'Organized digital listings for products, salon services, pet care, or menus—easy for customers to browse on mobile.',
      features: [
        'Organized categories',
        'Clear item descriptions',
        'Clean mobile browsing',
        'Quick updates anytime',
      ],
      paletteKey: 'coral',
      interactiveType: 'menu',
    },
    {
      id: 'online-bookings',
      title: 'Online Appointments & Bookings',
      summary:
        'Let customers request an appointment, visit, or table in seconds directly from your website.',
      features: [
        'Simple booking request form',
        'Date & time slot picker',
        'Customer details capture',
        'Instant confirmation preview',
      ],
      paletteKey: 'marigold',
      interactiveType: 'reservation',
    },
    {
      id: 'qr-code-access',
      title: 'QR Code Access',
      summary:
        'Scannable QR codes for counters, reception desks, and tables that open your live website or catalog instantly.',
      features: [
        'Custom QR code card',
        'Instant mobile access',
        'Zero reprinting on updates',
        'Works on any phone',
      ],
      paletteKey: 'gulab',
      interactiveType: 'qr',
    },
    {
      id: 'google-and-maps',
      title: 'Business Info & Google Maps',
      summary:
        'Keep your opening hours, street directions, Google visibility, and contact links accurate everywhere.',
      features: [
        'Verified street address',
        'Google Search & Maps setup',
        'Daily opening hours',
        'Phone & social links',
      ],
      paletteKey: 'turquoise',
      interactiveType: 'info',
    },
    {
      id: 'website-management',
      title: 'Website Management',
      summary:
        'Simple owner controls to refresh announcements, hours, and featured offerings whenever your business evolves.',
      features: [
        'Easy owner dashboard',
        'One-click offer toggles',
        'Photo & listing updates',
        'Ongoing customization',
      ],
      paletteKey: 'mint',
      interactiveType: 'dashboard',
    },
  ],
  howItWorks: [
    {
      step: 1,
      title: 'Contact Us',
      description:
        'Share your business name, category, and goals with our team in under two minutes.',
    },
    {
      step: 2,
      title: 'Share Business Details',
      description:
        'Send over your services or catalog items, photos, opening hours, and neighborhood address.',
    },
    {
      step: 3,
      title: 'We Build Your Website',
      description:
        'We craft a custom, mobile-ready website with your digital catalog, maps, and booking flow.',
    },
    {
      step: 4,
      title: 'Launch Online',
      description:
        'Go live on Google, Maps, and QR cards ready to share with every local customer.',
    },
  ],
  contactPlaceholders: {
    phone: import.meta.env.VITE_BUSINESS_PHONE || '[Business Phone Placeholder — Not Yet Supplied]',
    whatsapp:
      import.meta.env.VITE_WHATSAPP_NUMBER ||
      '[WhatsApp Number Placeholder — Configure via VITE_WHATSAPP_NUMBER]',
    email: import.meta.env.VITE_BUSINESS_EMAIL || '[Business Email Placeholder — Not Yet Supplied]',
    location:
      import.meta.env.VITE_BUSINESS_ADDRESS ||
      '[Business Studio Address Placeholder — Location Details Pending]',
    socials: [
      { platform: 'Instagram', label: '[Instagram Handle Placeholder]' },
      { platform: 'LinkedIn', label: '[LinkedIn Page Placeholder]' },
      { platform: 'X / Twitter', label: '[X Handle Placeholder]' },
    ],
  },
};

export async function fetchBusinessInfo() {
  try {
    const result = await apiRequest('/business-info', { method: 'GET' });
    if (result?.success && result?.data) {
      return result.data;
    }
    return FALLBACK_BUSINESS_INFO;
  } catch {
    return FALLBACK_BUSINESS_INFO;
  }
}
