import type { FormEvent } from 'react'
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Globe,
  LayoutTemplate,
  Search,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react'
import type { CategoryId } from '../../../types/homepage'
import { Button } from '../../../components/ui/Button'

interface HeroSectionProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  onSearchSubmit: () => void
  onExploreResources: () => void
  onBrowseTemplates: () => void
  onSelectQuickCategory: (categoryId: CategoryId) => void
  matchCount: number
}

const quickCategories: {
  id: CategoryId
  label: string
  icon: typeof BookOpen
  accent: string
}[] = [
  { id: 'study-materials', label: 'Study Materials', icon: BookOpen, accent: 'text-brand-purple dark:text-violet-300' },
  { id: 'templates', label: 'Templates', icon: LayoutTemplate, accent: 'text-brand-blue dark:text-blue-300' },
  { id: 'student-tools', label: 'Student Tools', icon: Wrench, accent: 'text-rose-500 dark:text-rose-300' },
  { id: 'useful-websites', label: 'Useful Websites', icon: Globe, accent: 'text-emerald-600 dark:text-emerald-300' },
  { id: 'career-resources', label: 'Career Prep', icon: Briefcase, accent: 'text-indigo-600 dark:text-indigo-300' },
]

export function HeroSection({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onExploreResources,
  onBrowseTemplates,
  onSelectQuickCategory,
  matchCount,
}: HeroSectionProps) {
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    onSearchSubmit()
  }

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--surface-border)] bg-[var(--surface-bg)]"
    >
      {/* Colorful soft decorative gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-purple/18 via-brand-blue/14 to-brand-coral/16 blur-3xl dark:from-brand-purple/25 dark:via-brand-blue/20 dark:to-brand-coral/15"
      />

      <div className="relative mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        {/* Eyebrow pill */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-purple/20 bg-brand-purple/8 px-4 py-1.5 text-xs font-semibold text-brand-purple sm:text-sm dark:border-violet-400/25 dark:bg-brand-purple/20 dark:text-violet-300">
          <Sparkles className="h-4 w-4 shrink-0" />
          <span>Built for college students across India · Demo Preview</span>
        </div>

        {/* Main headline */}
        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
          Your Campus.{' '}
          <span className="bg-gradient-to-r from-brand-purple via-brand-blue to-brand-coral bg-clip-text text-transparent">
            Your Resources.
          </span>{' '}
          Your Future.
        </h1>

        {/* Short description */}
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
          Find organized study materials, original CampusHub digital templates, handy student tools,
          and curated educational websites — all in one clean, colorful hub.
        </p>

        {/* Prominent search bar */}
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-8 flex max-w-2xl flex-col gap-2.5 rounded-3xl border border-[var(--surface-border)] bg-[var(--surface-card)] p-2 shadow-lg shadow-slate-900/5 sm:flex-row sm:items-center sm:rounded-full dark:shadow-black/25"
        >
          <div className="relative flex flex-1 items-center">
            <Search className="pointer-events-none ml-3.5 h-5 w-5 shrink-0 text-[var(--text-muted)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search notes, templates, tools..."
              aria-label="Search CampusHub resources and templates"
              className="h-11 w-full bg-transparent px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none sm:text-base"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="mr-1 inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--text-muted)] transition hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <Button type="submit" variant="primary" size="md" className="w-full sm:w-auto sm:px-6">
            Search
          </Button>
        </form>

        {/* Live search feedback */}
        {searchQuery.trim() !== '' && (
          <p className="mt-3 text-xs font-medium text-[var(--text-muted)] sm:text-sm">
            Showing <span className="font-semibold text-brand-purple dark:text-violet-300">{matchCount}</span>{' '}
            sample {matchCount === 1 ? 'result' : 'results'} for &ldquo;{searchQuery.trim()}&rdquo; — press Search to jump down.
          </p>
        )}

        {/* Action buttons */}
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button variant="primary" size="lg" onClick={onExploreResources} className="w-full sm:w-auto">
            Explore Resources
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="lg" onClick={onBrowseTemplates} className="w-full sm:w-auto">
            Browse Templates
          </Button>
        </div>

        {/* Compact resource-category previews */}
        <div className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-2.5">
          {quickCategories.map(({ id, label, icon: Icon, accent }) => (
            <button
              key={id}
              type="button"
              onClick={() => onSelectQuickCategory(id)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] shadow-2xs transition hover:-translate-y-0.5 hover:border-brand-purple/40 sm:text-sm"
            >
              <Icon className={`h-4 w-4 shrink-0 ${accent}`} />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
