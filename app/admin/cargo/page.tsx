import AdminWrapper from '../AdminWrapper'

export const metadata = {
  title: 'Cargo Data | Admin | Tessera Maritime',
  description: 'Kelola data kargo dan pengiriman.',
}

export default function AdminCargoPage() {
  return <AdminWrapper mode="cargo" />
}
