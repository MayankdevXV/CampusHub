import { useEffect, useState } from 'react'
import { HomePage } from './pages/HomePage'
import { StudentDashboardPage } from './pages/StudentDashboardPage'

type AppRoute = 'home' | 'dashboard'

function getCurrentRoute(): AppRoute {
  if (typeof window === 'undefined') return 'home'
  const hash = window.location.hash.toLowerCase()
  const path = window.location.pathname.toLowerCase()
  if (hash === '#/dashboard' || path === '/dashboard') {
    return 'dashboard'
  }
  return 'home'
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(getCurrentRoute)

  useEffect(() => {
    const syncRoute = () => setRoute(getCurrentRoute())
    window.addEventListener('hashchange', syncRoute)
    window.addEventListener('popstate', syncRoute)
    return () => {
      window.removeEventListener('hashchange', syncRoute)
      window.removeEventListener('popstate', syncRoute)
    }
  }, [])

  const openDashboard = () => {
    window.location.hash = '#/dashboard'
    setRoute('dashboard')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const openHome = () => {
    if (window.location.pathname.toLowerCase() === '/dashboard') {
      window.history.pushState(null, '', '/')
    } else {
      window.location.hash = ''
    }
    setRoute('home')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  if (route === 'dashboard') {
    return <StudentDashboardPage onBackHome={openHome} />
  }

  return <HomePage onOpenDashboard={openDashboard} />
}

export default App
