export type CategoryId =
  | 'study-materials'
  | 'templates'
  | 'student-tools'
  | 'useful-websites'
  | 'projects'
  | 'career-resources'

export type ResourceFilter = 'all' | Exclude<CategoryId, 'templates'>

export type AccentTone = 'purple' | 'blue' | 'coral' | 'emerald' | 'amber' | 'indigo'

export type InfoModalKey = 'about' | 'contact' | 'privacy' | 'terms'

export type AuthMode = 'login' | 'signup'

export interface NavItem {
  label: string
  href: string
  filter?: ResourceFilter
}

export interface CategoryItem {
  id: CategoryId
  title: string
  description: string
  itemCountLabel: string
  tone: AccentTone
  iconName: 'BookOpen' | 'LayoutTemplate' | 'Wrench' | 'Globe' | 'FolderKanban' | 'Briefcase'
  targetSection: string
  featured?: boolean
}

export interface ResourceItem {
  id: string
  title: string
  category: Exclude<CategoryId, 'templates'>
  categoryLabel: string
  description: string
  format: string
  level: string
  tone: AccentTone
  iconName: 'FileText' | 'Calculator' | 'Compass' | 'Code2' | 'CheckSquare' | 'Sigma'
  highlights: string[]
}

export interface TemplateItem {
  id: string
  title: string
  categoryLabel: string
  description: string
  priceInr: number
  originalPriceInr?: number
  format: string
  customizationAvailable: boolean
  customizationNote: string
  previewVariant: 'report' | 'resume' | 'slides' | 'lab'
  tone: AccentTone
  includes: string[]
}

export interface BenefitItem {
  id: string
  title: string
  description: string
  tone: AccentTone
  iconName: 'Layers' | 'Sparkles' | 'SlidersHorizontal' | 'Smartphone'
}
