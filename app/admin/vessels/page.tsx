export const dynamic = 'force-dynamic'
import AdminWrapper from '../AdminWrapper'

export const metadata = {
  title: 'Vessels | Admin | Tessera Maritime',
  description: 'Kelola armada kapal laut.',
}

export default async function AdminVesselsPage() {
  await new Promise((resolve) => setTimeout(resolve, 500))

  return <AdminWrapper mode="vessels" />
}
