import { useMemo, useState } from 'react'
import { Bookmark, RotateCcw } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { useTheme } from '../hooks/useTheme'
import type {
  DashboardNavId,
  DashboardResourceItem,
  OverviewStatItem,
} from '../types/dashboard'
import { DashboardHeader } from '../features/dashboard/components/DashboardHeader'
import {
  DashboardResourceModal,
  LogoutNoticeModal,
} from '../features/dashboard/components/DashboardModals'
import { DashboardResourceCard } from '../features/dashboard/components/DashboardResourceCard'
import { DashboardSidebar } from '../features/dashboard/components/DashboardSidebar'
import { OverviewStats } from '../features/dashboard/components/OverviewStats'
import { QuickAccessSection } from '../features/dashboard/components/QuickAccessSection'
import { SettingsPanel } from '../features/dashboard/components/SettingsPanel'
import { WelcomeBanner } from '../features/dashboard/components/WelcomeBanner'
import {
  allDashboardResources,
  baseStats,
  initialBookmarkedIds,
  recentlyViewedData,
  recommendedResourcesData,
  sampleNotifications,
} from '../features/dashboard/data/dashboardData'

interface StudentDashboardPageProps {
  onBackHome: () => void
}

const sectionMeta: Record<
  Exclude<DashboardNavId, 'dashboard' | 'settings'>,
  { title: string; description: string }
> = {
  'study-materials': {
    title: 'Study Materials',
    description: 'Sample notes, revision sheets, and project documentation guides.',
  },
  templates: {
    title: 'Templates Marketplace',
    description: 'Original CampusHub templates with sample pricing and customization options.',
  },
  'student-tools': {
    title: 'Student Tools',
    description: 'Productivity utilities and academic calculators (demo previews).',
  },
  'useful-websites': {
    title: 'Useful Websites',
    description: 'Curated free learning portals and placement preparation references.',
  },
  bookmarks: {
    title: 'Saved Bookmarks',
    description: 'Resources you saved during this session (local preview only).',
  },
}

export function StudentDashboardPage({ onBackHome }: StudentDashboardPageProps) {
  const { isDark, toggleTheme } = useTheme()
  const [activeNav, setActiveNav] = useState<DashboardNavId>('dashboard')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(initialBookmarkedIds)
  const [selectedResource, setSelectedResource] = useState<DashboardResourceItem | null>(null)
  const [logoutModalOpen, setLogoutModalOpen] = useState(false)
  const [notifications, setNotifications] = useState(sampleNotifications)

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((note) => ({ ...note, unread: false })))
  }

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const matchesSearch = (item: DashboardResourceItem) => {
    if (!normalizedQuery) return true
    return (
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.categoryLabel.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery) ||
      item.meta.toLowerCase().includes(normalizedQuery)
    )
  }

  const filteredRecentlyViewed = useMemo(
    () => recentlyViewedData.filter(matchesSearch),
    [normalizedQuery],
  )

  const filteredRecommended = useMemo(
    () => recommendedResourcesData.filter(matchesSearch),
    [normalizedQuery],
  )

  const filteredSectionItems = useMemo(() => {
    if (activeNav === 'bookmarks') {
      return allDashboardResources.filter(
        (item) => bookmarkedIds.includes(item.id) && matchesSearch(item),
      )
    }
    if (activeNav !== 'dashboard' && activeNav !== 'settings') {
      return allDashboardResources.filter(
        (item) => item.categoryKey === activeNav && matchesSearch(item),
      )
    }
    return []
  }, [activeNav, bookmarkedIds, normalizedQuery])

  const stats: OverviewStatItem[] = [
    {
      id: 'saved',
      label: 'Saved Resources',
      value: baseStats.savedResourcesBase + bookmarkedIds.length,
      helper: `${bookmarkedIds.length} bookmarked in view`,
      tone: 'purple',
      iconName: 'BookmarkCheck',
      targetNav: 'bookmarks',
    },
    {
      id: 'recent',
      label: 'Recently Viewed',
      value: baseStats.recentlyViewedCount,
      helper: 'Sample activity count',
      tone: 'blue',
      iconName: 'Clock',
      targetNav: 'study-materials',
    },
    {
      id: 'templates',
      label: 'Available Templates',
      value: baseStats.availableTemplatesCount,
      helper: 'CampusHub originals',
      tone: 'coral',
      iconName: 'LayoutTemplate',
      targetNav: 'templates',
    },
    {
      id: 'completed',
      label: 'Completed Activities',
      value: baseStats.completedActivitiesCount,
      helper: 'Sample progress this week',
      tone: 'emerald',
      iconName: 'CheckCircle2',
      targetNav: 'student-tools',
    },
  ]

  return (
    <div className="flex min-h-screen bg-[var(--surface-bg)] text-[var(--text-primary)]">
      <DashboardSidebar
        activeNav={activeNav}
        bookmarkCount={bookmarkedIds.length}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onSelectNav={setActiveNav}
        onLogout={() => setLogoutModalOpen(true)}
        onBackHome={onBackHome}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader
          activeNav={activeNav}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
          onOpenSettings={() => setActiveNav('settings')}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-8 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {activeNav === 'dashboard' && (
            <>
              <WelcomeBanner
                onExploreStudyMaterials={() => setActiveNav('study-materials')}
                onBrowseTemplates={() => setActiveNav('templates')}
              />

              <OverviewStats stats={stats} onSelectStat={setActiveNav} />

              {/* Recently Viewed */}
              <section aria-labelledby="recently-viewed-heading">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2
                      id="recently-viewed-heading"
                      className="text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl"
                    >
                      Recently Viewed
                    </h2>
                    <p className="text-xs text-[var(--text-muted)] sm:text-sm">
                      Continue exploring your recent sample resources.
                    </p>
                  </div>
                  {searchQuery && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSearchQuery('')}
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Clear search
                    </Button>
                  )}
                </div>

                {filteredRecentlyViewed.length > 0 ? (
                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {filteredRecentlyViewed.map((item) => (
                      <DashboardResourceCard
                        key={item.id}
                        resource={item}
                        isBookmarked={bookmarkedIds.includes(item.id)}
                        onToggleBookmark={toggleBookmark}
                        onOpen={setSelectedResource}
                        compact
                      />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-[var(--radius-card)] border border-dashed border-[var(--surface-border)] bg-[var(--surface-card)] p-6 text-center text-sm text-[var(--text-muted)]">
                    No recently viewed sample items match &ldquo;{searchQuery.trim()}&rdquo;.
                  </div>
                )}
              </section>

              {/* Recommended Resources */}
              <section aria-labelledby="recommended-heading">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2
                        id="recommended-heading"
                        className="text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl"
                      >
                        Recommended Resources
                      </h2>
                      <span className="rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-muted)]">
                        Sample data
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] sm:text-sm">
                      Helpful picks across study materials, templates, tools, and websites.
                    </p>
                  </div>
                </div>

                {filteredRecommended.length > 0 ? (
                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {filteredRecommended.map((item) => (
                      <DashboardResourceCard
                        key={item.id}
                        resource={item}
                        isBookmarked={bookmarkedIds.includes(item.id)}
                        onToggleBookmark={toggleBookmark}
                        onOpen={setSelectedResource}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-[var(--radius-card)] border border-dashed border-[var(--surface-border)] bg-[var(--surface-card)] p-8 text-center">
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      No recommended sample items match &ldquo;{searchQuery.trim()}&rdquo;.
                    </p>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => setSearchQuery('')}
                      className="mt-4"
                    >
                      Show All Resources
                    </Button>
                  </div>
                )}
              </section>

              <QuickAccessSection onSelect={setActiveNav} />
            </>
          )}

          {activeNav === 'settings' && (
            <SettingsPanel
              isDark={isDark}
              onToggleTheme={toggleTheme}
              onBackHome={onBackHome}
            />
          )}

          {activeNav !== 'dashboard' && activeNav !== 'settings' && (
            <section className="space-y-6">
              <div className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface-card)] p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl font-extrabold tracking-tight text-[var(--text-primary)]">
                      {sectionMeta[activeNav].title}
                    </h2>
                    <span className="rounded-full bg-brand-purple/10 px-2.5 py-0.5 text-[11px] font-semibold text-brand-purple dark:bg-brand-purple/20 dark:text-violet-300">
                      Sample Preview
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">
                    {sectionMeta[activeNav].description}
                  </p>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setActiveNav('dashboard')}
                  className="self-start sm:self-auto"
                >
                  Back to Overview
                </Button>
              </div>

              {filteredSectionItems.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {filteredSectionItems.map((item) => (
                    <DashboardResourceCard
                      key={item.id}
                      resource={item}
                      isBookmarked={bookmarkedIds.includes(item.id)}
                      onToggleBookmark={toggleBookmark}
                      onOpen={setSelectedResource}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-[var(--radius-card)] border border-dashed border-[var(--surface-border)] bg-[var(--surface-card)] p-10 text-center">
                  <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-muted)] text-[var(--text-muted)]">
                    <Bookmark className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">
                    {activeNav === 'bookmarks' && !searchQuery
                      ? 'No bookmarks saved yet'
                      : 'No matching sample items'}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                    {activeNav === 'bookmarks' && !searchQuery
                      ? 'Click the bookmark icon on any resource card to save it here during this preview.'
                      : 'Try clearing your search filter to see available sample items.'}
                  </p>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      setSearchQuery('')
                      setActiveNav('dashboard')
                    }}
                    className="mt-4"
                  >
                    Explore Dashboard
                  </Button>
                </div>
              )}
            </section>
          )}
        </main>

        <footer className="border-t border-[var(--surface-border)] px-4 py-4 text-center text-xs text-[var(--text-muted)] sm:px-6 lg:px-8">
          CampusHub Student Dashboard · Demonstration data only (no backend, authentication, or payments connected yet).
        </footer>
      </div>

      <DashboardResourceModal
        resource={selectedResource}
        isBookmarked={
          selectedResource ? bookmarkedIds.includes(selectedResource.id) : false
        }
        onToggleBookmark={toggleBookmark}
        onClose={() => setSelectedResource(null)}
      />

      <LogoutNoticeModal
        open={logoutModalOpen}
        onClose={() => setLogoutModalOpen(false)}
        onConfirmBackHome={() => {
          setLogoutModalOpen(false)
          onBackHome()
        }}
      />
    </div>
  )
}
