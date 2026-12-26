import { useCallback, useEffect, useMemo, useState } from 'react'
import { Footer } from '../components/layout/Footer'
import { Navbar } from '../components/layout/Navbar'
import { useAuth } from '../features/account/AuthContext'
import { getDisplayName, getFirstName } from '../features/account/authUtils'
import { mapStudyMaterialToHomepageItem } from '../features/study-materials/studyMaterialsMapper'
import { fetchFeaturedStudyMaterials } from '../features/study-materials/studyMaterialsService'
import { StudyMaterialsError } from '../features/study-materials/types'
import { useTheme } from '../hooks/useTheme'
import type {
  CategoryId,
  InfoModalKey,
  NavItem,
  ResourceFilter,
  ResourceItem,
  TemplateItem,
} from '../types/homepage'
import { CategoriesSection } from '../features/home/components/CategoriesSection'
import {
  InfoModal,
  ResourcePreviewModal,
  TemplatePreviewModal,
} from '../features/home/components/DetailModals'
import { FeaturedResourcesSection } from '../features/home/components/FeaturedResourcesSection'
import { FeaturedTemplatesSection } from '../features/home/components/FeaturedTemplatesSection'
import { HeroSection } from '../features/home/components/HeroSection'
import { WhyCampusHubSection } from '../features/home/components/WhyCampusHubSection'
import {
  featuredResourcesData,
  featuredTemplatesData,
} from '../features/home/data/homepageData'

function scrollToSection(sectionId: string) {
  const id = sectionId.replace(/^#/, '')
  const target = document.getElementById(id)
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

interface HomePageProps {
  onOpenDashboard: () => void
  onOpenLogin: () => void
  onOpenRegister: () => void
}

export function HomePage({
  onOpenDashboard,
  onOpenLogin,
  onOpenRegister,
}: HomePageProps) {
  const { isDark, toggleTheme } = useTheme()
  const { user, profile, signOut } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState<ResourceFilter>('all')

  const [selectedResource, setSelectedResource] = useState<ResourceItem | null>(null)
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateItem | null>(null)
  const [infoModalKey, setInfoModalKey] = useState<InfoModalKey | null>(null)

  // Live featured Study Materials from Supabase (no hardcoded fallback data)
  const [featuredStudyMaterials, setFeaturedStudyMaterials] = useState<ResourceItem[]>([])
  const [studyMaterialsLoading, setStudyMaterialsLoading] = useState(true)
  const [studyMaterialsError, setStudyMaterialsError] = useState<string | null>(null)

  const loadFeaturedStudyMaterials = useCallback(async () => {
    setStudyMaterialsLoading(true)
    setStudyMaterialsError(null)
    try {
      const records = await fetchFeaturedStudyMaterials()
      setFeaturedStudyMaterials(records.map(mapStudyMaterialToHomepageItem))
    } catch (error) {
      const message =
        error instanceof StudyMaterialsError
          ? error.message
          : 'Unable to load featured study materials right now. Please try again.'
      setFeaturedStudyMaterials([])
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
        const records = await fetchFeaturedStudyMaterials()
        if (!active) return
        setFeaturedStudyMaterials(records.map(mapStudyMaterialToHomepageItem))
      } catch (error) {
        if (!active) return
        const message =
          error instanceof StudyMaterialsError
            ? error.message
            : 'Unable to load featured study materials right now. Please try again.'
        setFeaturedStudyMaterials([])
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

  const displayName = user ? getDisplayName(user, profile) : null
  const firstName = displayName ? getFirstName(displayName) : null

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredResources = useMemo(() => {
    const combined = [...featuredStudyMaterials, ...featuredResourcesData]
    return combined.filter((resource) => {
      const matchesCategory =
        activeFilter === 'all' || resource.category === activeFilter
      if (!matchesCategory) return false
      if (!normalizedQuery) return true

      return (
        resource.title.toLowerCase().includes(normalizedQuery) ||
        resource.description.toLowerCase().includes(normalizedQuery) ||
        resource.categoryLabel.toLowerCase().includes(normalizedQuery) ||
        resource.format.toLowerCase().includes(normalizedQuery)
      )
    })
  }, [activeFilter, featuredStudyMaterials, normalizedQuery])

  const filteredTemplates = useMemo(() => {
    if (!normalizedQuery) return featuredTemplatesData
    return featuredTemplatesData.filter((template) => {
      return (
        template.title.toLowerCase().includes(normalizedQuery) ||
        template.description.toLowerCase().includes(normalizedQuery) ||
        template.categoryLabel.toLowerCase().includes(normalizedQuery) ||
        template.format.toLowerCase().includes(normalizedQuery)
      )
    })
  }, [normalizedQuery])

  const handleNavigate = (item: NavItem) => {
    if (item.filter) {
      setActiveFilter(item.filter)
    }
    scrollToSection(item.href)
  }

  const handleSelectCategory = (categoryId: CategoryId) => {
    if (categoryId === 'templates') {
      scrollToSection('templates')
      return
    }
    setActiveFilter(categoryId)
    scrollToSection('resources')
  }

  const handleSearchSubmit = () => {
    if (filteredResources.length === 0 && filteredTemplates.length > 0) {
      scrollToSection('templates')
      return
    }
    scrollToSection('resources')
  }

  const handleResetFilters = () => {
    setSearchQuery('')
    setActiveFilter('all')
  }

  return (
    <div className="min-h-screen bg-[var(--surface-bg)] text-[var(--text-primary)]">
      <Navbar
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onNavigate={handleNavigate}
        onOpenLogin={onOpenLogin}
        onOpenRegister={onOpenRegister}
        onOpenDashboard={onOpenDashboard}
        isAuthenticated={Boolean(user)}
        userFirstName={firstName}
        onSignOut={() => {
          void signOut()
        }}
      />

      <main>
        <HeroSection
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchSubmit={handleSearchSubmit}
          onExploreResources={() => scrollToSection('resources')}
          onBrowseTemplates={() => scrollToSection('templates')}
          onSelectQuickCategory={handleSelectCategory}
          matchCount={filteredResources.length + filteredTemplates.length}
        />

        <CategoriesSection onSelectCategory={handleSelectCategory} />

        <FeaturedResourcesSection
          resources={filteredResources}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          searchQuery={searchQuery}
          onResetFilters={handleResetFilters}
          onSelectResource={setSelectedResource}
          studyMaterialsLoading={studyMaterialsLoading}
          studyMaterialsError={studyMaterialsError}
          onRetryStudyMaterials={() => {
            void loadFeaturedStudyMaterials()
          }}
        />

        <FeaturedTemplatesSection
          templates={filteredTemplates}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onPreviewTemplate={setSelectedTemplate}
        />

        <WhyCampusHubSection />
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenInfo={setInfoModalKey}
        onOpenDashboard={onOpenDashboard}
      />

      <ResourcePreviewModal
        resource={selectedResource}
        onClose={() => setSelectedResource(null)}
      />
      <TemplatePreviewModal
        template={selectedTemplate}
        onClose={() => setSelectedTemplate(null)}
      />
      <InfoModal
        infoKey={infoModalKey}
        onClose={() => setInfoModalKey(null)}
      />
    </div>
  )
}
