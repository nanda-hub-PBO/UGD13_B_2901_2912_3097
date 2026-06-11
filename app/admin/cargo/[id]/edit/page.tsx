import { Metadata } from 'next'
import EditCargoForm from '../../../../ui/cargo/edit-form'
import Link from 'next/link'
import Icon from '../../../../components/Icon'
import { fetchCargoById } from '@/app/lib/data'
import { notFound } from 'next/navigation'
export const metadata: Metadata = {
  title: 'Edit Cargo | Admin | Tessera Maritime',
}

export default async function EditCargoPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params
  const id = params.id

  // Fetch the specific cargo from the database
  const cargo = await fetchCargoById(id)

  if (!cargo) {
    notFound()
  }

  return (
    <section className="console-section admin-section">
      <div style={{ marginBottom: '16px' }}>
        <Link href="/admin/cargo" className="admin-switch" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          <Icon name="chevron-left" /> Kembali ke Data Cargo
        </Link>
      </div>
      <div className="admin-modal" style={{ position: 'relative', margin: '0 auto', display: 'block' }}>
        <div className="panel-header" style={{ marginBottom: '1rem', padding: '16px' }}>
          <div className="admin-title-row">
            <span className="admin-title-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </span>
            <div>
              <h2>EDIT DATA CARGO</h2>
              <p>Perbarui informasi data kargo {cargo.resi}.</p>
            </div>
          </div>
        </div>

        <div style={{ padding: '0 16px 16px' }}>
          <EditCargoForm cargo={cargo} />
        </div>
      </div>
    </section>
  )
}
