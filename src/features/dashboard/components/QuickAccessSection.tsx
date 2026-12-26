import { ArrowRight, BookOpen, Globe, LayoutTemplate, Wrench } from 'lucide-react'
import type { DashboardNavId, QuickAccessItem } from '../../../types/dashboard'
import { toneStyles } from '../../home/data/homepageData'
import { quickAccessItems } from '../data/dashboardData'

interface QuickAccessSectionProps {
  onSelect: (id: DashboardNavId) => void
}

const iconMap: Record<QuickAccessItem['iconName'], typeof BookOpen> = {
  BookOpen,
  LayoutTemplate,
  Wrench,
  Globe,
}

export function QuickAccessSection({ onSelect }: QuickAccessSectionProps) {
  return (
    <section aria-labelledby="quick-access-heading">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2
            id="quick-access-heading"
            className="text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl"
          >
            Quick Access
          </h2>
          <p className="text-xs text-[var(--text-muted)] sm:text-sm">
            Jump straight into CampusHub’s core student modules.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {quickAccessItems.map((item) => {
          const Icon = iconMap[item.iconName]
          const tone = toneStyles[item.tone]
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={`group flex cursor-pointer items-center gap-3.5 rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface-card)] p-4 text-left shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md ${tone.borderHover}`}
            >
              <div
                className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${tone.iconBox}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-[var(--text-primary)]">
                  {item.title}
                </p>
                <p className="truncate text-xs text-[var(--text-muted)]">
                  {item.subtitle}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-brand-purple dark:group-hover:text-violet-300" />
            </button>
          )
        })}
      </div>
    </section>
  )
}
