import { AlertCircle, Info, Loader2, LogOut, Moon, Sun } from 'lucide-react'
import { Button } from '../../../components/ui/Button'

interface SettingsPanelProps {
  isDark: boolean
  onToggleTheme: () => void
  onBackHome: () => void
  onLogout: () => void
  studentName: string
  studentInitials: string
  studentEmail?: string
  studentRole?: string | null
  profileLoading: boolean
  profileError: string | null
}

export function SettingsPanel({
  isDark,
  onToggleTheme,
  onBackHome,
  onLogout,
  studentName,
  studentInitials,
  studentEmail,
  studentRole,
  profileLoading,
  profileError,
}: SettingsPanelProps) {
  return (
    <div className="max-w-3xl space-y-5">
      {/* Authenticated Profile Card */}
      <section className="rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface-card)] p-6 shadow-xs">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-purple to-brand-blue text-lg font-extrabold text-white">
              {studentInitials}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="truncate text-lg font-bold text-[var(--text-primary)]">
                  {studentName}
                </h2>
                {studentRole && (
                  <span className="rounded-full bg-brand-purple/10 px-2.5 py-0.5 text-[11px] font-semibold capitalize text-brand-purple dark:bg-brand-purple/20 dark:text-violet-300">
                    {studentRole}
                  </span>
                )}
              </div>
              <p className="truncate text-sm text-[var(--text-muted)]">
                {studentEmail ?? 'No email available'}
              </p>
              {profileLoading && (
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Loading profile from Supabase...
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={onBackHome}>
              Homepage
            </Button>
            <Button variant="coral" size="sm" onClick={onLogout}>
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </Button>
          </div>
        </div>

        {profileError && (
          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-brand-coral/30 bg-brand-coral/10 p-3 text-xs text-rose-700 dark:text-rose-300">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              Could not load extra profile details ({profileError}). Your session is still active.
            </span>
          </div>
        )}
      </section>

      {/* Appearance Settings */}
      <section className="rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface-card)] p-6 shadow-xs">
        <h3 className="text-base font-bold text-[var(--text-primary)]">
          Appearance
        </h3>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Switch between CampusHub’s light and dark themes. Your preference is saved locally in this browser.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-bg)] p-4">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-purple/12 text-brand-purple dark:bg-brand-purple/20 dark:text-violet-300">
              {isDark ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                Current Theme: {isDark ? 'Dark' : 'Light'}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                Light theme is the default for CampusHub.
              </p>
            </div>
          </div>

          <Button variant="primary" size="sm" onClick={onToggleTheme}>
            Switch to {isDark ? 'Light' : 'Dark'} Theme
          </Button>
        </div>
      </section>

      {/* Status notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-brand-blue/20 bg-brand-blue/8 p-4 text-xs leading-relaxed text-[var(--text-primary)] dark:bg-brand-blue/15">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue dark:text-blue-300" />
        <span>
          Your authentication and profile are powered by Supabase. Cloud bookmarks, notification preferences, and order history will be connected in future updates.
        </span>
      </div>
    </div>
  )
}
