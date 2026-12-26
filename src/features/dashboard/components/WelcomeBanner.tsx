import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '../../../components/ui/Button'

interface WelcomeBannerProps {
  studentFirstName: string
  onExploreStudyMaterials: () => void
  onBrowseTemplates: () => void
}

export function WelcomeBanner({
  studentFirstName,
  onExploreStudyMaterials,
  onBrowseTemplates,
}: WelcomeBannerProps) {
  return (
    <section className="relative overflow-hidden rounded-[var(--radius-card)] border border-brand-purple/15 bg-gradient-to-br from-brand-purple via-violet-600 to-brand-blue p-6 text-white shadow-md sm:p-8">
      {/* Subtle decorative orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-white/12 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-1/3 h-40 w-40 rounded-full bg-brand-coral/25 blur-2xl"
      />

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/18 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5" />
            Student Workspace
          </span>

          <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Welcome back, {studentFirstName}!
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-white/88 sm:text-base">
            Every small step adds up. Pick up where you left off, explore fresh resources, and keep your semester on track.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            variant="outline"
            size="md"
            onClick={onExploreStudyMaterials}
            className="border-white/30 bg-white text-brand-purple hover:border-white hover:bg-violet-50 hover:text-brand-purple dark:hover:text-brand-purple"
          >
            Study Materials
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="md"
            onClick={onBrowseTemplates}
            className="border border-white/35 bg-white/12 text-white hover:bg-white/22 hover:text-white"
          >
            Browse Templates
          </Button>
        </div>
      </div>
    </section>
  )
}
