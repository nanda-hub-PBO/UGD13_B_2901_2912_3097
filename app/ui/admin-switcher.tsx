'use client'

import { usePathname, useRouter } from 'next/navigation'
import Icon from '../components/Icon'

export default function AdminSwitcher() {
  const pathname = usePathname()
  const router = useRouter()

  const isActive = (path: string) => pathname.includes(path)

  return (
    <div className="admin-switcher">
      <button
        type="button"
        className={`admin-switch ${isActive('/admin/users') ? 'active' : ''}`}
        onClick={() => router.push('/admin/users')}
      >
        <Icon name="users" />
        User Management
      </button>
      <button
        type="button"
        className={`admin-switch ${isActive('/admin/activity') ? 'active' : ''}`}
        onClick={() => router.push('/admin/activity')}
      >
        <Icon name="activity" />
        Activity Log
      </button>
      <button
        type="button"
        className={`admin-switch ${isActive('/admin/cargo') ? 'active' : ''}`}
        onClick={() => router.push('/admin/cargo')}
      >
        <Icon name="ship" />
        Cargo Data
      </button>
      <button
        type="button"
        className={`admin-switch ${isActive('/admin/vehicles') ? 'active' : ''}`}
        onClick={() => router.push('/admin/vehicles')}
      >
        <Icon name="fleet" />
        Kendaraan
      </button>
      <button
        type="button"
        className={`admin-switch ${isActive('/admin/vessels') ? 'active' : ''}`}
        onClick={() => router.push('/admin/vessels')}
      >
        <Icon name="anchor" />
        Armada Kapal
      </button>
    </div>
  )
}
