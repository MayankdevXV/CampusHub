import {
  ArrowUpRight,
  Bookmark,
  Briefcase,
  Calculator,
  Code2,
  Compass,
  FileText,
  LayoutTemplate,
  Sigma,
  Sparkles,
} from 'lucide-react'
import type { DashboardResourceItem } from '../../../types/dashboard'
import { toneStyles } from '../../home/data/homepageData'

interface DashboardResourceCardProps {
  resource: DashboardResourceItem
  isBookmarked: boolean
  onToggleBookmark: (id: string) => void
  onOpen: (resource: DashboardResourceItem) => void
  compact?: boolean
}

const iconMap: Record<DashboardResourceItem['iconName'], typeof FileText> = {
  FileText,
  Calculator,
  Compass,
  Code2,
  Sigma,
  LayoutTemplate,
  Briefcase,
  Sparkles,
}

export function DashboardResourceCard({
  resource,
  isBookmarked,
  onToggleBookmark,
  onOpen,
  compact = false,
}: DashboardResourceCardProps) {
  const Icon = iconMap[resource.iconName]
  const tone = toneStyles[resource.tone]

  return (
    <article
      className={`group flex flex-col rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface-card)] ${
        compact ? 'p-4' : 'p-5'
      } shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md ${tone.borderHover}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={`inline-flex ${
            compact ? 'h-10 w-10' : 'h-11 w-11'
          } shrink-0 items-center justify-center rounded-2xl ${tone.iconBox}`}
        >
          <Icon className={compact ? 'h-4 w-4' : 'h-5 w-5'} />
        </div>

        <div className="flex items-center gap-1.5">
          <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${tone.badge}`}>
            {resource.categoryLabel}
          </span>
          <button
            type="button"
            onClick={() => onToggleBookmark(resource.id)}
            aria-label={
              isBookmarked
                ? `Remove ${resource.title} from bookmarks`
                : `Bookmark ${resource.title}`
            }
            aria-pressed={isBookmarked}
            title={isBookmarked ? 'Saved in bookmarks' : 'Save to bookmarks'}
            className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border transition ${
              isBookmarked
                ? 'border-brand-purple/40 bg-brand-purple/12 text-brand-purple dark:bg-brand-purple/25 dark:text-violet-300'
                : 'border-[var(--surface-border)] text-[var(--text-muted)] hover:border-brand-purple/40 hover:text-brand-purple dark:hover:text-violet-300'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      <h3
        className={`mt-4 font-bold leading-snug text-[var(--text-primary)] ${
          compact ? 'text-sm sm:text-base' : 'text-base'
        }`}
      >
        {resource.title}
      </h3>

      {!compact && (
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
          {resource.description}
        </p>
      )}

      <div
        className={`${
          compact ? 'mt-3' : 'mt-4 border-t border-[var(--surface-border)] pt-3.5'
        } flex items-center justify-between gap-2`}
      >
        <span className="truncate text-xs font-medium text-[var(--text-muted)]">
          {resource.meta}
        </span>

        <button
          type="button"
          onClick={() => onOpen(resource)}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold text-brand-purple transition hover:bg-brand-purple/10 dark:text-violet-300 dark:hover:bg-brand-purple/20"
        >
          <span>{resource.isTemplate && resource.samplePriceInr ? `Preview · ₹${resource.samplePriceInr}` : 'Open'}</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  )
}
