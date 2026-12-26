import type { PostgrestError } from '@supabase/supabase-js'
import { supabase } from '../../lib/supabase'
import { StudyMaterialsError, type StudyMaterial } from './types'

const STUDY_MATERIAL_COLUMNS = [
  'id',
  'title',
  'description',
  'category',
  'subject',
  'level',
  'format',
  'highlights',
  'resource_url',
  'is_featured',
  'is_published',
  'created_at',
  'updated_at',
].join(', ')

function toStudyMaterialsError(error: PostgrestError | unknown): StudyMaterialsError {
  if (error instanceof StudyMaterialsError) {
    return error
  }

  if (typeof error === 'object' && error !== null && 'message' in error) {
    const pgError = error as PostgrestError
    const lower = String(pgError.message ?? '').toLowerCase()

    if (lower.includes('failed to fetch') || lower.includes('network')) {
      return new StudyMaterialsError(
        'Unable to reach Supabase right now. Please check your internet connection and try again.',
        pgError.code,
      )
    }

    if (pgError.code === '42501') {
      return new StudyMaterialsError(
        'You do not have permission to view study materials right now.',
        pgError.code,
      )
    }

    return new StudyMaterialsError(
      pgError.message || 'Failed to load study materials from Supabase.',
      pgError.code,
    )
  }

  return new StudyMaterialsError('An unexpected error occurred while loading study materials.')
}

function normalizeHighlights(row: StudyMaterial): StudyMaterial {
  return {
    ...row,
    highlights: Array.isArray(row.highlights) ? row.highlights : [],
  }
}

/**
 * Fetches all published study materials from Supabase, newest first.
 * Throws a StudyMaterialsError if the database request fails.
 */
export async function fetchStudyMaterials(): Promise<StudyMaterial[]> {
  try {
    const { data, error } = await supabase
      .from('study_materials')
      .select(STUDY_MATERIAL_COLUMNS)
      .eq('is_published', true)
      .order('created_at', { ascending: false })

    if (error) {
      throw toStudyMaterialsError(error)
    }

    return ((data ?? []) as unknown as StudyMaterial[]).map(normalizeHighlights)
  } catch (error) {
    throw toStudyMaterialsError(error)
  }
}

/**
 * Fetches published study materials marked as featured for the homepage, newest first.
 * Throws a StudyMaterialsError if the database request fails.
 */
export async function fetchFeaturedStudyMaterials(): Promise<StudyMaterial[]> {
  try {
    const { data, error } = await supabase
      .from('study_materials')
      .select(STUDY_MATERIAL_COLUMNS)
      .eq('is_published', true)
      .eq('is_featured', true)
      .order('created_at', { ascending: false })

    if (error) {
      throw toStudyMaterialsError(error)
    }

    return ((data ?? []) as unknown as StudyMaterial[]).map(normalizeHighlights)
  } catch (error) {
    throw toStudyMaterialsError(error)
  }
}
