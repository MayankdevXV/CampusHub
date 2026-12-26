import {
  BookmarkCheck,
  CheckCircle2,
  Clock,
  LayoutTemplate,
} from 'lucide-react'
import type { DashboardNavId, OverviewStatItem } from '../../../types/dashboard'
import { toneStyles } from '../../home/data/homepageData'

interface OverviewStatsProps {
  stats: OverviewStatItem[]
  onSelectStat: (targetNav: DashboardNavId) => void
}

const statIcons: Record<OverviewStatItem['iconName'], typeof BookmarkCheck> = {
  BookmarkCheck,
  Clock,
  LayoutTemplate,
  CheckCircle2,
}

export function OverviewStats({ stats, onSelectStat }: OverviewStatsProps) {
  return (
    <section aria-label="Dashboard overview">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = statIcons[stat.iconName]
          const tone = toneStyles[stat.tone]
          return (
            <button
              key={stat.id}
              type="button"
              onClick={() => onSelectStat(stat.targetNav)}
              className={`group flex cursor-pointer items-start justify-between gap-4 rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface-card)] p-5 text-left shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md ${tone.borderHover}`}
            >
              <div>
                <p className="text-sm font-medium text-[var(--text-muted)]">
                  {stat.label}
                </p>
                <p className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {stat.helper}
                </p>
              </div>
              <div
                className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform group-hover:scale-105 ${tone.iconBox}`}
              >
                <Icon className="h-5 w-5" />
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}
