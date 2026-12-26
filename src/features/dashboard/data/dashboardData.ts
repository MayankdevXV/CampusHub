import type {
  DashboardNavItem,
  DashboardNotification,
  DashboardResourceItem,
  QuickAccessItem,
} from '../../../types/dashboard'

export const dashboardNavItems: DashboardNavItem[] = [
  { id: 'dashboard', label: 'Dashboard', iconName: 'LayoutDashboard' },
  { id: 'study-materials', label: 'Study Materials', iconName: 'BookOpen' },
  { id: 'templates', label: 'Templates', iconName: 'LayoutTemplate' },
  { id: 'student-tools', label: 'Student Tools', iconName: 'Wrench' },
  { id: 'useful-websites', label: 'Useful Websites', iconName: 'Globe' },
  { id: 'bookmarks', label: 'Bookmarks', iconName: 'Bookmark' },
  { id: 'settings', label: 'Settings', iconName: 'Settings' },
]

export const baseStats = {
  savedResourcesBase: 10, // Plus live bookmarked items toggled by the student
  recentlyViewedCount: 8,
  availableTemplatesCount: 16,
  completedActivitiesCount: 5,
}

export const recentlyViewedData: DashboardResourceItem[] = [
  {
    id: 'rv-dsa-notes',
    title: 'Data Structures Quick Revision Notes',
    categoryLabel: 'Study Materials',
    categoryKey: 'study-materials',
    description:
      'Unit-wise exam summary covering arrays, stacks, queues, trees, graphs, and sorting comparisons.',
    meta: 'Viewed 2h ago · PDF Guide',
    tone: 'purple',
    iconName: 'FileText',
    highlights: [
      'Concise bullet-point notes for rapid revision',
      'Time & space complexity cheat sheet',
      'Practice viva questions per unit',
    ],
  },
  {
    id: 'rv-cgpa-calc',
    title: 'CGPA & SGPA Calculator',
    categoryLabel: 'Student Tools',
    categoryKey: 'student-tools',
    description:
      'Quickly estimate semester GPA, credit-weighted averages, and percentage conversions.',
    meta: 'Viewed yesterday · Web Tool',
    tone: 'coral',
    iconName: 'Calculator',
    highlights: [
      'Supports 10-point university grading scales',
      'Clean subject credit breakdown',
      'Demo preview — interactive tool launches soon',
    ],
  },
  {
    id: 'rv-report-tpl',
    title: 'Academic Project Report Template',
    categoryLabel: 'Templates',
    categoryKey: 'templates',
    description:
      'Structured DOCX report layout with cover page, declaration, table of contents, and reference styling.',
    meta: 'Viewed 2 days ago · DOCX',
    tone: 'blue',
    iconName: 'LayoutTemplate',
    isTemplate: true,
    samplePriceInr: 149,
    highlights: [
      'CampusHub Original template',
      'Customization available for college guidelines',
      'Auto-updating headings and table of contents',
    ],
  },
]

export const recommendedResourcesData: DashboardResourceItem[] = [
  {
    id: 'rec-eng-maths',
    title: 'Applied Mathematics Formula Sheet',
    categoryLabel: 'Study Materials',
    categoryKey: 'study-materials',
    description:
      'Handy single-sheet reference for calculus, matrices, differential equations, and probability.',
    meta: 'PDF Sheet · 1st & 2nd Year',
    tone: 'purple',
    iconName: 'Sigma',
    highlights: [
      'Organized cleanly by exam module',
      'Mobile-friendly spacing and crisp math layout',
      'Ideal for quick pre-exam lookup',
    ],
  },
  {
    id: 'rec-resume-pack',
    title: 'ATS-Friendly Student Resume Pack',
    categoryLabel: 'Templates',
    categoryKey: 'templates',
    description:
      'Clean single-page resume layouts designed for internships, campus placements, and fresher roles.',
    meta: 'DOCX · Customizable',
    tone: 'blue',
    iconName: 'LayoutTemplate',
    isTemplate: true,
    samplePriceInr: 99,
    highlights: [
      'Two recruiter-friendly fresher templates',
      'Simple project and skill highlight guidance',
      'Customization available on request',
    ],
  },
  {
    id: 'rec-portals',
    title: 'Free Indian & Global Learning Portals',
    categoryLabel: 'Useful Websites',
    categoryKey: 'useful-websites',
    description:
      'Curated list of trustworthy free learning hubs including NPTEL, SWAYAM, and open academic libraries.',
    meta: 'Curated Directory · All Streams',
    tone: 'emerald',
    iconName: 'Compass',
    highlights: [
      'Verified educational websites for college courses',
      'Grouped by subject and learning level',
      'Quick notes on what each portal offers best',
    ],
  },
  {
    id: 'rec-project-guide',
    title: 'Mini-Project Documentation Guide',
    categoryLabel: 'Study Materials',
    categoryKey: 'study-materials',
    description:
      'Step-by-step blueprint for problem statements, architecture diagrams, testing, and final viva prep.',
    meta: 'Checklist · Engineering & Science',
    tone: 'amber',
    iconName: 'Code2',
    highlights: [
      'Clear chapter-by-chapter project flow',
      'Common formatting pitfalls to avoid',
      'Helpful review checklist before submission',
    ],
  },
  {
    id: 'rec-pomodoro',
    title: 'Exam Study Planner & Focus Timer',
    categoryLabel: 'Student Tools',
    categoryKey: 'student-tools',
    description:
      'Planned productivity utility combining weekly exam timetables with simple Pomodoro study sessions.',
    meta: 'Web Tool · Productivity',
    tone: 'coral',
    iconName: 'Sparkles',
    highlights: [
      'Break subjects into manageable daily goals',
      'Distraction-free focus intervals',
      'Interactive version coming in a future update',
    ],
  },
  {
    id: 'rec-placement',
    title: 'Campus Placement Prep Checklist',
    categoryLabel: 'Useful Websites',
    categoryKey: 'useful-websites',
    description:
      'Curated preparation links and milestones covering aptitude, core concepts, and interview readiness.',
    meta: 'Guide · Pre-Final & Final Year',
    tone: 'indigo',
    iconName: 'Briefcase',
    highlights: [
      'Week-by-week preparation tracker outline',
      'Links to trusted practice resources',
      'Clear tips for explaining projects clearly',
    ],
  },
]

export const initialBookmarkedIds: string[] = ['rv-dsa-notes', 'rec-resume-pack']

export const quickAccessItems: QuickAccessItem[] = [
  {
    id: 'study-materials',
    title: 'Study Materials',
    subtitle: 'Notes, guides & formula sheets',
    tone: 'purple',
    iconName: 'BookOpen',
  },
  {
    id: 'templates',
    title: 'Templates Marketplace',
    subtitle: 'CampusHub original designs',
    tone: 'blue',
    iconName: 'LayoutTemplate',
  },
  {
    id: 'student-tools',
    title: 'Student Tools',
    subtitle: 'Calculators & study utilities',
    tone: 'coral',
    iconName: 'Wrench',
  },
  {
    id: 'useful-websites',
    title: 'Useful Websites',
    subtitle: 'Curated free learning links',
    tone: 'emerald',
    iconName: 'Globe',
  },
]

export const sampleNotifications: DashboardNotification[] = [
  {
    id: 'n1',
    title: 'Welcome to the Student Dashboard',
    message: 'This workspace uses sample preview data so you can explore the layout.',
    time: 'Just now',
    unread: true,
  },
  {
    id: 'n2',
    title: 'New template preview added',
    message: 'Academic Project Report Template is available to preview with sample pricing.',
    time: '2h ago',
    unread: true,
  },
  {
    id: 'n3',
    title: 'Bookmarks ready to test',
    message: 'Try saving or removing any resource card to see your count update live.',
    time: 'Yesterday',
    unread: false,
  },
]

export const allDashboardResources: DashboardResourceItem[] = [
  ...recentlyViewedData,
  ...recommendedResourcesData,
]
