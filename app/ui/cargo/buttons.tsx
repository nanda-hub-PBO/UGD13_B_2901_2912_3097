import Link from 'next/link'
import Icon from '../../components/Icon'
import { deleteCargo } from '../../lib/actions'

export function CreateCargo() {
  return (
    <Link href="?create=true" className="admin-primary-button" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
      <Icon name="plus" />
      <span className="hidden md:block">Add Cargo Data</span>
    </Link>
  )
}

export function UpdateCargo({ id }: { id: string }) {
  return (
    <Link href={{ query: { edit: id } }} className="admin-action edit" aria-label={`Edit ${id}`}>
      <Icon name="edit" />
    </Link>
  )
}

export function DeleteCargo({ id, resi }: { id: string, resi: string }) {
  const deleteCargoWithId = deleteCargo.bind(null, id)

  return (
    <form action={deleteCargoWithId}>
      <button type="submit" className="admin-action delete" aria-label={`Delete ${resi}`}>
        <Icon name="delete" />
      </button>
    </form>
  )
}
