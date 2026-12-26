import { CheckCircle2, Info, SlidersHorizontal } from 'lucide-react'
import type {
  AuthMode,
  InfoModalKey,
  ResourceItem,
  TemplateItem,
} from '../../../types/homepage'
import { Button } from '../../../components/ui/Button'
import { Modal } from '../../../components/ui/Modal'
import { infoModalContent, toneStyles } from '../data/homepageData'
import { TemplatePreviewArt } from './TemplatePreviewArt'

interface ResourceModalProps {
  resource: ResourceItem | null
  onClose: () => void
}

export function ResourcePreviewModal({ resource, onClose }: ResourceModalProps) {
  return (
    <Modal
      open={resource !== null}
      title={resource?.title ?? ''}
      subtitle={resource ? `${resource.categoryLabel} · ${resource.level}` : undefined}
      onClose={onClose}
    >
      {resource && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${toneStyles[resource.tone].badge}`}>
              {resource.format}
            </span>
            <span className="rounded-full bg-[var(--surface-muted)] px-3 py-1 text-xs font-medium text-[var(--text-muted)]">
              Demonstration item
            </span>
          </div>

          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            {resource.description}
          </p>

          <div>
            <h4 className="text-sm font-semibold text-[var(--text-primary)]">
              What this resource will include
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
              This is a sample preview on the public homepage. Full resource pages, downloads, and live backend data will be connected in upcoming milestones.
            </span>
          </div>

          <div className="flex justify-end">
            <Button variant="primary" size="md" onClick={onClose}>
              Got it
            </Button>
          </div>
        </div>
      )}
    </Modal>
  )
}

interface TemplateModalProps {
  template: TemplateItem | null
  onClose: () => void
}

export function TemplatePreviewModal({ template, onClose }: TemplateModalProps) {
  return (
    <Modal
      open={template !== null}
      title={template?.title ?? ''}
      subtitle={template ? `${template.categoryLabel} · CampusHub Original` : undefined}
      onClose={onClose}
    >
      {template && (
        <div className="space-y-5">
          <div className="overflow-hidden rounded-2xl border border-[var(--surface-border)]">
            <TemplatePreviewArt variant={template.previewVariant} />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-[var(--text-primary)]">
                  ₹{template.priceInr}
                </span>
                {template.originalPriceInr && (
                  <span className="text-sm text-[var(--text-muted)] line-through">
                    ₹{template.originalPriceInr}
                  </span>
                )}
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                Sample price · {template.format}
              </p>
            </div>

            {template.customizationAvailable && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-purple/10 px-3 py-1.5 text-xs font-semibold text-brand-purple dark:bg-brand-purple/20 dark:text-violet-300">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Customization Available
              </span>
            )}
          </div>

          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            {template.description}
          </p>

          <div>
            <h4 className="text-sm font-semibold text-[var(--text-primary)]">
              Included in this template pack
            </h4>
            <ul className="mt-2.5 space-y-2">
              {template.includes.map((item) => (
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

          {template.customizationAvailable && (
            <p className="rounded-2xl bg-[var(--surface-muted)] px-4 py-3 text-xs leading-relaxed text-[var(--text-muted)]">
              <strong className="text-[var(--text-primary)]">Customization note:</strong>{' '}
              {template.customizationNote}
            </p>
          )}

          <div className="flex items-start gap-2.5 rounded-2xl border border-brand-coral/30 bg-brand-coral/10 p-3.5 text-xs leading-relaxed text-[var(--text-primary)] dark:bg-brand-coral/15">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-300" />
            <span>
              Ordering, manual/online payments, and secure file delivery are not connected yet. No payment is processed in this homepage preview.
            </span>
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="outline" size="md" onClick={onClose}>
              Close Preview
            </Button>
          </div>
        </div>
      )}
    </Modal>
  )
}

interface AuthNoticeModalProps {
  mode: AuthMode | null
  onClose: () => void
  onOpenDashboard?: () => void
}

export function AuthNoticeModal({
  mode,
  onClose,
  onOpenDashboard,
}: AuthNoticeModalProps) {
  const isLogin = mode === 'login'
  return (
    <Modal
      open={mode !== null}
      title={isLogin ? 'Student Login (Coming Soon)' : 'Create Account (Coming Soon)'}
      subtitle="Authentication is not connected in this homepage preview"
      onClose={onClose}
    >
      <div className="space-y-4">
        <p className="text-sm leading-relaxed text-[var(--text-muted)]">
          {isLogin
            ? 'Student sign-in will be securely connected to Appwrite Authentication in an upcoming milestone so you can access bookmarks, profiles, and orders.'
            : 'Account registration will be added once the backend is connected so students can save favorite resources and track template orders.'}
        </p>

        <div className="flex items-start gap-2.5 rounded-2xl border border-brand-purple/20 bg-brand-purple/8 p-3.5 text-xs leading-relaxed text-[var(--text-primary)] dark:bg-brand-purple/15">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-purple dark:text-violet-300" />
          <span>No passwords or personal details are collected or stored on this page.</span>
        </div>

        <div className="flex flex-wrap justify-end gap-2.5">
          {onOpenDashboard && (
            <Button
              variant="outline"
              size="md"
              onClick={() => {
                onClose()
                onOpenDashboard()
              }}
            >
              Preview Student Dashboard
            </Button>
          )}
          <Button variant="primary" size="md" onClick={onClose}>
            Understood
          </Button>
        </div>
      </div>
    </Modal>
  )
}

interface InfoModalProps {
  infoKey: InfoModalKey | null
  onClose: () => void
}

export function InfoModal({ infoKey, onClose }: InfoModalProps) {
  const content = infoKey ? infoModalContent[infoKey] : null
  return (
    <Modal
      open={content !== null}
      title={content?.title ?? ''}
      subtitle={content?.subtitle}
      onClose={onClose}
    >
      {content && (
        <div className="space-y-4">
          {content.body.map((paragraph) => (
            <p
              key={paragraph}
              className="text-sm leading-relaxed text-[var(--text-muted)]"
            >
              {paragraph}
            </p>
          ))}

          <div className="rounded-2xl bg-[var(--surface-muted)] px-4 py-3 text-xs leading-relaxed text-[var(--text-muted)]">
            {content.note}
          </div>

          <div className="flex justify-end">
            <Button variant="primary" size="md" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      )}
    </Modal>
  )
}
