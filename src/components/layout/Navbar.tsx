import { useState } from 'react'
import { LayoutDashboard, Menu, Moon, Sun, X } from 'lucide-react'
import { siteConfig } from '../../config/site'
import type { AuthMode, NavItem } from '../../types/homepage'
import { BrandLogo } from '../ui/BrandLogo'
import { Button } from '../ui/Button'

interface NavbarProps {
  isDark: boolean
  onToggleTheme: () => void
  onNavigate: (item: NavItem) => void
  onOpenAuth: (mode: AuthMode) => void
  onOpenDashboard?: () => void
}

export function Navbar({
  isDark,
  onToggleTheme,
  onNavigate,
  onOpenAuth,
  onOpenDashboard,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleNavClick = (item: NavItem) => {
    setMobileMenuOpen(false)
    onNavigate(item)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--surface-border)] bg-[var(--nav-bg)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: CampusHub text wordmark */}
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault()
            handleNavClick(siteConfig.navItems[0])
          }}
          className="rounded-lg focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:outline-none"
          aria-label="CampusHub home"
        >
          <BrandLogo size="md" />
        </a>

        {/* Center: Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {siteConfig.navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(event) => {
                event.preventDefault()
                handleNavClick(item)
              }}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-[var(--text-muted)] transition hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Theme toggle + Auth actions (desktop) */}
        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-primary)] transition hover:border-brand-purple/45 hover:text-brand-purple dark:hover:text-violet-300"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {onOpenDashboard && (
            <Button
              variant="outline"
              size="sm"
              onClick={onOpenDashboard}
              className="hidden xl:inline-flex"
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              Dashboard
            </Button>
          )}

          <Button variant="ghost" size="sm" onClick={() => onOpenAuth('login')}>
            Login
          </Button>
          <Button variant="primary" size="sm" onClick={() => onOpenAuth('signup')}>
            Sign Up
          </Button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-primary)]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-primary)]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      {mobileMenuOpen && (
        <div className="border-t border-[var(--surface-border)] bg-[var(--surface-card)] px-4 pt-3 pb-5 shadow-lg lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {siteConfig.navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(event) => {
                  event.preventDefault()
                  handleNavClick(item)
                }}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition hover:bg-[var(--surface-muted)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {onOpenDashboard && (
            <Button
              variant="outline"
              size="md"
              className="mt-3 w-full"
              onClick={() => {
                setMobileMenuOpen(false)
                onOpenDashboard()
              }}
            >
              <LayoutDashboard className="h-4 w-4" />
              Preview Student Dashboard
            </Button>
          )}

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[var(--surface-border)] pt-4">
            <Button
              variant="outline"
              size="md"
              className="w-full"
              onClick={() => {
                setMobileMenuOpen(false)
                onOpenAuth('login')
              }}
            >
              Login
            </Button>
            <Button
              variant="primary"
              size="md"
              className="w-full"
              onClick={() => {
                setMobileMenuOpen(false)
                onOpenAuth('signup')
              }}
            >
              Sign Up
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
