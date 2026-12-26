import type { User } from '@supabase/supabase-js'

export interface UserProfile {
  id: string
  full_name?: string | null
  email?: string | null
  avatar_url?: string | null
  role?: string | null
  [key: string]: unknown
}

export function getDisplayName(user: User | null, profile: UserProfile | null): string {
  const fromProfile = typeof profile?.full_name === 'string' ? profile.full_name.trim() : ''
  if (fromProfile) return fromProfile

  const fromMetadata =
    typeof user?.user_metadata?.full_name === 'string'
      ? user.user_metadata.full_name.trim()
      : ''
  if (fromMetadata) return fromMetadata

  if (user?.email) {
    return user.email.split('@')[0]
  }

  return 'Student'
}

export function getFirstName(displayName: string): string {
  const trimmed = displayName.trim()
  if (!trimmed) return 'Student'
  return trimmed.split(/\s+/)[0]
}

export function getInitials(displayName: string): string {
  const parts = displayName
    .trim()
    .split(/\s+/)
    .filter(Boolean)

  if (parts.length === 0) return 'S'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export function formatAuthError(message: string): string {
  const lower = message.toLowerCase()

  if (lower.includes('invalid login credentials')) {
    return 'Incorrect email or password. Please check your details and try again.'
  }
  if (lower.includes('email not confirmed')) {
    return 'Please verify your email address before signing in. Check your inbox (and spam folder) for the confirmation link.'
  }
  if (lower.includes('user already registered')) {
    return 'An account with this email already exists. Try signing in instead.'
  }
  if (lower.includes('rate limit') || lower.includes('too many requests')) {
    return 'Too many attempts right now. Please wait a minute and try again.'
  }
  if (lower.includes('password should be at least')) {
    return 'Your password is too short. Please use at least 6 characters.'
  }
  if (lower.includes('failed to fetch') || lower.includes('network')) {
    return 'Unable to reach Supabase right now. Check your internet connection and try again.'
  }

  return message
}
