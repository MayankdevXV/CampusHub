import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  Globe,
  LayoutDashboard,
  LayoutTemplate,
  LogOut,
  Settings,
  Wrench,
  X,
} from 'lucide-react'
import { BrandLogo } from '../../../components/ui/BrandLogo'
import type { DashboardNavId, DashboardNavItem } from '../../../types/dashboard'
import { dashboardNavItems } from '../data/dashboardData'

interface DashboardSidebarProps {
  activeNav: DashboardNavId
  bookmarkCount: number
  mobileOpen: boolean
  onCloseMobile: () => void
  onSelectNav: (id: DashboardNavId) => void
  onLogout: () => void
  onBackHome: () => void
}

const navIconMap: Record<DashboardNavItem['iconName'], typeof LayoutDashboard> = {
  LayoutDashboard,
  BookOpen,
  LayoutTemplate,
  Wrench,
  Globe,
  Bookmark,
  Settings,
}

export function DashboardSidebar({
  activeNav,
  bookmarkCount,
  mobileOpen,
  onCloseMobile,
  onSelectNav,
  onLogout,
  onBackHome,
}: DashboardSidebarProps) {
  const handleSelect = (id: DashboardNavId) => {
    onSelectNav(id)
    onCloseMobile()
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[var(--surface-card)]">
      {/* Brand header */}
      <div className="flex h-16 items-center justify-between border-b border-[var(--surface-border)] px-5">
        <button
          type="button"
          onClick={() => {
            onCloseMobile()
            onBackHome()
          }}
          className="cursor-pointer rounded-lg text-left focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:outline-none"
          aria-label="CampusHub — back to homepage"
          title="Back to CampusHub homepage"
        >
          <BrandLogo size="md" />
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close sidebar"
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--surface-border)] text-[var(--text-muted)] transition hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)] lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Navigation items */}
      <nav aria-label="Dashboard navigation" className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {dashboardNavItems.map((item) => {
          const Icon = navIconMap[item.iconName]
          const isActive = activeNav === item.id

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex w-full cursor-pointer items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                isActive
                  ? 'bg-brand-purple text-white shadow-sm shadow-brand-purple/25'
                  : 'text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </span>
              {item.id === 'bookmarks' && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-[var(--surface-muted)] text-[var(--text-muted)]'
                  }`}
                >
                  {bookmarkCount}
                </span>
              )}
            </button>
          )
        })}
      </nav>

      {/* Footer actions */}
      <div className="space-y-1.5 border-t border-[var(--surface-border)] p-3">
        <button
          type="button"
          onClick={() => {
            onCloseMobile()
            onBackHome()
          }}
          className="flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-medium text-[var(--text-muted)] transition hover:bg-[var(--surface-muted)] hover:text-brand-blue dark:hover:text-blue-300"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" />
          <span>Public Homepage</span>
        </button>

        <button
          type="button"
          onClick={() => {
            onCloseMobile()
            onLogout()
          }}
          className="flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-medium text-rose-600 transition hover:bg-brand-coral/12 dark:text-rose-400"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop persistent left sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-[var(--surface-border)] lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Dashboard menu"
        >
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 h-full w-72 max-w-[82vw] border-r border-[var(--surface-border)] shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  )
}
