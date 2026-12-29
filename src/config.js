/**
 * Central application configuration.
 * Change BRAND_NAME here once — every section and component reads this constant.
 */
export const BRAND_NAME = 'SyndicApp';

export const SLOGAN = 'Simplify. Digitalize. Manage.';

export const FOUNDER_INFO = {
  name: 'Sohaib Fettah and Yassine Rhamady',
  role: 'Full Stack Developers',
  school: 'EMSI Moulay Youssef',
  supervisor: 'Fatine Ouhtita',
  presentationContext: 'English class project - December 2026',
};

export const LINKS = {
  demoUrl: 'https://syndic-app-alpha.vercel.app/',
  appUrlDisplay: 'https://syndic-app-alpha.vercel.app',
  email: 'SyndicApp@gmail.com',
  website: 'https://syndic-app-alpha.vercel.app/',
};

/**
 * Ordered list of the presentation slides / page sections.
 * Used by the Navbar, PresenterMode, and active-section tracker.
 */
export const SECTIONS = [
  { id: 'hero', label: 'Home', theme: 'dark' },
  { id: 'sommaire', label: 'Contents', theme: 'light' },
  { id: 'problem-solution', label: 'Problem', theme: 'light' },
  { id: 'logo-slogan', label: 'Brand', theme: 'dark' },
  { id: 'swot', label: 'SWOT', theme: 'dark' },
  { id: 'marketing-mix', label: '4 Ps', theme: 'light' },
  { id: 'competitors', label: 'Competitors', theme: 'light' },
  { id: 'prototype', label: 'Prototype', theme: 'dark' },
  { id: 'innovation', label: 'Innovation', theme: 'dark' },
  { id: 'recommendation', label: 'Roadmap', theme: 'light' },
  { id: 'conclusion', label: 'Q&A', theme: 'dark' },
  { id: 'closing', label: 'End', theme: 'dark' },
];

export const MOTION_EASE = [0.22, 1, 0.36, 1];
