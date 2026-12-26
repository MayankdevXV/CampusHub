import type { AccentTone } from './homepage'

export type DashboardNavId =
  | 'dashboard'
  | 'study-materials'
  | 'templates'
  | 'student-tools'
  | 'useful-websites'
  | 'bookmarks'
  | 'settings'

export interface DashboardNavItem {
  id: DashboardNavId
  label: string
  iconName:
    | 'LayoutDashboard'
    | 'BookOpen'
    | 'LayoutTemplate'
    | 'Wrench'
    | 'Globe'
    | 'Bookmark'
    | 'Settings'
}

export interface OverviewStatItem {
  id: 'saved' | 'recent' | 'templates' | 'completed'
  label: string
  value: number
  helper: string
  tone: AccentTone
  iconName: 'BookmarkCheck' | 'Clock' | 'LayoutTemplate' | 'CheckCircle2'
  targetNav: DashboardNavId
}

export interface DashboardResourceItem {
  id: string
  title: string
  categoryLabel: string
  categoryKey: Exclude<DashboardNavId, 'dashboard' | 'bookmarks' | 'settings'>
  description: string
  meta: string
  tone: AccentTone
  iconName:
    | 'FileText'
    | 'Calculator'
    | 'Compass'
    | 'Code2'
    | 'Sigma'
    | 'LayoutTemplate'
    | 'Briefcase'
    | 'Sparkles'
  isTemplate?: boolean
  samplePriceInr?: number
  highlights: string[]
}

export interface QuickAccessItem {
  id: Exclude<DashboardNavId, 'dashboard' | 'bookmarks' | 'settings'>
  title: string
  subtitle: string
  tone: AccentTone
  iconName: 'BookOpen' | 'LayoutTemplate' | 'Wrench' | 'Globe'
}

export interface DashboardNotification {
  id: string
  title: string
  message: string
  time: string
  unread: boolean
}
