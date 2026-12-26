import type { DashboardResourceItem } from '../../types/dashboard'
import type { AccentTone, ResourceItem } from '../../types/homepage'
import type { StudyMaterial } from './types'

const categoryLabels: Record<StudyMaterial['category'], string> = {
  'study-materials': 'Study Materials',
  'student-tools': 'Student Tools',
  'useful-websites': 'Useful Websites',
  projects: 'Projects',
  'career-resources': 'Career Resources',
}

function getToneForMaterial(material: StudyMaterial): AccentTone {
  const hint = `${material.subject ?? ''} ${material.title}`.toLowerCase()
  if (hint.includes('math') || hint.includes('calculus') || hint.includes('algebra')) {
    return 'purple'
  }
  if (hint.includes('physics') || hint.includes('chemistry') || hint.includes('bio')) {
    return 'blue'
  }
  if (hint.includes('program') || hint.includes('code') || hint.includes('data')) {
    return 'indigo'
  }
  return 'purple'
}

function getIconForMaterial(material: StudyMaterial): 'Sigma' | 'Code2' | 'FileText' {
  const hint = `${material.subject ?? ''} ${material.title}`.toLowerCase()
  if (hint.includes('math') || hint.includes('formula')) return 'Sigma'
  if (hint.includes('program') || hint.includes('code') || hint.includes('data')) {
    return 'Code2'
  }
  return 'FileText'
}

function buildMetaLine(material: StudyMaterial): string {
  return [material.format, material.subject, material.level]
    .map((part) => (part ?? '').trim())
    .filter(Boolean)
    .join(' · ')
}

/**
 * Maps a live Supabase `study_materials` row to the existing Homepage ResourceItem
 * card shape so FeaturedResourcesSection and ResourcePreviewModal stay unchanged.
 */
export function mapStudyMaterialToHomepageItem(
  material: StudyMaterial,
): ResourceItem {
  const levelLine = [material.subject, material.level]
    .map((part) => (part ?? '').trim())
    .filter(Boolean)
    .join(' · ')

  return {
    id: material.id,
    title: material.title,
    category: material.category,
    categoryLabel: categoryLabels[material.category] ?? 'Study Materials',
    description: material.description,
    format: material.format,
    level: levelLine || 'All Students',
    tone: getToneForMaterial(material),
    iconName: getIconForMaterial(material),
    highlights: material.highlights,
  }
}

/**
 * Maps a live Supabase `study_materials` row to the existing DashboardResourceItem
 * card shape so we can reuse DashboardResourceCard and DashboardResourceModal unchanged.
 */
export function mapStudyMaterialToDashboardItem(
  material: StudyMaterial,
): DashboardResourceItem {
  const safeCategoryKey: DashboardResourceItem['categoryKey'] =
    material.category === 'student-tools' || material.category === 'useful-websites'
      ? material.category
      : 'study-materials'

  return {
    id: material.id,
    title: material.title,
    categoryLabel: categoryLabels[material.category] ?? 'Study Materials',
    categoryKey: safeCategoryKey,
    description: material.description,
    meta: buildMetaLine(material) || material.format,
    tone: getToneForMaterial(material),
    iconName: getIconForMaterial(material),
    highlights: material.highlights,
  }
}
