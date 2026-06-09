import AdminWrapper from '../AdminWrapper'

export const metadata = {
  title: 'Activity Log | Admin | Tessera Maritime',
  description: 'Log aktivitas sistem.',
}

export default function AdminActivityPage() {
  return <AdminWrapper mode="activity" />
}
