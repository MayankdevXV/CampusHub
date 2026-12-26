import { Eye, ShieldCheck, SlidersHorizontal } from 'lucide-react'
import type { TemplateItem } from '../../../types/homepage'
import { Button } from '../../../components/ui/Button'
import { TemplatePreviewArt } from './TemplatePreviewArt'

interface FeaturedTemplatesSectionProps {
  templates: TemplateItem[]
  searchQuery: string
  onClearSearch: () => void
  onPreviewTemplate: (template: TemplateItem) => void
}

export function FeaturedTemplatesSection({
  templates,
  searchQuery,
  onClearSearch,
  onPreviewTemplate,
}: FeaturedTemplatesSectionProps) {
  return (
    <section
      id="templates"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex rounded-full bg-brand-coral/15 px-3 py-1 text-xs font-semibold text-rose-700 dark:bg-brand-coral/20 dark:text-rose-300">
              Featured Templates
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] px-3 py-1 text-xs font-medium text-[var(--text-muted)]">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-purple dark:text-violet-300" />
              Original products sold by CampusHub
            </span>
          </div>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Clean, ready-to-edit digital templates
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Sample pricing and previews below demonstrate our upcoming marketplace. Customization requests are available for CampusHub templates.
          </p>
        </div>

        <span className="self-start rounded-full bg-[var(--surface-muted)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-muted)] md:self-auto">
          Sample INR pricing · Checkout coming soon
        </span>
      </div>

      {templates.length > 0 ? (
        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {templates.map((template) => (
            <article
              key={template.id}
              className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface-card)] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/40 hover:shadow-md"
            >
              {/* Visual preview placeholder */}
              <div className="relative">
                <TemplatePreviewArt variant={template.previewVariant} />
                <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] shadow-xs backdrop-blur-xs dark:bg-slate-900/90">
                  CampusHub Original
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-brand-blue dark:text-blue-300">
                    {template.categoryLabel}
                  </span>
                  {template.customizationAvailable && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand-purple/10 px-2.5 py-0.5 text-[11px] font-semibold text-brand-purple dark:bg-brand-purple/20 dark:text-violet-300">
                      <SlidersHorizontal className="h-3 w-3" />
                      Customizable
                    </span>
                  )}
                </div>

                <h3 className="mt-2.5 text-base font-bold leading-snug text-[var(--text-primary)]">
                  {template.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
                  {template.description}
                </p>

                <p className="mt-3 text-xs font-medium text-[var(--text-muted)]">
                  Format: {template.format}
                </p>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--surface-border)] pt-4">
                  <div>
                    <span className="text-xl font-extrabold text-[var(--text-primary)]">
                      ₹{template.priceInr}
                    </span>
                    {template.originalPriceInr && (
                      <span className="ml-1.5 text-xs text-[var(--text-muted)] line-through">
                        ₹{template.originalPriceInr}
                      </span>
                    )}
                    <p className="text-[11px] text-[var(--text-muted)]">Sample price</p>
                  </div>

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onPreviewTemplate(template)}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-[var(--radius-card)] border border-dashed border-[var(--surface-border)] bg-[var(--surface-card)] p-10 text-center">
          <h3 className="text-lg font-bold text-[var(--text-primary)]">
            No sample templates match &ldquo;{searchQuery.trim()}&rdquo;
          </h3>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            Clear your search to see all CampusHub template previews.
          </p>
          <Button variant="secondary" size="md" onClick={onClearSearch} className="mt-5">
            Show All Templates
          </Button>
        </div>
      )}
    </section>
  )
}
