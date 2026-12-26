import type { InfoModalKey, NavItem } from '../types/homepage'

/**
 * Central brand and navigation configuration for CampusHub.
 * Update shared names, colors, and links here so changes apply everywhere.
 */
export const siteConfig = {
  name: 'CampusHub',
  tagline: 'Your Campus. Your Resources. Your Future.',
  description:
    'A centralized platform for college students to discover study materials, original digital templates, productivity tools, and useful educational websites.',
  colors: {
    primaryPurple: '#7C3AED',
    secondaryBlue: '#2563EB',
    accentCoral: '#F97373',
    background: '#F8FAFC',
  },
  navItems: [
    { label: 'Home', href: '#home' },
    { label: 'Study Materials', href: '#resources', filter: 'study-materials' },
    { label: 'Templates', href: '#templates' },
    { label: 'Student Tools', href: '#resources', filter: 'student-tools' },
    { label: 'Websites', href: '#resources', filter: 'useful-websites' },
  ] satisfies NavItem[],
  legalLinks: [
    { label: 'About', key: 'about' },
    { label: 'Contact', key: 'contact' },
    { label: 'Privacy Policy', key: 'privacy' },
    { label: 'Terms', key: 'terms' },
  ] satisfies { label: string; key: InfoModalKey }[],
  contactEmail: 'hello@campushub.example',
} as const
