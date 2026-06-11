import { vessels, AUTH_STORAGE_KEY, AUTH_EVENT } from './constants'

export function getWorkflowStatusTone(status: string) {
  switch (status) {
    case 'Selesai':
    case 'Sampai Tujuan':
      return 'green'
    case 'Dalam Pengiriman':
      return 'blue'
    case 'Diproses':
      return 'violet'
    case 'Pending':
      return 'yellow'
    default:
      return 'red'
  }
}

export function formatRupiah(amount: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount)
}

const serverAuthSnapshot = Object.freeze({
  isAuthenticated: false,
  isAuthReady: false,
  userRole: null,
})

let cachedAuthSnapshot = serverAuthSnapshot

export function readStoredAuthSession() {
  if (typeof window === 'undefined') {
    return serverAuthSnapshot
  }

  const storedSession = window.sessionStorage.getItem(AUTH_STORAGE_KEY)
  let nextSnapshot

  if (!storedSession) {
    nextSnapshot = {
      isAuthenticated: false,
      isAuthReady: true,
      userRole: null,
    }
  } else {
    try {
      const parsedSession = JSON.parse(storedSession)

      if (parsedSession?.isAuthenticated && parsedSession?.role) {
        nextSnapshot = {
          isAuthenticated: true,
          isAuthReady: true,
          userRole: parsedSession.role,
        }
      }
    } catch {
      window.sessionStorage.removeItem(AUTH_STORAGE_KEY)
    }
  }

  if (!nextSnapshot) {
    nextSnapshot = {
      isAuthenticated: false,
      isAuthReady: true,
      userRole: null,
    }
  }

  if (
    cachedAuthSnapshot.isAuthenticated === nextSnapshot.isAuthenticated &&
    cachedAuthSnapshot.isAuthReady === nextSnapshot.isAuthReady &&
    cachedAuthSnapshot.userRole === nextSnapshot.userRole
  ) {
    return cachedAuthSnapshot
  }

  cachedAuthSnapshot = nextSnapshot
  return cachedAuthSnapshot
}

export function getServerAuthSnapshot() {
  return serverAuthSnapshot
}

export function subscribeAuthSession(callback: () => void) {
  if (typeof window === 'undefined') {
    return () => {}
  }

  const handleStorage = (event: StorageEvent) => {
    if (!event.key || event.key === AUTH_STORAGE_KEY) {
      callback()
    }
  }

  const handleAuthChange = () => {
    callback()
  }

  window.addEventListener('storage', handleStorage)
  window.addEventListener(AUTH_EVENT, handleAuthChange)

  return () => {
    window.removeEventListener('storage', handleStorage)
    window.removeEventListener(AUTH_EVENT, handleAuthChange)
  }
}

export function countByStatus(status: string) {
  return vessels.filter((vessel) => vessel.status === status).length
}

export function getRouteHref(tabId: string) {
  switch (tabId) {
    case 'dashboard':
      return '/dashboard'
    case 'fleet':
      return '/fleet'
    case 'map':
      return '/map'
    case 'analytics':
      return '/analytics'
    case 'admin':
      return '/admin/users'
    default:
      return null
  }
}

export function getTabFromPathname(pathname: string) {
  if (pathname.startsWith('/admin')) {
    return 'admin'
  }
  switch (pathname) {
    case '/dashboard':
      return 'dashboard'
    case '/fleet':
      return 'fleet'
    case '/map':
      return 'map'
    case '/analytics':
      return 'analytics'
    default:
      return null
  }
}

export async function parseApiResponse(response: Response) {
  try {
    return await response.json()
  } catch {
    return {
      message: response.ok
        ? ''
        : `Server mengirim respons yang tidak valid. Status: ${response.status}.`,
    }
  }
}

const cargoLetterFields = new Set([
  'senderName',
  'receiverName',
  'originCity',
  'destinationCity',
  'itemType',
  'itemName',
  'vehicleType',
])

export function cleanCargoFormValue(field: string, value: string) {
  if (cargoLetterFields.has(field)) {
    return value.replace(/[^A-Za-z ]/g, '')
  }

  if (field === 'phoneNumber' || field === 'shippingPrice') {
    return value.replace(/\D/g, '')
  }

  if (field === 'itemWeight') {
    return value.replace(/[^\d.,]/g, '')
  }

  return value
}

export function cleanVehicleFormValue(field: string, value: string) {
  if (field === 'code') {
    return value.toUpperCase().replace(/[^A-Z0-9-]/g, '')
  }

  if (field === 'capacity') {
    return value.replace(/[^A-Za-z0-9 ]/g, '')
  }

  return value
}

const viewTransitionCache = new Map()

export function getViewTransitionPromise(viewKey: string) {
  const cachedPromise = viewTransitionCache.get(viewKey)

  if (cachedPromise) {
    return cachedPromise
  }

  const promise = new Promise((resolve) => {
    setTimeout(resolve, 450)
  })

  viewTransitionCache.set(viewKey, promise)
  return promise
}
