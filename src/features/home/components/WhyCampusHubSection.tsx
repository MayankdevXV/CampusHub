import { Layers, SlidersHorizontal, Smartphone, Sparkles } from 'lucide-react'
import type { BenefitItem } from '../../../types/homepage'
import { benefitsData, toneStyles } from '../data/homepageData'

const benefitIcons: Record<BenefitItem['iconName'], typeof Layers> = {
  Layers,
  Sparkles,
  SlidersHorizontal,
  Smartphone,
}

export function WhyCampusHubSection() {
  return (
    <section
      id="why-campushub"
      className="border-t border-[var(--surface-border)] bg-[var(--surface-muted)]/55 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full bg-emerald-500/12 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
            Why CampusHub
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Built to save students time every semester
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Simple, colorful, and practical — designed around how college students actually study, submit projects, and prepare for careers.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefitsData.map((benefit) => {
            const Icon = benefitIcons[benefit.iconName]
            const tone = toneStyles[benefit.tone]
            return (
              <div
                key={benefit.id}
                className="rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface-card)] p-6 shadow-xs"
              >
                <div className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${tone.iconBox}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[var(--text-primary)]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {benefit.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
