import { useEffect, useRef, useState } from 'react'
import { Bell, Menu, Moon, Search, Sun, X } from 'lucide-react'
import type { DashboardNavId, DashboardNotification } from '../../../types/dashboard'

interface DashboardHeaderProps {
  activeNav: DashboardNavId
  searchQuery: string
  onSearchChange: (value: string) => void
  isDark: boolean
  onToggleTheme: () => void
  onOpenMobileMenu: () => void
  notifications: DashboardNotification[]
  onMarkAllRead: () => void
  onOpenSettings: () => void
  studentName: string
  studentInitials: string
  studentEmail?: string
}

const navTitles: Record<DashboardNavId, string> = {
  dashboard: 'Student Dashboard',
  'study-materials': 'Study Materials',
  templates: 'Templates Marketplace',
  'student-tools': 'Student Tools',
  'useful-websites': 'Useful Websites',
  bookmarks: 'My Bookmarks',
  settings: 'Settings',
}

export function DashboardHeader({
  activeNav,
  searchQuery,
  onSearchChange,
  isDark,
  onToggleTheme,
  onOpenMobileMenu,
  notifications,
  onMarkAllRead,
  onOpenSettings,
  studentName,
  studentInitials,
  studentEmail,
}: DashboardHeaderProps) {
  const [notifOpen, setNotifOpen] = useState(false)
  const notifRef = useRef<HTMLDivElement>(null)

  const unreadCount = notifications.filter((n) => n.unread).length

  useEffect(() => {
    if (!notifOpen) return
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setNotifOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [notifOpen])

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--surface-border)] bg-[var(--nav-bg)] backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile toggle + Welcome message */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open dashboard menu"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-primary)] lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="min-w-0">
            <h1 className="truncate text-base font-bold text-[var(--text-primary)] sm:text-lg">
              {navTitles[activeNav]}
            </h1>
            <p className="hidden truncate text-xs text-[var(--text-muted)] sm:block">
              Welcome back! Ready for a productive study session?
            </p>
          </div>
        </div>

        {/* Center/Right: Search + Controls + Student Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Desktop search bar */}
          <div className="relative hidden md:block">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search resources, tools..."
              aria-label="Search dashboard resources"
              className="h-10 w-56 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] pr-9 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-brand-purple/50 focus:ring-2 focus:ring-brand-purple/20 focus:outline-none lg:w-64"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 inline-flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Theme toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-primary)] transition hover:border-brand-purple/45 hover:text-brand-purple dark:hover:text-violet-300"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Notifications button + popover */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label="Notifications"
              aria-expanded={notifOpen}
              className="relative inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-primary)] transition hover:border-brand-purple/45 hover:text-brand-purple dark:hover:text-violet-300"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-brand-coral ring-2 ring-[var(--surface-card)]"
                />
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface-card)] p-4 shadow-xl">
                <div className="flex items-center justify-between border-b border-[var(--surface-border)] pb-3">
                  <div>
                    <h2 className="text-sm font-bold text-[var(--text-primary)]">
                      Notifications
                    </h2>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      Sample demo alerts
                    </p>
                  </div>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={onMarkAllRead}
                      className="cursor-pointer text-xs font-semibold text-brand-purple hover:underline dark:text-violet-300"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <ul className="mt-3 space-y-2.5">
                  {notifications.map((note) => (
                    <li
                      key={note.id}
                      className={`rounded-2xl p-3 text-left ${
                        note.unread
                          ? 'bg-brand-purple/8 dark:bg-brand-purple/15'
                          : 'bg-[var(--surface-bg)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-[var(--text-primary)]">
                          {note.title}
                        </p>
                        {note.unread && (
                          <span className="h-2 w-2 shrink-0 rounded-full bg-brand-coral" />
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                        {note.message}
                      </p>
                      <span className="mt-1.5 block text-[10px] font-medium text-[var(--text-muted)]">
                        {note.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Student profile button */}
          <button
            type="button"
            onClick={onOpenSettings}
            className="flex cursor-pointer items-center gap-2.5 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] py-1 pr-3 pl-1 transition hover:border-brand-purple/45"
            title="View student profile settings"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-purple to-brand-blue text-xs font-bold text-white">
              {studentInitials}
            </div>
            <div className="hidden max-w-[140px] text-left sm:block">
              <p className="truncate text-xs leading-tight font-semibold text-[var(--text-primary)]">
                {studentName}
              </p>
              <p className="truncate text-[10px] leading-tight text-[var(--text-muted)]">
                {studentEmail ?? 'Student Account'}
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile search bar row */}
      <div className="border-t border-[var(--surface-border)] px-4 py-2.5 md:hidden">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search resources, templates, tools..."
            aria-label="Search dashboard resources"
            className="h-10 w-full rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] pr-9 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-brand-purple/50 focus:ring-2 focus:ring-brand-purple/20 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 inline-flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[var(--text-muted)] hover:bg-[var(--surface-muted)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
