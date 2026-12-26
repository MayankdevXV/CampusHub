import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Session, User } from '@supabase/supabase-js'
import { supabase } from '../../lib/supabase'
import { formatAuthError, type UserProfile } from './authUtils'

interface SignUpParams {
  fullName: string
  email: string
  password: string
}

interface SignUpResult {
  error: string | null
  needsEmailConfirmation: boolean
  alreadyRegistered: boolean
}

interface AuthActionResult {
  error: string | null
}

interface AuthContextValue {
  session: Session | null
  user: User | null
  profile: UserProfile | null
  authLoading: boolean
  profileLoading: boolean
  profileError: string | null
  signUp: (params: SignUpParams) => Promise<SignUpResult>
  signIn: (email: string, password: string) => Promise<AuthActionResult>
  signOut: () => Promise<AuthActionResult>
  resetPassword: (email: string) => Promise<AuthActionResult>
  refreshProfile: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [profileLoading, setProfileLoading] = useState(false)
  const [profileError, setProfileError] = useState<string | null>(null)

  const user = session?.user ?? null
  const userId = user?.id ?? null

  // 1. Check existing session once and listen for auth changes.
  // Important: keep onAuthStateChange synchronous (no awaited DB queries inside)
  // to avoid Supabase auth event loops and deadlocks.
  useEffect(() => {
    let mounted = true

    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (!mounted) return
        if (error) {
          console.error('Failed to read Supabase session:', error.message)
          setSession(null)
        } else {
          setSession(data.session)
        }
        setAuthLoading(false)
      })
      .catch((err) => {
        if (!mounted) return
        console.error('Unexpected session error:', err)
        setSession(null)
        setAuthLoading(false)
      })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return
      setSession((prev) => {
        // Avoid redundant state churn when the access token and user are unchanged
        if (
          prev?.access_token === nextSession?.access_token &&
          prev?.user?.id === nextSession?.user?.id
        ) {
          return prev
        }
        return nextSession
      })
      setAuthLoading(false)
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  // 2. Fetch the signed-in student's profile row from public.profiles only when userId changes.
  const fetchProfile = useCallback(async (targetUserId: string) => {
    setProfileLoading(true)
    setProfileError(null)

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', targetUserId)
      .maybeSingle()

    if (error) {
      setProfile(null)
      setProfileError(error.message)
      setProfileLoading(false)
      return
    }

    setProfile((data as UserProfile | null) ?? null)
    setProfileLoading(false)
  }, [])

  useEffect(() => {
    if (!userId) {
      setProfile(null)
      setProfileError(null)
      setProfileLoading(false)
      return
    }

    let cancelled = false

    const load = async () => {
      setProfileLoading(true)
      setProfileError(null)

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle()

      if (cancelled) return

      if (error) {
        setProfile(null)
        setProfileError(error.message)
      } else {
        setProfile((data as UserProfile | null) ?? null)
      }
      setProfileLoading(false)
    }

    void load()

    return () => {
      cancelled = true
    }
  }, [userId])

  const refreshProfile = useCallback(async () => {
    if (!userId) return
    await fetchProfile(userId)
  }, [userId, fetchProfile])

  const signUp = useCallback(
    async ({ fullName, email, password }: SignUpParams): Promise<SignUpResult> => {
      const cleanName = fullName.trim()
      const cleanEmail = email.trim()

      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          // Passed only as display metadata so the DB trigger populates public.profiles.full_name.
          data: {
            full_name: cleanName,
          },
          emailRedirectTo: `${window.location.origin}/login`,
        },
      })

      if (error) {
        return {
          error: formatAuthError(error.message),
          needsEmailConfirmation: false,
          alreadyRegistered: false,
        }
      }

      // Supabase returns an empty identities array when email confirmation is enabled
      // and the email already belongs to an existing account.
      if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        return {
          error: 'An account with this email already exists. Please sign in or reset your password.',
          needsEmailConfirmation: false,
          alreadyRegistered: true,
        }
      }

      return {
        error: null,
        needsEmailConfirmation: !data.session,
        alreadyRegistered: false,
      }
    },
    [],
  )

  const signIn = useCallback(
    async (email: string, password: string): Promise<AuthActionResult> => {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })

      if (error) {
        return { error: formatAuthError(error.message) }
      }

      return { error: null }
    },
    [],
  )

  const signOut = useCallback(async (): Promise<AuthActionResult> => {
    const { error } = await supabase.auth.signOut()

    if (error) {
      return { error: formatAuthError(error.message) }
    }

    setSession(null)
    setProfile(null)
    setProfileError(null)
    return { error: null }
  }, [])

  const resetPassword = useCallback(
    async (email: string): Promise<AuthActionResult> => {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/login`,
      })

      if (error) {
        return { error: formatAuthError(error.message) }
      }

      return { error: null }
    },
    [],
  )

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      user,
      profile,
      authLoading,
      profileLoading,
      profileError,
      signUp,
      signIn,
      signOut,
      resetPassword,
      refreshProfile,
    }),
    [
      session,
      user,
      profile,
      authLoading,
      profileLoading,
      profileError,
      signUp,
      signIn,
      signOut,
      resetPassword,
      refreshProfile,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider.')
  }
  return context
}
