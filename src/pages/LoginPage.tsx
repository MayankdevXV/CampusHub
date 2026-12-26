import { useState, type FormEvent } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
} from 'lucide-react'
import { Button } from '../components/ui/Button'
import { useAuth } from '../features/account/AuthContext'
import { isValidEmail } from '../features/account/authUtils'
import { AuthLayout } from '../features/account/components/AuthLayout'

interface LoginPageProps {
  onNavigateRegister: () => void
  onBackHome: () => void
  onLoginSuccess: () => void
}

export function LoginPage({
  onNavigateRegister,
  onBackHome,
  onLoginSuccess,
}: LoginPageProps) {
  const { signIn, resetPassword } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [forgotMode, setForgotMode] = useState(false)
  const [resetSent, setResetSent] = useState(false)

  const handleLoginSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError(null)

    if (!email.trim()) {
      setError('Please enter your email address.')
      return
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.')
      return
    }
    if (!password) {
      setError('Please enter your password.')
      return
    }

    setSubmitting(true)
    const { error: signInError } = await signIn(email, password)
    setSubmitting(false)

    if (signInError) {
      setError(signInError)
      return
    }

    onLoginSuccess()
  }

  const handleResetSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError(null)
    setResetSent(false)

    if (!email.trim()) {
      setError('Please enter your account email address.')
      return
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.')
      return
    }

    setSubmitting(true)
    const { error: resetError } = await resetPassword(email)
    setSubmitting(false)

    if (resetError) {
      setError(resetError)
      return
    }

    setResetSent(true)
  }

  if (forgotMode) {
    return (
      <AuthLayout
        title="Reset your password"
        subtitle="We’ll email you a link to reset your CampusHub password."
        onBackHome={onBackHome}
      >
        {resetSent ? (
          <div className="space-y-5">
            <div className="flex items-start gap-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-4 text-sm text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
              <p>
                If an account exists for <strong>{email.trim()}</strong>, a password reset link has been sent. Please check your inbox and spam folder.
              </p>
            </div>

            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => {
                setForgotMode(false)
                setResetSent(false)
                setError(null)
              }}
            >
              Back to Login
            </Button>
          </div>
        ) : (
          <form onSubmit={handleResetSubmit} className="space-y-4" noValidate>
            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-2xl border border-brand-coral/35 bg-brand-coral/12 p-3.5 text-sm text-rose-700 dark:text-rose-300"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="reset-email"
                className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
              >
                Email address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  id="reset-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="student@college.edu"
                  className="h-11 w-full rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-bg)] pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-brand-purple/50 focus:ring-2 focus:ring-brand-purple/20 focus:outline-none"
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending link...
                </>
              ) : (
                'Send Reset Link'
              )}
            </Button>

            <button
              type="button"
              onClick={() => {
                setForgotMode(false)
                setError(null)
              }}
              className="w-full cursor-pointer py-1 text-center text-sm font-semibold text-brand-purple hover:underline dark:text-violet-300"
            >
              Back to Login
            </button>
          </form>
        )}
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to access your CampusHub Student Dashboard."
      onBackHome={onBackHome}
    >
      <form onSubmit={handleLoginSubmit} className="space-y-4" noValidate>
        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-2xl border border-brand-coral/35 bg-brand-coral/12 p-3.5 text-sm text-rose-700 dark:text-rose-300"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div>
          <label
            htmlFor="login-email"
            className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
          >
            Email address
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="student@college.edu"
              className="h-11 w-full rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-bg)] pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-brand-purple/50 focus:ring-2 focus:ring-brand-purple/20 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor="login-password"
              className="block text-sm font-semibold text-[var(--text-primary)]"
            >
              Password
            </label>
            <button
              type="button"
              onClick={() => {
                setForgotMode(true)
                setError(null)
              }}
              className="cursor-pointer text-xs font-semibold text-brand-blue hover:underline dark:text-blue-300"
            >
              Forgot password?
            </button>
          </div>
          <div className="relative">
            <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              className="h-11 w-full rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-bg)] pr-11 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-brand-purple/50 focus:ring-2 focus:ring-brand-purple/20 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute top-1/2 right-2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="mt-2 w-full"
          disabled={submitting}
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Signing in...
            </>
          ) : (
            'Login'
          )}
        </Button>

        <p className="pt-2 text-center text-sm text-[var(--text-muted)]">
          New to CampusHub?{' '}
          <button
            type="button"
            onClick={onNavigateRegister}
            className="cursor-pointer font-semibold text-brand-purple hover:underline dark:text-violet-300"
          >
            Create an account
          </button>
        </p>
      </form>
    </AuthLayout>
  )
}
