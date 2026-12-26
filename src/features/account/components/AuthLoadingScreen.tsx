import { Loader2 } from 'lucide-react'
import { BrandLogo } from '../../../components/ui/BrandLogo'

export function AuthLoadingScreen() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--surface-bg)] px-4 text-center text-[var(--text-primary)]">
      <BrandLogo size="lg" />
      <div className="mt-5 flex items-center gap-2.5 text-sm font-medium text-[var(--text-muted)]">
        <Loader2 className="h-4 w-4 animate-spin text-brand-purple dark:text-violet-300" />
        <span>Checking your session...</span>
      </div>
    </div>
  )
}
