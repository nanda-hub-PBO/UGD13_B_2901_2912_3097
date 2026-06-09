import { redirect } from 'next/navigation'

export const metadata = {
  title: 'Admin Panel | Tessera Maritime',
  description: 'User management, activity logs, cargo data, and vehicle fleet administrative controls.',
}

export default function AdminPage() {
  redirect('/admin/users')
}
