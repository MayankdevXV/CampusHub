import { AlertCircle, Bookmark, CheckCircle2, Info, Loader2, LogOut } from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import { Modal } from '../../../components/ui/Modal'
import type { DashboardResourceItem } from '../../../types/dashboard'
import { toneStyles } from '../../home/data/homepageData'

interface ResourceDetailModalProps {
  resource: DashboardResourceItem | null
  isBookmarked: boolean
  onToggleBookmark: (id: string) => void
  onClose: () => void
}

export function DashboardResourceModal({
  resource,
  isBookmarked,
  onToggleBookmark,
  onClose,
}: ResourceDetailModalProps) {
  return (
    <Modal
      open={resource !== null}
      title={resource?.title ?? ''}
      subtitle={resource ? `${resource.categoryLabel} · ${resource.meta}` : undefined}
      onClose={onClose}
    >
      {resource && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${toneStyles[resource.tone].badge}`}>
              {resource.categoryLabel}
            </span>
            {resource.isTemplate && resource.samplePriceInr && (
              <span className="rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-semibold text-brand-blue dark:bg-brand-blue/20 dark:text-blue-300">
                Sample price: ₹{resource.samplePriceInr}
              </span>
            )}
            <span className="rounded-full bg-[var(--surface-muted)] px-3 py-1 text-xs font-medium text-[var(--text-muted)]">
              Demo Preview
            </span>
          </div>

          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            {resource.description}
          </p>

          <div>
            <h4 className="text-sm font-semibold text-[var(--text-primary)]">
              Highlights
            </h4>
            <ul className="mt-2.5 space-y-2">
              {resource.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-muted)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-start gap-2.5 rounded-2xl border border-brand-blue/20 bg-brand-blue/8 p-3.5 text-xs leading-relaxed text-[var(--text-primary)] dark:bg-brand-blue/15">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue dark:text-blue-300" />
            <span>
              Sample data only — live downloads, backend storage, and checkout will be connected in upcoming phases.
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <Button
              variant="outline"
              size="md"
              onClick={() => onToggleBookmark(resource.id)}
            >
              <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current text-brand-purple dark:text-violet-300' : ''}`} />
              {isBookmarked ? 'Bookmarked' : 'Save Bookmark'}
            </Button>
            <Button variant="primary" size="md" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      )}
    </Modal>
  )
}

interface LogoutModalProps {
  open: boolean
  signingOut: boolean
  error: string | null
  onClose: () => void
  onConfirmSignOut: () => void
}

export function LogoutNoticeModal({
  open,
  signingOut,
  error,
  onClose,
  onConfirmSignOut,
}: LogoutModalProps) {
  return (
    <Modal
      open={open}
      title="Sign out of CampusHub?"
      subtitle="You’ll be returned to the public homepage"
      onClose={signingOut ? () => {} : onClose}
    >
      <div className="space-y-4">
        <p className="text-sm leading-relaxed text-[var(--text-muted)]">
          Signing out will end your current Supabase session on this device. You can log back in anytime.
        </p>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-2xl border border-brand-coral/35 bg-brand-coral/12 p-3 text-xs text-rose-700 dark:text-rose-300"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex justify-end gap-2.5">
          <Button
            variant="outline"
            size="md"
            onClick={onClose}
            disabled={signingOut}
          >
            Cancel
          </Button>
          <Button
            variant="coral"
            size="md"
            onClick={onConfirmSignOut}
            disabled={signingOut}
          >
            {signingOut ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Signing out...
              </>
            ) : (
              <>
                <LogOut className="h-4 w-4" />
                Logout
              </>
            )}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
