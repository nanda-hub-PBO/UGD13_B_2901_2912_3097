import { Metadata } from 'next'
import CargoTable from '../../ui/cargo/table'
import Search from '../../ui/search'
import { CreateCargo } from '../../ui/cargo/buttons'
import AdminSwitcher from '../../ui/admin-switcher'
import CargoModal from '../../ui/cargo/cargo-modal'
import CreateCargoForm from '../../ui/cargo/create-form'
import EditCargoForm from '../../ui/cargo/edit-form'
import { fetchCargoById } from '../../lib/data'

export const metadata: Metadata = {
  title: 'Cargo Data | Admin | Tessera Maritime',
  description: 'Kelola data kargo dan pengiriman.',
}

export default async function AdminCargoPage(
  props: {
    searchParams?: Promise<{
      query?: string
      page?: string
      create?: string
      edit?: string
    }>
  }
) {
  const searchParams = await props.searchParams
  const query = searchParams?.query || ''
  const currentPage = Number(searchParams?.page) || 1
  const isCreate = searchParams?.create === 'true'
  const editId = searchParams?.edit

  let editCargo = null
  if (editId) {
    editCargo = await fetchCargoById(editId)
  }
  
  return (
    <section className="console-section admin-section">
      <AdminSwitcher />
      <div className="panel-card admin-panel">
        <div className="panel-header" style={{ marginBottom: '1rem' }}>
          <div className="admin-title-row">
            <span className="admin-title-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h20"/><path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/><path d="M4 12v-4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M9 16h6"/></svg>
            </span>
            <div>
              <h2>CARGO MANAGEMENT</h2>
              <p>Manajemen pengiriman kargo dan resi.</p>
            </div>
          </div>
          <CreateCargo />
        </div>

        <Search placeholder="Cari No Resi, Pengirim, Penerima..." />

        <CargoTable query={query} currentPage={currentPage} />
      </div>

      {isCreate && (
        <CargoModal title="ADD CARGO DATA" subtitle="Isi form untuk menambahkan data cargo baru ke database.">
          <CreateCargoForm />
        </CargoModal>
      )}

      {editCargo && (
        <CargoModal title="EDIT CARGO DATA" subtitle="Perbarui data cargo di database.">
          <EditCargoForm cargo={editCargo} />
        </CargoModal>
      )}
    </section>
  )
}

