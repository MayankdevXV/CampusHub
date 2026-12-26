/**
 * TypeScript definitions matching the live Supabase `public.study_materials` table.
 */
export type StudyMaterialCategory =
  | 'study-materials'
  | 'student-tools'
  | 'useful-websites'
  | 'projects'
  | 'career-resources'

export interface StudyMaterial {
  id: string
  title: string
  description: string
  category: StudyMaterialCategory
  subject: string | null
  level: string | null
  format: string
  highlights: string[]
  resource_url: string | null
  is_featured: boolean
  is_published: boolean
  created_at: string
  updated_at: string
}

export class StudyMaterialsError extends Error {
  readonly code?: string

  constructor(message: string, code?: string) {
    super(message)
    this.name = 'StudyMaterialsError'
    this.code = code
  }
}
