export const dynamic = 'force-dynamic'
import AdminWrapper from '../AdminWrapper'

export const metadata = {
  title: 'Activity Log | Admin | Tessera Maritime',
  description: 'Log aktivitas sistem.',
}

export default async function AdminActivityPage() {
  await new Promise((resolve) => setTimeout(resolve, 500))


  return <AdminWrapper mode="activity" />
}
