import AdminWrapper from '../AdminWrapper'

export const metadata = {
  title: 'Kendaraan | Admin | Tessera Maritime',
  description: 'Kelola armada kendaraan darat.',
}

export default function AdminVehiclesPage() {
  return <AdminWrapper mode="vehicles" />
}
