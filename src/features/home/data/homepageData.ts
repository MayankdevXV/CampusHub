import type {
  AccentTone,
  BenefitItem,
  CategoryItem,
  InfoModalKey,
  ResourceItem,
  TemplateItem,
} from '../../../types/homepage'

/**
 * Reusable Tailwind color classes for our approved palette accents.
 * Keeps colors consistent and readable in both light and dark themes.
 */
export const toneStyles: Record<
  AccentTone,
  { iconBox: string; badge: string; borderHover: string; softBg: string }
> = {
  purple: {
    iconBox: 'bg-brand-purple/12 text-brand-purple dark:bg-brand-purple/20 dark:text-violet-300',
    badge: 'bg-brand-purple/10 text-brand-purple dark:bg-brand-purple/20 dark:text-violet-300',
    borderHover: 'hover:border-brand-purple/40',
    softBg: 'from-brand-purple/10 to-brand-blue/5',
  },
  blue: {
    iconBox: 'bg-brand-blue/12 text-brand-blue dark:bg-brand-blue/20 dark:text-blue-300',
    badge: 'bg-brand-blue/10 text-brand-blue dark:bg-brand-blue/20 dark:text-blue-300',
    borderHover: 'hover:border-brand-blue/40',
    softBg: 'from-brand-blue/10 to-cyan-500/5',
  },
  coral: {
    iconBox: 'bg-brand-coral/15 text-rose-600 dark:bg-brand-coral/20 dark:text-rose-300',
    badge: 'bg-brand-coral/15 text-rose-700 dark:bg-brand-coral/20 dark:text-rose-300',
    borderHover: 'hover:border-brand-coral/50',
    softBg: 'from-brand-coral/12 to-orange-400/5',
  },
  emerald: {
    iconBox: 'bg-emerald-500/12 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
    badge: 'bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
    borderHover: 'hover:border-emerald-500/40',
    softBg: 'from-emerald-500/10 to-teal-500/5',
  },
  amber: {
    iconBox: 'bg-amber-500/14 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
    badge: 'bg-amber-500/12 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
    borderHover: 'hover:border-amber-500/40',
    softBg: 'from-amber-500/10 to-orange-500/5',
  },
  indigo: {
    iconBox: 'bg-indigo-500/12 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300',
    badge: 'bg-indigo-500/10 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300',
    borderHover: 'hover:border-indigo-500/40',
    softBg: 'from-indigo-500/10 to-brand-purple/5',
  },
}

/**
 * Demonstration categories matching the CampusHub roadmap.
 * Counts are sample preview labels until live database data is connected.
 */
export const categoriesData: CategoryItem[] = [
  {
    id: 'study-materials',
    title: 'Study Materials',
    description:
      'Organized lecture notes, formula sheets, syllabus guides, and exam revision packs by course and subject.',
    itemCountLabel: 'Demo · Notes & Guides',
    tone: 'purple',
    iconName: 'BookOpen',
    targetSection: '#resources',
    featured: true,
  },
  {
    id: 'templates',
    title: 'Templates',
    description:
      'Original CampusHub reports, presentations, lab records, and resumes with optional customization requests.',
    itemCountLabel: 'Demo · CampusHub Originals',
    tone: 'blue',
    iconName: 'LayoutTemplate',
    targetSection: '#templates',
    featured: true,
  },
  {
    id: 'student-tools',
    title: 'Student Tools',
    description: 'Simple calculators, planners, and quick productivity utilities.',
    itemCountLabel: 'Demo · Utilities',
    tone: 'coral',
    iconName: 'Wrench',
    targetSection: '#resources',
  },
  {
    id: 'useful-websites',
    title: 'Useful Websites',
    description: 'Curated free learning portals, labs, and study references.',
    itemCountLabel: 'Demo · Curated Links',
    tone: 'emerald',
    iconName: 'Globe',
    targetSection: '#resources',
  },
  {
    id: 'projects',
    title: 'Projects',
    description: 'Starter structures, documentation outlines, and viva prep guides.',
    itemCountLabel: 'Demo · Academic Projects',
    tone: 'amber',
    iconName: 'FolderKanban',
    targetSection: '#resources',
  },
  {
    id: 'career-resources',
    title: 'Career Resources',
    description: 'Placement checklists, interview basics, and resume guidance.',
    itemCountLabel: 'Demo · Internships & Jobs',
    tone: 'indigo',
    iconName: 'Briefcase',
    targetSection: '#resources',
  },
]

/**
 * Sample featured resources (demonstration data only).
 */
export const featuredResourcesData: ResourceItem[] = [
  {
    id: 'res-dsa-notes',
    title: 'Data Structures Quick Revision Notes',
    category: 'study-materials',
    categoryLabel: 'Study Materials',
    description:
      'Clean unit-wise summary covering arrays, linked lists, trees, graphs, and common time complexities for semester exams.',
    format: 'PDF Guide',
    level: 'Undergraduate · CS / IT',
    tone: 'purple',
    iconName: 'FileText',
    highlights: [
      'Concise bullet-point explanations for fast pre-exam review',
      'Comparison tables for sorting and searching algorithms',
      'Sample viva questions included at the end of each unit',
    ],
  },
  {
    id: 'res-cgpa-tool',
    title: 'CGPA & SGPA Percentage Calculator',
    category: 'student-tools',
    categoryLabel: 'Student Tools',
    description:
      'Planned interactive calculator to estimate semester GPA, cumulative score, and credit-weighted averages in seconds.',
    format: 'Web Tool',
    level: 'All Disciplines',
    tone: 'coral',
    iconName: 'Calculator',
    highlights: [
      'Supports 10-point Indian university grading scales',
      'Easy subject-by-subject credit entry layout',
      'Instant summary preview without needing to sign in',
    ],
  },
  {
    id: 'res-learning-portals',
    title: 'Free Indian & Global Learning Portals',
    category: 'useful-websites',
    categoryLabel: 'Useful Websites',
    description:
      'Curated directory highlighting reliable platforms like NPTEL, SWAYAM, and open-access academic libraries.',
    format: 'Directory',
    level: 'All Students',
    tone: 'emerald',
    iconName: 'Compass',
    highlights: [
      'Handpicked legitimate educational platforms',
      'Organized by subject area and difficulty level',
      'Short descriptions explaining when each site helps most',
    ],
  },
  {
    id: 'res-mini-project',
    title: 'Final & Mini-Project Documentation Guide',
    category: 'projects',
    categoryLabel: 'Projects',
    description:
      'Step-by-step outline for structuring problem statements, literature reviews, diagrams, testing results, and conclusions.',
    format: 'Checklist',
    level: 'Engineering & Science',
    tone: 'amber',
    iconName: 'Code2',
    highlights: [
      'Clear chapter-by-chapter report flow',
      'Tips for formatting citations, tables, and captions',
      'Common review mistakes to avoid before submission',
    ],
  },
  {
    id: 'res-placement-prep',
    title: 'Campus Placement Readiness Checklist',
    category: 'career-resources',
    categoryLabel: 'Career Resources',
    description:
      'Practical tracker covering resume formatting, aptitude practice, core subjects, and HR interview preparation.',
    format: 'Checklist',
    level: 'Final Year & Pre-Final',
    tone: 'indigo',
    iconName: 'CheckSquare',
    highlights: [
      'Week-by-week preparation milestones for placements',
      'ATS-friendly resume dos and don’ts for freshers',
      'Quick prompts for explaining academic projects clearly',
    ],
  },
  {
    id: 'res-eng-maths',
    title: 'Applied Mathematics Formula Sheet',
    category: 'study-materials',
    categoryLabel: 'Study Materials',
    description:
      'Compact reference sheet for calculus, matrices, differential equations, and probability distributions.',
    format: 'PDF Sheet',
    level: '1st & 2nd Year',
    tone: 'blue',
    iconName: 'Sigma',
    highlights: [
      'Grouped by exam module for easy lookup',
      'Readable typography designed for phone or print',
      'Includes key identities and standard transforms',
    ],
  },
]

/**
 * Sample CampusHub digital templates (demonstration data & sample INR pricing).
 * Sold directly by CampusHub with optional customization support.
 */
export const featuredTemplatesData: TemplateItem[] = [
  {
    id: 'tpl-project-report',
    title: 'Academic Project Report Template',
    categoryLabel: 'Reports & Thesis',
    description:
      'Structured university-ready layout with title page, certificate format, table of contents, figure lists, and clean chapter styling.',
    priceInr: 149,
    originalPriceInr: 249,
    format: 'DOCX · PDF Guide',
    customizationAvailable: true,
    customizationNote: 'Can be formatted to match your college guideline and margin rules.',
    previewVariant: 'report',
    tone: 'purple',
    includes: [
      'Cover page, declaration, and acknowledgement templates',
      'Auto-updating Table of Contents and List of Figures',
      'Consistent heading hierarchy and clean reference section',
    ],
  },
  {
    id: 'tpl-resume-pack',
    title: 'ATS-Friendly Student Resume Pack',
    categoryLabel: 'Career & Placement',
    description:
      'Modern single-page resume designs tailored for internships, fresher placements, and academic applications without clutter.',
    priceInr: 99,
    originalPriceInr: 179,
    format: 'DOCX · Editable',
    customizationAvailable: true,
    customizationNote: 'Custom layout adjustments available for specific roles or streams.',
    previewVariant: 'resume',
    tone: 'blue',
    includes: [
      'Two clean ATS-friendly single-page fresher layouts',
      'Pre-written section guidance for projects and skills',
      'Matching simple cover letter template',
    ],
  },
  {
    id: 'tpl-seminar-deck',
    title: 'Seminar & Viva Presentation Deck',
    categoryLabel: 'Presentations',
    description:
      'Balanced, easy-to-edit slide deck built for project reviews, technical seminars, medical case presentations, and workshops.',
    priceInr: 199,
    originalPriceInr: 299,
    format: 'PPTX · 24 Slides',
    customizationAvailable: true,
    customizationNote: 'Theme colors and slide structure can be tailored on request.',
    previewVariant: 'slides',
    tone: 'coral',
    includes: [
      '24 modular slides including charts, timelines, and comparisons',
      'Light background options built for classroom projectors',
      'Quick speaker-notes layout for smoother viva delivery',
    ],
  },
  {
    id: 'tpl-lab-record',
    title: 'Lab Record & Assignment Bundle',
    categoryLabel: 'Coursework',
    description:
      'Neat printable and editable layouts for practical records, experiment observations, assignment covers, and index tables.',
    priceInr: 129,
    format: 'DOCX · Printable',
    customizationAvailable: true,
    customizationNote: 'Institution header and subject index can be customized.',
    previewVariant: 'lab',
    tone: 'emerald',
    includes: [
      'Experiment sheet with aim, apparatus, table, and result blocks',
      'Clean assignment cover pages for multiple departments',
      'Semester index sheet with signature and date columns',
    ],
  },
]

export const benefitsData: BenefitItem[] = [
  {
    id: 'ben-centralized',
    title: 'Everything in One Place',
    description:
      'Stop jumping between messy folders, random links, and group chats to find notes, tools, and study portals.',
    tone: 'purple',
    iconName: 'Layers',
  },
  {
    id: 'ben-originals',
    title: 'Original CampusHub Templates',
    description:
      'Clean, student-focused templates created directly by CampusHub to save hours on formatting documents and slides.',
    tone: 'blue',
    iconName: 'Sparkles',
  },
  {
    id: 'ben-custom',
    title: 'Customization Available',
    description:
      'Need your university format or custom layout? Request tailored edits directly alongside our template offerings.',
    tone: 'coral',
    iconName: 'SlidersHorizontal',
  },
  {
    id: 'ben-responsive',
    title: 'Mobile-First & Simple',
    description:
      'Designed to stay fast, readable, and easy to navigate whether you study on a phone, tablet, or laptop.',
    tone: 'emerald',
    iconName: 'Smartphone',
  },
]

export const infoModalContent: Record<
  InfoModalKey,
  { title: string; subtitle: string; body: string[]; note: string }
> = {
  about: {
    title: 'About CampusHub',
    subtitle: 'Your Campus. Your Resources. Your Future.',
    body: [
      'CampusHub is a student productivity, learning, and digital template platform built for college students across India — spanning undergraduate, postgraduate, engineering, medical, allied-health, and other academic streams.',
      'Our goal is to keep study materials, original document templates, handy academic tools, and curated educational websites together in one clean, beginner-friendly workspace.',
    ],
    note: 'Current status: Public homepage preview using demonstration data. Backend services and live pages will be added in upcoming milestones.',
  },
  contact: {
    title: 'Contact CampusHub',
    subtitle: 'Questions, template customization requests, or feedback',
    body: [
      'A working contact form and customization request workflow will be connected when the backend is integrated.',
      'Planned support email placeholder: hello@campushub.example (demonstration address only — not active yet).',
    ],
    note: 'No messages are submitted from this preview page.',
  },
  privacy: {
    title: 'Privacy Policy (Preview Summary)',
    subtitle: 'Simple, student-first data protection principles',
    body: [
      'When CampusHub launches user accounts and orders, personal information will be collected only as needed to manage profiles, bookmarks, orders, and template delivery.',
      'Online payments will be handled through a trusted payment gateway — CampusHub will never store card details directly.',
    ],
    note: 'This public homepage stores only your light/dark theme preference locally in your browser. No account or analytics data is collected yet.',
  },
  terms: {
    title: 'Terms of Use (Preview Summary)',
    subtitle: 'Guidelines for resources and digital templates',
    body: [
      'Academic resources listed on CampusHub are intended to be copyright-compliant and helpful for personal learning.',
      'Original CampusHub templates are licensed for personal academic and career use and may not be redistributed or resold without permission.',
    ],
    note: 'Full legal terms and refund/customization policies will be finalized prior to public beta launch.',
  },
}
