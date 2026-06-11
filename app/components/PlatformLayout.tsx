'use client'

import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useMemo, useState, useSyncExternalStore, useRef } from 'react'
import Icon from './Icon'
import NavSubmenu from './NavSubmenu'
import NotificationPanel from './NotificationPanel'
import LoginModal from './LoginModal'
import DashboardLoading from '../dashboard/loading'

import {
  tabs,
  authAccounts,
  AUTH_STORAGE_KEY,
  AUTH_EVENT,
  initialNotifications,
} from '../lib/constants'

import {
  getTabFromPathname,
  getRouteHref,
  subscribeAuthSession,
  readStoredAuthSession,
  getServerAuthSnapshot,
} from '../lib/utils'

export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const routeTab = getTabFromPathname(pathname || '')
  
  const [authState, setAuthState] = useState(getServerAuthSnapshot())
  
  useEffect(() => {
    // Read session storage after hydration to prevent mismatches
    const updateAuth = () => setAuthState(readStoredAuthSession())
    updateAuth()
    
    // Subscribe to auth changes
    const unsubscribe = subscribeAuthSession(updateAuth)
    return unsubscribe
  }, [])

  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [loginForm, setLoginForm] = useState({ username: '', password: '' })
  const [loginError, setLoginError] = useState('')
  const [hoveredTab, setHoveredTab] = useState<string | null>(null)
  const [isManualNavigating, setIsManualNavigating] = useState(false)
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const isLoggingOutRef = useRef(false)

  const handleMouseEnterTab = (tabId: string) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
    setHoveredTab(tabId)
  }

  const handleMouseLeaveTab = (tabId: string) => {
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredTab((current) => (current === tabId ? null : current))
    }, 250)
  }
  const [isNotificationOpen, setIsNotificationOpen] = useState(false)
  const [notifications, setNotifications] = useState<any[]>([])

  useEffect(() => {
    async function loadNotifications() {
      try {
        const response = await fetch('/api/notifications')
        const data = await response.json()
        if (data.items) setNotifications(data.items)
      } catch (e) {}
    }
    loadNotifications()
    const interval = setInterval(loadNotifications, 10000)
    return () => clearInterval(interval)
  }, [])

  const { isAuthenticated, isAuthReady, userRole } = authState
  const currentTab = routeTab ?? 'company'

  useEffect(() => {
    const resetNav = () => setIsManualNavigating(false)
    resetNav()
  }, [pathname])

  useEffect(() => {
    let title = 'Tessera Maritime'
    if (currentTab === 'dashboard') title = 'Dashboard | Tessera Maritime'
    else if (currentTab === 'fleet') title = 'Fleet Management | Tessera Maritime'
    else if (currentTab === 'map') title = 'Live Map Tracking | Tessera Maritime'
    else if (currentTab === 'analytics') title = 'Analytics & Report | Tessera Maritime'
    else if (currentTab === 'admin') title = 'Admin Panel | Tessera Maritime'
    else if (currentTab === 'company') title = 'Tessera Maritime | Logistik & Kargo Laut Indonesia'
    
    document.title = title
  }, [currentTab])

  const unreadCount = notifications.filter((item) => !item.read).length
  
  const allowedTabs = useMemo(
    () => (!isAuthenticated
      ? ['company']
      : userRole === 'admin'
        ? ['dashboard', 'fleet', 'map', 'analytics', 'admin']
        : ['dashboard', 'fleet', 'map', 'analytics']),
    [isAuthenticated, userRole]
  )
  
  const visibleTabs = useMemo(() => tabs.filter((tab) => allowedTabs.includes(tab.id)), [allowedTabs])

  useEffect(() => {
    if (!isNotificationOpen) return undefined
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsNotificationOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isNotificationOpen])

  useEffect(() => {
    if (!isAuthReady || isAuthenticated || pathname === '/') {
      if (pathname === '/') isLoggingOutRef.current = false
      return
    }
    // Only redirect if the path is actually one of our protected routes
    if (!routeTab) return

    if (isLoggingOutRef.current) return
    router.replace('/')
    setTimeout(() => setIsLoginOpen(true), 0)
  }, [isAuthReady, isAuthenticated, pathname, router, routeTab])

  useEffect(() => {
    if (!isLoginOpen) return undefined
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsLoginOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isLoginOpen])

  const toggleNotificationPanel = () => setIsNotificationOpen((current) => !current)
  const closeNotificationPanel = () => setIsNotificationOpen(false)

  const handleMarkAllRead = () => {
    notifications.filter(n => !n.read).forEach(async (n) => {
      await fetch('/api/notifications', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: n.id })
      })
    })
    setNotifications((current) => current.map((item) => ({ ...item, read: true })))
  }

  const handleToggleRead = async (id: string) => {
    await fetch('/api/notifications', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    })
    setNotifications((current) =>
      current.map((item) => (item.id === id ? { ...item, read: true } : item))
    )
  }

  const handleLoginFormChange = (field: string, value: string) => {
    setLoginForm((current) => ({ ...current, [field]: value }))
  }

  const handleLoginSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    const username = loginForm.username.trim()
    const password = loginForm.password.trim()
    
    setLoginError('')

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      })
      const data = await res.json()

      if (res.ok && data.success) {
        setIsLoginOpen(false)

        fetch('/api/activity', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'login',
            title: 'Logged in to system',
            actor: data.user.name,
            detail: `${data.user.role === 'admin' ? 'Admin' : 'Operator'} masuk ke dashboard Tessera.`
          })
        }).catch(console.error)

        window.sessionStorage.setItem(
          AUTH_STORAGE_KEY,
          JSON.stringify({ isAuthenticated: true, role: data.user.role })
        )
        window.dispatchEvent(new Event(AUTH_EVENT))
        if ((routeTab as any) === 'company' || !routeTab) {
          setIsManualNavigating(true)
          router.push('/dashboard')
        }
      } else {
        setLoginError(data.message || 'Username atau password salah.')
      }
    } catch (error) {
      setLoginError('Terjadi kesalahan saat login.')
    }
  }

  const handleSelectTab = (tabId: string) => {
    if (!isAuthenticated && tabId !== 'company') {
      setIsLoginOpen(true)
      setHoveredTab(null)
      return
    }
    if (!allowedTabs.includes(tabId)) return
    
    setHoveredTab(null)
    const routeHref = getRouteHref(tabId)
    
    if (routeHref) {
      router.push(routeHref)
      return
    }
    if (pathname !== '/') router.push('/')
  }

  const handleOpenCompanyContact = () => {
    if (isAuthenticated || !allowedTabs.includes('company')) return
    setHoveredTab(null)
    if (pathname !== '/') {
      router.push('/#hubungi-kami')
    } else {
      document.getElementById('hubungi-kami')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleOpenLogin = () => {
    setLoginError('')
    setIsLoginOpen(true)
    setHoveredTab(null)
  }

  const handleLogout = () => {
    isLoggingOutRef.current = true
    
    const authSessionString = window.sessionStorage.getItem(AUTH_STORAGE_KEY)
    let roleName = 'Sistem'
    if (authSessionString) {
      try {
        const parsed = JSON.parse(authSessionString)
        roleName = parsed.role === 'admin' ? 'Admin Tessera' : 'User Tessera'
      } catch (e) {}
    }

    fetch('/api/activity', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'logout',
        title: 'Logged out from system',
        actor: roleName,
        detail: 'Session ended from Tessera platform.'
      })
    }).catch(console.error)

    window.sessionStorage.removeItem(AUTH_STORAGE_KEY)
    window.dispatchEvent(new Event(AUTH_EVENT))
    setHoveredTab(null)
    setIsNotificationOpen(false)
    setLoginError('')
    setLoginForm({ username: '', password: '' })
    router.push('/')
  }

  // if (!isAuthReady) return null

  return (
    <main className="platform-shell">
      <div className="platform-frame">
        <header className="platform-navbar">
          <button type="button" className="brand-block" onClick={() => handleSelectTab(isAuthenticated ? 'dashboard' : 'company')}>
            <Image
              className="brand-logo-image"
              src="/tessera-logo.png"
              alt="Tessera logo"
              width={44}
              height={44}
              unoptimized
            />
            <span className="brand-copy">
              <strong>TESSERA</strong>
              <small>MARITIME LOGISTICS SYSTEM</small>
            </span>
          </button>

          <nav className="platform-nav-links" aria-label="Primary navigation">
            {visibleTabs.map((tab) => (
              <div
                key={tab.id}
                className="nav-item-wrap"
                onMouseEnter={() => handleMouseEnterTab(tab.id)}
                onMouseLeave={() => handleMouseLeaveTab(tab.id)}
              >
                <button
                  type="button"
                  className={`nav-link ${currentTab === tab.id ? 'active' : ''} ${hoveredTab === tab.id ? 'hovered' : ''}`}
                  onClick={() => handleSelectTab(tab.id)}
                >
                  {tab.id === 'dashboard' ? <Icon name="dashboard" /> : null}
                  {tab.id === 'fleet' ? <Icon name="fleet" /> : null}
                  {tab.id === 'map' ? <Icon name="map" /> : null}
                  {tab.id === 'analytics' ? <Icon name="analytics" /> : null}
                  {tab.label}
                </button>
                {hoveredTab === tab.id ? <NavSubmenu tabId={tab.id as any} onSelectTab={handleSelectTab} /> : null}
              </div>
            ))}
          </nav>

          <div className="platform-actions">
            {isAuthenticated ? (
              <>
                <button
                  type="button"
                  className={`nav-icon-button ${isNotificationOpen ? 'active' : ''}`}
                  aria-label="Notifications"
                  aria-expanded={isNotificationOpen}
                  onClick={toggleNotificationPanel}
                >
                  <Icon name="bell" />
                  {unreadCount > 0 ? <span className="notify-dot" /> : null}
                </button>
                {userRole === 'admin' ? (
                  <button
                    type="button"
                    className={`btn-admin-modern ${currentTab === 'admin' ? 'active' : ''}`}
                    onClick={() => handleSelectTab('admin')}
                  >
                    <Icon name="user" />
                    <span>Admin</span>
                  </button>
                ) : null}
                <button type="button" className="btn-logout-modern" onClick={handleLogout} aria-label="Logout">
                  <Icon name="logout" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <button type="button" className="btn-contact-modern" onClick={handleOpenCompanyContact}>
                  <Icon name="mail" />
                  <span>Hubungi Kami</span>
                </button>
                <button type="button" className="btn-admin-modern" onClick={handleOpenLogin} aria-label="Login">
                  <Icon name="login" />
                  <span>Login</span>
                </button>
              </>
            )}
          </div>
        </header>
        {isManualNavigating ? <DashboardLoading /> : (!isAuthenticated && pathname !== '/' && routeTab) ? null : children}
      </div>

      {isNotificationOpen ? (
        <NotificationPanel
          notifications={notifications}
          unreadCount={unreadCount}
          onClose={closeNotificationPanel}
          onToggleRead={handleToggleRead}
        />
      ) : null}

      {!isAuthenticated && isLoginOpen ? (
        <LoginModal
          username={loginForm.username}
          password={loginForm.password}
          error={loginError}
          onChange={handleLoginFormChange}
          onSubmit={handleLoginSubmit}
          onClose={() => setIsLoginOpen(false)}
        />
      ) : null}
    </main>
  )
}
