import { useState, type FormEvent } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  User,
} from 'lucide-react'
import { Button } from '../components/ui/Button'
import { useAuth } from '../features/account/AuthContext'
import { isValidEmail } from '../features/account/authUtils'
import { AuthLayout } from '../features/account/components/AuthLayout'

interface RegisterPageProps {
  onNavigateLogin: () => void
  onBackHome: () => void
  onRegisterSuccess: () => void
}

export function RegisterPage({
  onNavigateLogin,
  onBackHome,
  onRegisterSuccess,
}: RegisterPageProps) {
  const { signUp } = useAuth()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [verificationEmail, setVerificationEmail] = useState<string | null>(null)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError(null)

    const cleanName = fullName.trim()
    if (cleanName.length < 2) {
      setError('Please enter your full name (at least 2 characters).')
      return
    }
    if (!email.trim() || !isValidEmail(email)) {
      setError('Please enter a valid email address.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match. Please re-enter them.')
      return
    }

    setSubmitting(true)
    const result = await signUp({
      fullName: cleanName,
      email,
      password,
    })
    setSubmitting(false)

    if (result.error) {
      setError(result.error)
      return
    }

    if (result.needsEmailConfirmation) {
      setVerificationEmail(email.trim())
      return
    }

    onRegisterSuccess()
  }

  if (verificationEmail) {
    return (
      <AuthLayout
        title="Verify your email"
        subtitle="One quick step before entering your Student Dashboard."
        onBackHome={onBackHome}
      >
        <div className="space-y-5">
          <div className="flex items-start gap-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-4 text-sm text-emerald-800 dark:text-emerald-300">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
            <div className="space-y-1.5">
              <p className="font-semibold">Account created successfully!</p>
              <p className="leading-relaxed">
                We sent a confirmation link to <strong>{verificationEmail}</strong>. Please open it to verify your email address, then sign in to CampusHub.
              </p>
            </div>
          </div>

          <p className="text-center text-xs text-[var(--text-muted)]">
            Didn’t see the email? Check your spam or promotions folder.
          </p>

          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={onNavigateLogin}
          >
            Go to Login
          </Button>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join CampusHub to access your personalized Student Dashboard."
      onBackHome={onBackHome}
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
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
            htmlFor="register-name"
            className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
          >
            Full name
          </label>
          <div className="relative">
            <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              id="register-name"
              type="text"
              autoComplete="name"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="Aarav Sharma"
              className="h-11 w-full rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-bg)] pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-brand-purple/50 focus:ring-2 focus:ring-brand-purple/20 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="register-email"
            className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
          >
            Email address
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              id="register-email"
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
          <label
            htmlFor="register-password"
            className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
          >
            Password
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              id="register-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="At least 6 characters"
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

        <div>
          <label
            htmlFor="register-confirm-password"
            className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
          >
            Confirm password
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              id="register-confirm-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Re-enter your password"
              className="h-11 w-full rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-bg)] pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-brand-purple/50 focus:ring-2 focus:ring-brand-purple/20 focus:outline-none"
            />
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
              Creating account...
            </>
          ) : (
            'Create Account'
          )}
        </Button>

        <p className="pt-2 text-center text-sm text-[var(--text-muted)]">
          Already have an account?{' '}
          <button
            type="button"
            onClick={onNavigateLogin}
            className="cursor-pointer font-semibold text-brand-purple hover:underline dark:text-violet-300"
          >
            Login here
          </button>
        </p>
      </form>
    </AuthLayout>
  )
}
