import { Info, Moon, Sun, User } from 'lucide-react'
import { Button } from '../../../components/ui/Button'

interface SettingsPanelProps {
  isDark: boolean
  onToggleTheme: () => void
  onBackHome: () => void
}

export function SettingsPanel({
  isDark,
  onToggleTheme,
  onBackHome,
}: SettingsPanelProps) {
  return (
    <div className="max-w-3xl space-y-5">
      {/* Demo Profile Card */}
      <section className="rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface-card)] p-6 shadow-xs">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-purple to-brand-blue text-white">
              <User className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[var(--text-primary)]">
                Student Profile
              </h2>
              <p className="text-sm text-[var(--text-muted)]">
                Demonstration account · Not connected to authentication yet
              </p>
            </div>
          </div>

          <Button variant="outline" size="sm" onClick={onBackHome}>
            View Public Homepage
          </Button>
        </div>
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

      {/* Honest status notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-brand-blue/20 bg-brand-blue/8 p-4 text-xs leading-relaxed text-[var(--text-primary)] dark:bg-brand-blue/15">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue dark:text-blue-300" />
        <span>
          Account details, saved cloud bookmarks, notification preferences, and order history will be added once the Appwrite backend is connected.
        </span>
      </div>
    </div>
  )
}
