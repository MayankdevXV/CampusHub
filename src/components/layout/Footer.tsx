import { Globe, Mail } from 'lucide-react'
import { siteConfig } from '../../config/site'
import type { InfoModalKey, NavItem } from '../../types/homepage'
import { BrandLogo } from '../ui/BrandLogo'

interface FooterProps {
  onNavigate: (item: NavItem) => void
  onOpenInfo: (key: InfoModalKey) => void
  onOpenDashboard?: () => void
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" className="fill-current stroke-none" />
    </svg>
  )
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-3.16-1.69-4.63-3.94-4.63-1.82 0-2.63 1-3.09 1.7V8.5h-3.38c.04.96 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.27-.66.88-1.35 1.91-1.35 1.35 0 1.89 1.02 1.89 2.52v5.86h3.38l-.27-6.48Z" />
    </svg>
  )
}

const socialLinks = [
  { label: 'GitHub', icon: GithubIcon },
  { label: 'Instagram', icon: InstagramIcon },
  { label: 'LinkedIn', icon: LinkedinIcon },
  { label: 'Email', icon: Mail },
  { label: 'Website', icon: Globe },
] as const

export function Footer({ onNavigate, onOpenInfo, onOpenDashboard }: FooterProps) {
  return (
    <footer className="border-t border-[var(--surface-border)] bg-[var(--surface-card)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <BrandLogo size="md" />
            <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
              {siteConfig.tagline}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
              {siteConfig.description}
            </p>
            <p className="mt-4 inline-flex rounded-full bg-[var(--surface-muted)] px-3 py-1 text-xs font-medium text-[var(--text-muted)]">
              Demo Preview · Sample resources & templates
            </p>
          </div>

          {/* Platform navigation */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(event) => {
                      event.preventDefault()
                      onNavigate(item)
                    }}
                    className="text-[var(--text-muted)] transition hover:text-brand-purple dark:hover:text-violet-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              {onOpenDashboard && (
                <li>
                  <button
                    type="button"
                    onClick={onOpenDashboard}
                    className="cursor-pointer text-[var(--text-muted)] transition hover:text-brand-purple dark:hover:text-violet-300"
                  >
                    Student Dashboard
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Legal & Company */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              Information
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.legalLinks.map((link) => (
                <li key={link.key}>
                  <button
                    type="button"
                    onClick={() => onOpenInfo(link.key)}
                    className="cursor-pointer text-[var(--text-muted)] transition hover:text-brand-purple dark:hover:text-violet-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>

            <h3 className="mt-6 text-sm font-semibold text-[var(--text-primary)]">
              Connect
            </h3>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {socialLinks.map(({ label, icon: Icon }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => onOpenInfo('contact')}
                  aria-label={`${label} (social link placeholder)`}
                  title={`${label} — link will be added at launch`}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--surface-bg)] text-[var(--text-muted)] transition hover:border-brand-purple/45 hover:text-brand-purple dark:hover:text-violet-300"
                >
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--surface-border)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row">
          <p>© 2026 CampusHub. All rights reserved.</p>
          <p>Social links and backend services are placeholders in this frontend preview.</p>
        </div>
      </div>
    </footer>
  )
}
