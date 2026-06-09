export const dynamic = 'force-dynamic'
import AdminWrapper from '../AdminWrapper'

export const metadata = {
  title: 'Kendaraan | Admin | Tessera Maritime',
  description: 'Kelola armada kendaraan darat.',
}

export default async function AdminVehiclesPage() {
  await new Promise((resolve) => setTimeout(resolve, 500))


  return <AdminWrapper mode="vehicles" />
}
