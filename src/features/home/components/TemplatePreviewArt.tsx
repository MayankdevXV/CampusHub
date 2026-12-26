import type { TemplateItem } from '../../../types/homepage'

interface TemplatePreviewArtProps {
  variant: TemplateItem['previewVariant']
}

/**
 * Clean CSS-built document mockup placeholders so template cards show crisp
 * visual previews in both light and dark modes without external image assets.
 */
export function TemplatePreviewArt({ variant }: TemplatePreviewArtProps) {
  if (variant === 'report') {
    return (
      <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-brand-purple/15 via-violet-500/10 to-brand-blue/15 p-5">
        <div className="w-36 rotate-[-2deg] rounded-xl border border-white/70 bg-white p-3.5 shadow-lg dark:border-slate-700 dark:bg-slate-900">
          <div className="h-1.5 w-12 rounded-full bg-brand-purple" />
          <div className="mt-2.5 h-2.5 w-24 rounded-full bg-slate-800 dark:bg-slate-200" />
          <div className="mt-1.5 h-1.5 w-20 rounded-full bg-slate-300 dark:bg-slate-700" />
          <div className="mt-4 space-y-1.5">
            <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800" />
            <div className="h-1.5 w-11/12 rounded-full bg-slate-200 dark:bg-slate-800" />
            <div className="h-1.5 w-4/5 rounded-full bg-slate-200 dark:bg-slate-800" />
          </div>
          <div className="mt-4 flex gap-1.5">
            <div className="h-6 flex-1 rounded-md bg-brand-purple/15" />
            <div className="h-6 flex-1 rounded-md bg-brand-blue/15" />
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'resume') {
    return (
      <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-brand-blue/15 via-sky-500/10 to-indigo-500/15 p-5">
        <div className="flex w-40 rotate-[2deg] overflow-hidden rounded-xl border border-white/70 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-900">
          <div className="w-12 bg-brand-blue p-2.5">
            <div className="mx-auto h-6 w-6 rounded-full bg-white/85" />
            <div className="mt-3 space-y-1.5">
              <div className="h-1 w-full rounded-full bg-white/60" />
              <div className="h-1 w-4/5 rounded-full bg-white/50" />
              <div className="h-1 w-full rounded-full bg-white/60" />
            </div>
          </div>
          <div className="flex-1 p-3">
            <div className="h-2.5 w-20 rounded-full bg-slate-800 dark:bg-slate-200" />
            <div className="mt-1 h-1.5 w-14 rounded-full bg-brand-blue/70" />
            <div className="mt-3 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800" />
              <div className="h-1.5 w-5/6 rounded-full bg-slate-200 dark:bg-slate-800" />
              <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800" />
              <div className="h-1.5 w-2/3 rounded-full bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'slides') {
    return (
      <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-brand-coral/20 via-orange-400/10 to-brand-purple/12 p-5">
        <div className="relative w-48">
          <div className="absolute -right-2 -bottom-2 h-24 w-40 rounded-xl bg-brand-purple/20 dark:bg-brand-purple/30" />
          <div className="relative rounded-xl border border-white/70 bg-white p-3.5 shadow-lg dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div className="h-2 w-16 rounded-full bg-brand-coral" />
              <div className="flex gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-coral/70" />
                <span className="h-1.5 w-1.5 rounded-full bg-brand-blue/70" />
              </div>
            </div>
            <div className="mt-3 grid grid-cols-3 items-end gap-2">
              <div className="h-8 rounded-md bg-brand-purple/25" />
              <div className="h-12 rounded-md bg-brand-blue/35" />
              <div className="h-10 rounded-md bg-brand-coral/40" />
            </div>
            <div className="mt-3 h-1.5 w-3/4 rounded-full bg-slate-200 dark:bg-slate-800" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-500/15 via-teal-500/10 to-brand-blue/12 p-5">
      <div className="w-36 rotate-[-1.5deg] rounded-xl border border-white/70 bg-white p-3.5 shadow-lg dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 pb-2 dark:border-slate-800">
          <div className="h-2 w-14 rounded-full bg-emerald-600" />
          <div className="h-2 w-6 rounded-full bg-slate-300 dark:bg-slate-700" />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-4 rounded-sm bg-emerald-500/15 dark:bg-emerald-500/20"
            />
          ))}
        </div>
        <div className="mt-3 space-y-1.5">
          <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800" />
          <div className="h-1.5 w-3/4 rounded-full bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    </div>
  )
}
