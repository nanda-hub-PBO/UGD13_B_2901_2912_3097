export const dynamic = 'force-dynamic'
import AdminWrapper from '../AdminWrapper'

export const metadata = {
  title: 'User Management | Admin | Tessera Maritime',
  description: 'Kelola data pengguna sistem.',
}

export default async function AdminUsersPage() {
  await new Promise((resolve) => setTimeout(resolve, 500))


  return <AdminWrapper mode="users" />
}
