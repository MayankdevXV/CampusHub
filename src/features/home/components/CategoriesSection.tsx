import {
  ArrowRight,
  BookOpen,
  Briefcase,
  FolderKanban,
  Globe,
  LayoutTemplate,
  Wrench,
} from 'lucide-react'
import type { CategoryId, CategoryItem } from '../../../types/homepage'
import { categoriesData, toneStyles } from '../data/homepageData'

interface CategoriesSectionProps {
  onSelectCategory: (categoryId: CategoryId) => void
}

const iconMap: Record<CategoryItem['iconName'], typeof BookOpen> = {
  BookOpen,
  LayoutTemplate,
  Wrench,
  Globe,
  FolderKanban,
  Briefcase,
}

export function CategoriesSection({ onSelectCategory }: CategoriesSectionProps) {
  const featured = categoriesData.filter((item) => item.featured)
  const compact = categoriesData.filter((item) => !item.featured)

  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex rounded-full bg-brand-purple/10 px-3 py-1 text-xs font-semibold text-brand-purple dark:bg-brand-purple/20 dark:text-violet-300">
            Explore Categories
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Everything students need, neatly organized
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Jump straight into study guides, original templates, productivity utilities, or placement preparation.
          </p>
        </div>
      </div>

      {/* Mixed layout: 2 larger featured category cards */}
      <div className="grid gap-5 md:grid-cols-2">
        {featured.map((category) => {
          const Icon = iconMap[category.iconName]
          const tone = toneStyles[category.tone]
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.id)}
              className={`group flex cursor-pointer flex-col justify-between rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-gradient-to-br ${tone.softBg} bg-[var(--surface-card)] p-6 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-7 ${tone.borderHover}`}
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${tone.iconBox}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tone.badge}`}>
                    {category.itemCountLabel}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                  {category.title}
                </h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  {category.description}
                </p>
              </div>

              <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-purple transition-transform group-hover:translate-x-1 dark:text-violet-300">
                <span>Explore {category.title}</span>
                <ArrowRight className="h-4 w-4" />
              </div>
            </button>
          )
        })}
      </div>

      {/* Mixed layout: 4 compact icon-based category cards */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {compact.map((category) => {
          const Icon = iconMap[category.iconName]
          const tone = toneStyles[category.tone]
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.id)}
              className={`group flex cursor-pointer flex-col rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface-card)] p-5 text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${tone.borderHover}`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${tone.iconBox}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <ArrowRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-brand-purple dark:group-hover:text-violet-300" />
              </div>

              <h3 className="mt-4 text-base font-bold text-[var(--text-primary)]">
                {category.title}
              </h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
                {category.description}
              </p>
              <span className="mt-4 text-xs font-medium text-[var(--text-muted)]">
                {category.itemCountLabel}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
