import AdminWrapper from '../AdminWrapper'

export const metadata = {
  title: 'User Management | Admin | Tessera Maritime',
  description: 'Kelola data pengguna sistem.',
}

export default function AdminUsersPage() {
  return <AdminWrapper mode="users" />
}
