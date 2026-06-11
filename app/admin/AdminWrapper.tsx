'use client'

import { useRouter } from 'next/navigation'
import AdminView from './AdminView'

export default function AdminWrapper({ mode }: { mode: string }) {
  const router = useRouter()

  const handleAdminModeChange = (newMode: string) => {
    if (newMode === 'users') {
      router.push('/admin/users')
    } else if (newMode === 'activity') {
      router.push('/admin/activity')
    } else if (newMode === 'cargo') {
      router.push('/admin/cargo')
    } else if (newMode === 'vehicles') {
      router.push('/admin/vehicles')
    } else if (newMode === 'vessels') {
      router.push('/admin/vessels')
    }
  }

  return <AdminView adminMode={mode} onAdminModeChange={handleAdminModeChange} />
}
