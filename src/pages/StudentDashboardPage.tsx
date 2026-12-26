import { useCallback, useEffect, useMemo, useState } from 'react'
import { AlertCircle, Bookmark, BookOpen, RefreshCw, RotateCcw } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { useAuth } from '../features/account/AuthContext'
import {
  getDisplayName,
  getFirstName,
  getInitials,
} from '../features/account/authUtils'
import { mapStudyMaterialToDashboardItem } from '../features/study-materials/studyMaterialsMapper'
import { fetchStudyMaterials } from '../features/study-materials/studyMaterialsService'
import { StudyMaterialsError } from '../features/study-materials/types'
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
    description: 'Published notes, formula sheets, and study guides loaded live from Supabase.',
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

function StudyMaterialsSkeletonGrid() {
  return (
    <div
      aria-label="Loading study materials"
      aria-busy="true"
      className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
    >
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface-card)] p-5 shadow-xs"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="h-11 w-11 rounded-2xl bg-[var(--surface-muted)]" />
            <div className="h-6 w-24 rounded-full bg-[var(--surface-muted)]" />
          </div>
          <div className="mt-4 h-5 w-4/5 rounded-full bg-[var(--surface-muted)]" />
          <div className="mt-2.5 h-3.5 w-full rounded-full bg-[var(--surface-muted)]" />
          <div className="mt-1.5 h-3.5 w-2/3 rounded-full bg-[var(--surface-muted)]" />
          <div className="mt-5 flex items-center justify-between border-t border-[var(--surface-border)] pt-3.5">
            <div className="h-3 w-28 rounded-full bg-[var(--surface-muted)]" />
            <div className="h-6 w-14 rounded-full bg-[var(--surface-muted)]" />
          </div>
        </div>
      ))}
    </div>
  )
}

export function StudentDashboardPage({ onBackHome }: StudentDashboardPageProps) {
  const { isDark, toggleTheme } = useTheme()
  const { user, profile, profileLoading, profileError, signOut } = useAuth()
  const [activeNav, setActiveNav] = useState<DashboardNavId>('dashboard')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(initialBookmarkedIds)
  const [selectedResource, setSelectedResource] = useState<DashboardResourceItem | null>(null)
  const [logoutModalOpen, setLogoutModalOpen] = useState(false)
  const [signingOut, setSigningOut] = useState(false)
  const [signOutError, setSignOutError] = useState<string | null>(null)
  const [notifications, setNotifications] = useState(sampleNotifications)

  // Live Study Materials loaded from Supabase (no hardcoded fallback data)
  const [studyMaterials, setStudyMaterials] = useState<DashboardResourceItem[]>([])
  const [studyMaterialsLoading, setStudyMaterialsLoading] = useState(true)
  const [studyMaterialsError, setStudyMaterialsError] = useState<string | null>(null)

  const loadStudyMaterials = useCallback(async () => {
    setStudyMaterialsLoading(true)
    setStudyMaterialsError(null)
    try {
      const records = await fetchStudyMaterials()
      setStudyMaterials(records.map(mapStudyMaterialToDashboardItem))
    } catch (error) {
      const message =
        error instanceof StudyMaterialsError
          ? error.message
          : 'Unable to load study materials right now. Please try again.'
      setStudyMaterials([])
      setStudyMaterialsError(message)
    } finally {
      setStudyMaterialsLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true
    const run = async () => {
      setStudyMaterialsLoading(true)
      setStudyMaterialsError(null)
      try {
        const records = await fetchStudyMaterials()
        if (!active) return
        setStudyMaterials(records.map(mapStudyMaterialToDashboardItem))
      } catch (error) {
        if (!active) return
        const message =
          error instanceof StudyMaterialsError
            ? error.message
            : 'Unable to load study materials right now. Please try again.'
        setStudyMaterials([])
        setStudyMaterialsError(message)
      } finally {
        if (active) setStudyMaterialsLoading(false)
      }
    }
    void run()
    return () => {
      active = false
    }
  }, [])

  const studentName = getDisplayName(user, profile)
  const studentFirstName = getFirstName(studentName)
  const studentInitials = getInitials(studentName)
  const studentEmail = profile?.email ?? user?.email
  const studentRole = typeof profile?.role === 'string' ? profile.role : null

  const handleConfirmSignOut = async () => {
    setSigningOut(true)
    setSignOutError(null)
    const { error } = await signOut()
    setSigningOut(false)

    if (error) {
      setSignOutError(error)
      return
    }

    setLogoutModalOpen(false)
    onBackHome()
  }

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

  const combinedAllResources = useMemo(() => {
    const nonStudyStatic = allDashboardResources.filter(
      (item) => item.categoryKey !== 'study-materials',
    )
    return [...studyMaterials, ...nonStudyStatic]
  }, [studyMaterials])

  const filteredRecentlyViewed = useMemo(
    () => recentlyViewedData.filter(matchesSearch),
    [normalizedQuery],
  )

  const filteredRecommended = useMemo(() => {
    const merged = [...studyMaterials, ...recommendedResourcesData]
    return merged.filter(matchesSearch)
  }, [studyMaterials, normalizedQuery])

  const filteredSectionItems = useMemo(() => {
    if (activeNav === 'study-materials') {
      return studyMaterials.filter(matchesSearch)
    }
    if (activeNav === 'bookmarks') {
      return combinedAllResources.filter(
        (item) => bookmarkedIds.includes(item.id) && matchesSearch(item),
      )
    }
    if (activeNav !== 'dashboard' && activeNav !== 'settings') {
      return combinedAllResources.filter(
        (item) => item.categoryKey === activeNav && matchesSearch(item),
      )
    }
    return []
  }, [activeNav, bookmarkedIds, combinedAllResources, studyMaterials, normalizedQuery])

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
          studentName={studentName}
          studentInitials={studentInitials}
          studentEmail={studentEmail}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-8 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {activeNav === 'dashboard' && (
            <>
              <WelcomeBanner
                studentFirstName={studentFirstName}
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
                        Study Materials from Supabase
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] sm:text-sm">
                      Live study materials alongside sample templates, tools, and websites.
                    </p>
                  </div>
                </div>

                {studyMaterialsError && (
                  <div
                    role="alert"
                    className="mb-4 flex flex-col gap-3 rounded-[var(--radius-card)] border border-brand-coral/35 bg-brand-coral/10 p-4 text-sm text-rose-700 sm:flex-row sm:items-center sm:justify-between dark:text-rose-300"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>Couldn’t load study materials from Supabase: {studyMaterialsError}</span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => void loadStudyMaterials()}
                      className="self-start sm:self-auto"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      Retry
                    </Button>
                  </div>
                )}

                {studyMaterialsLoading && filteredRecommended.length === 0 ? (
                  <StudyMaterialsSkeletonGrid />
                ) : filteredRecommended.length > 0 ? (
                  <div className="space-y-4">
                    {studyMaterialsLoading && (
                      <p className="text-xs font-medium text-[var(--text-muted)]">
                        Loading live study materials from Supabase...
                      </p>
                    )}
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
              onLogout={() => {
                setSignOutError(null)
                setLogoutModalOpen(true)
              }}
              studentName={studentName}
              studentInitials={studentInitials}
              studentEmail={studentEmail}
              studentRole={studentRole}
              profileLoading={profileLoading}
              profileError={profileError}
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
                      {activeNav === 'study-materials' ? 'Live · Supabase' : 'Sample Preview'}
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

              {activeNav === 'study-materials' && studyMaterialsLoading ? (
                <StudyMaterialsSkeletonGrid />
              ) : activeNav === 'study-materials' && studyMaterialsError ? (
                <div
                  role="alert"
                  className="rounded-[var(--radius-card)] border border-brand-coral/35 bg-brand-coral/10 p-8 text-center"
                >
                  <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-coral/15 text-rose-600 dark:text-rose-300">
                    <AlertCircle className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">
                    Unable to load Study Materials
                  </h3>
                  <p className="mx-auto mt-1.5 max-w-md text-sm text-[var(--text-muted)]">
                    {studyMaterialsError}
                  </p>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => void loadStudyMaterials()}
                    className="mt-5"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Retry
                  </Button>
                </div>
              ) : filteredSectionItems.length > 0 ? (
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
                    {activeNav === 'study-materials' ? (
                      <BookOpen className="h-5 w-5" />
                    ) : (
                      <Bookmark className="h-5 w-5" />
                    )}
                  </div>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">
                    {activeNav === 'study-materials' && !searchQuery
                      ? 'No published study materials yet'
                      : activeNav === 'bookmarks' && !searchQuery
                        ? 'No bookmarks saved yet'
                        : 'No matching items found'}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                    {activeNav === 'study-materials' && !searchQuery
                      ? 'Published study materials added in Supabase will appear here automatically.'
                      : activeNav === 'bookmarks' && !searchQuery
                        ? 'Click the bookmark icon on any resource card to save it here during this preview.'
                        : 'Try clearing your search filter to see available items.'}
                  </p>
                  {activeNav === 'study-materials' && !searchQuery ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => void loadStudyMaterials()}
                      className="mt-4"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      Refresh
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        setSearchQuery('')
                        if (activeNav !== 'study-materials') {
                          setActiveNav('dashboard')
                        }
                      }}
                      className="mt-4"
                    >
                      {searchQuery ? 'Clear Search' : 'Explore Dashboard'}
                    </Button>
                  )}
                </div>
              )}
            </section>
          )}
        </main>

        <footer className="border-t border-[var(--surface-border)] px-4 py-4 text-center text-xs text-[var(--text-muted)] sm:px-6 lg:px-8">
          CampusHub Student Dashboard · Authentication, profile, and Study Materials powered by Supabase. Other sections use sample preview data.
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
        signingOut={signingOut}
        error={signOutError}
        onClose={() => {
          setSignOutError(null)
          setLogoutModalOpen(false)
        }}
        onConfirmSignOut={() => {
          void handleConfirmSignOut()
        }}
      />
    </div>
  )
}
