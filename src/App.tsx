import { useCallback, useEffect, useState } from 'react'
import { AuthProvider, useAuth } from './features/account/AuthContext'
import { AuthLoadingScreen } from './features/account/components/AuthLoadingScreen'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'
import { StudentDashboardPage } from './pages/StudentDashboardPage'

type AppRoute = 'home' | 'login' | 'register' | 'dashboard'

function getCurrentRoute(): AppRoute {
  if (typeof window === 'undefined') return 'home'

  const hash = window.location.hash.toLowerCase()
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/'

  if (hash === '#/dashboard' || path === '/dashboard') return 'dashboard'
  if (hash === '#/login' || path === '/login') return 'login'
  if (hash === '#/register' || hash === '#/signup' || path === '/register' || path === '/signup') {
    return 'register'
  }

  return 'home'
}

const routeToPath: Record<AppRoute, string> = {
  home: '/',
  login: '/login',
  register: '/register',
  dashboard: '/dashboard',
}

function AppRouter() {
  const { user, authLoading } = useAuth()
  const [route, setRoute] = useState<AppRoute>(getCurrentRoute)

  const navigate = useCallback((nextRoute: AppRoute, replace = false) => {
    const targetPath = routeToPath[nextRoute]
    if (replace) {
      window.history.replaceState(null, '', targetPath)
    } else if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState(null, '', targetPath)
    }
    setRoute(nextRoute)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  useEffect(() => {
    const syncRoute = () => setRoute(getCurrentRoute())
    window.addEventListener('hashchange', syncRoute)
    window.addEventListener('popstate', syncRoute)
    return () => {
      window.removeEventListener('hashchange', syncRoute)
      window.removeEventListener('popstate', syncRoute)
    }
  }, [])

  // Route guards once initial Supabase session check finishes
  useEffect(() => {
    if (authLoading) return

    if (route === 'dashboard' && !user) {
      navigate('login', true)
      return
    }

    if ((route === 'login' || route === 'register') && user) {
      navigate('dashboard', true)
    }
  }, [authLoading, route, user, navigate])

  // Prevent flashing private dashboard or auth screens while checking session
  if (authLoading && route !== 'home') {
    return <AuthLoadingScreen />
  }

  if (route === 'dashboard') {
    if (!user) return <AuthLoadingScreen />
    return <StudentDashboardPage onBackHome={() => navigate('home')} />
  }

  if (route === 'login') {
    if (user) return <AuthLoadingScreen />
    return (
      <LoginPage
        onNavigateRegister={() => navigate('register')}
        onBackHome={() => navigate('home')}
        onLoginSuccess={() => navigate('dashboard', true)}
      />
    )
  }

  if (route === 'register') {
    if (user) return <AuthLoadingScreen />
    return (
      <RegisterPage
        onNavigateLogin={() => navigate('login')}
        onBackHome={() => navigate('home')}
        onRegisterSuccess={() => navigate('dashboard', true)}
      />
    )
  }

  return (
    <HomePage
      onOpenDashboard={() => navigate('dashboard')}
      onOpenLogin={() => navigate('login')}
      onOpenRegister={() => navigate('register')}
    />
  )
}

export function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  )
}

export default App
