import type { ReactNode } from 'react'
import { ArrowLeft, Moon, Sun } from 'lucide-react'
import { BrandLogo } from '../../../components/ui/BrandLogo'
import { useTheme } from '../../../hooks/useTheme'

interface AuthLayoutProps {
  title: string
  subtitle: string
  onBackHome: () => void
  children: ReactNode
}

export function AuthLayout({
  title,
  subtitle,
  onBackHome,
  children,
}: AuthLayoutProps) {
  const { isDark, toggleTheme } = useTheme()

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[var(--surface-bg)] text-[var(--text-primary)]">
      {/* Subtle brand color washes matching the homepage hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-purple/18 via-brand-blue/14 to-brand-coral/15 blur-3xl dark:from-brand-purple/25 dark:via-brand-blue/20 dark:to-brand-coral/15"
      />

      {/* Top minimal bar */}
      <header className="relative z-10 border-b border-[var(--surface-border)] bg-[var(--nav-bg)] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="cursor-pointer rounded-lg focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:outline-none"
            aria-label="CampusHub — back to homepage"
          >
            <BrandLogo size="md" />
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-primary)] transition hover:border-brand-purple/45 hover:text-brand-purple dark:hover:text-violet-300"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] px-4 text-sm font-medium text-[var(--text-primary)] transition hover:border-brand-purple/45 hover:text-brand-purple dark:hover:text-violet-300"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back to Home</span>
              <span className="sm:hidden">Home</span>
            </button>
          </div>
        </div>
      </header>

      {/* Centered rounded auth card */}
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-10 sm:px-6">
        <div className="w-full max-w-md rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface-card)] p-6 shadow-xl shadow-slate-900/5 sm:p-8 dark:shadow-black/30">
          <div className="mb-6 text-center">
            <BrandLogo size="md" />
            <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
              {title}
            </h1>
            <p className="mt-1.5 text-sm text-[var(--text-muted)]">{subtitle}</p>
          </div>

          {children}
        </div>
      </main>

      <footer className="relative z-10 px-4 py-4 text-center text-xs text-[var(--text-muted)]">
        CampusHub · Your Campus. Your Resources. Your Future.
      </footer>
    </div>
  )
}
