import {
  ArrowUpRight,
  Calculator,
  CheckSquare,
  Code2,
  Compass,
  FileText,
  RotateCcw,
  Sigma,
} from 'lucide-react'
import type { ResourceFilter, ResourceItem } from '../../../types/homepage'
import { Button } from '../../../components/ui/Button'
import { toneStyles } from '../data/homepageData'

interface FeaturedResourcesSectionProps {
  resources: ResourceItem[]
  activeFilter: ResourceFilter
  onFilterChange: (filter: ResourceFilter) => void
  searchQuery: string
  onResetFilters: () => void
  onSelectResource: (resource: ResourceItem) => void
}

const filterOptions: { value: ResourceFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'study-materials', label: 'Study Materials' },
  { value: 'student-tools', label: 'Student Tools' },
  { value: 'useful-websites', label: 'Useful Websites' },
  { value: 'projects', label: 'Projects' },
  { value: 'career-resources', label: 'Career Resources' },
]

const resourceIcons: Record<ResourceItem['iconName'], typeof FileText> = {
  FileText,
  Calculator,
  Compass,
  Code2,
  CheckSquare,
  Sigma,
}

export function FeaturedResourcesSection({
  resources,
  activeFilter,
  onFilterChange,
  searchQuery,
  onResetFilters,
  onSelectResource,
}: FeaturedResourcesSectionProps) {
  const hasFilters = activeFilter !== 'all' || searchQuery.trim() !== ''

  return (
    <section
      id="resources"
      className="border-y border-[var(--surface-border)] bg-[var(--surface-muted)]/55 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-semibold text-brand-blue dark:bg-brand-blue/20 dark:text-blue-300">
                Featured Resources
              </span>
              <span className="inline-flex rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] px-3 py-1 text-xs font-medium text-[var(--text-muted)]">
                Sample demonstration data
              </span>
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Popular resources & student tools
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Preview the kind of notes, utilities, curated websites, and guides CampusHub will bring together.
            </p>
          </div>

          {hasFilters && (
            <Button variant="outline" size="sm" onClick={onResetFilters} className="self-start md:self-auto">
              <RotateCcw className="h-3.5 w-3.5" />
              Reset filters
            </Button>
          )}
        </div>

        {/* Category filter pills */}
        <div
          role="tablist"
          aria-label="Filter featured resources"
          className="mt-7 flex flex-wrap gap-2"
        >
          {filterOptions.map((option) => {
            const isActive = activeFilter === option.value
            return (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onFilterChange(option.value)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? 'bg-brand-purple text-white shadow-sm shadow-brand-purple/25'
                    : 'border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-muted)] hover:border-brand-purple/40 hover:text-[var(--text-primary)]'
                }`}
              >
                {option.label}
              </button>
            )
          })}
        </div>

        {/* Resource grid */}
        {resources.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource) => {
              const Icon = resourceIcons[resource.iconName]
              const tone = toneStyles[resource.tone]
              return (
                <article
                  key={resource.id}
                  className={`flex flex-col rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface-card)] p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${tone.borderHover}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${tone.iconBox}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tone.badge}`}>
                      {resource.categoryLabel}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold leading-snug text-[var(--text-primary)]">
                    {resource.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
                    {resource.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--surface-border)] pt-4">
                    <span className="text-xs font-medium text-[var(--text-muted)]">
                      {resource.format}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onSelectResource(resource)}
                      className="text-brand-purple hover:bg-brand-purple/10 hover:text-brand-purple dark:text-violet-300 dark:hover:bg-brand-purple/20"
                    >
                      Explore Resource
                      <ArrowUpRight className="h-4 w-4" />
                    </Button>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-[var(--radius-card)] border border-dashed border-[var(--surface-border)] bg-[var(--surface-card)] p-10 text-center">
            <h3 className="text-lg font-bold text-[var(--text-primary)]">
              No matching sample resources found
            </h3>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Try a different keyword or reset the category filter to view all demonstration resources.
            </p>
            <Button variant="primary" size="md" onClick={onResetFilters} className="mt-5">
              Show All Resources
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
