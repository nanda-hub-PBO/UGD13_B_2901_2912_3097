import Icon from '../../components/Icon'
import { formatRupiah, getWorkflowStatusTone } from '../../lib/utils'
import Pagination from './pagination'
import { fetchFilteredCargo, fetchCargoPages } from '../../lib/data'
import { DeleteCargo, UpdateCargo } from './buttons'
import Link from 'next/link'

export default async function CargoTable({
  query,
  currentPage,
}: {
  query: string
  currentPage: number
}) {
  const cargoItems = await fetchFilteredCargo(query, currentPage)
  const totalPages = await fetchCargoPages(query)

  return (
    <>
      <div className="table-wrap admin-table-wrap">
        <table className="fleet-table admin-table">
          <thead>
            <tr>
              <th>NO RESI</th>
              <th>TANGGAL KIRIM</th>
              <th>PENGIRIM</th>
              <th>PENERIMA</th>
              <th>NO TELEPON</th>
              <th>KOTA ASAL</th>
              <th>KOTA TUJUAN</th>
              <th>JENIS BARANG</th>
              <th>NAMA BARANG</th>
              <th>BERAT (KG)</th>
              <th>HARGA/TARIF</th>
              <th>KENDARAAN</th>
              <th>JENIS PENGIRIMAN</th>
              <th>STATUS PENGIRIMAN</th>
              <th>STATUS BARANG</th>
              <th>STATUS TRANSAKSI</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {cargoItems.map((item) => (
              <tr key={item.id}>
                <td>{item.resi}</td>
                <td>{item.shippingDate ? new Date(item.shippingDate).toLocaleDateString() : '-'}</td>
                <td>{item.senderName}</td>
                <td>{item.receiverName}</td>
                <td>{item.phoneNumber || '-'}</td>
                <td>{item.originCity || '-'}</td>
                <td>{item.destinationCity || '-'}</td>
                <td>{item.itemType || '-'}</td>
                <td>{item.itemName}</td>
                <td>{item.itemWeight || '-'}</td>
                <td>{formatRupiah(item.shippingPrice)}</td>
                <td>{item.vehicleType || '-'}</td>
                <td>{item.shippingType || '-'}</td>
                <td>
                  <span className={`status-badge ${getWorkflowStatusTone(item.deliveryStatus)}`}>{item.deliveryStatus}</span>
                </td>
                <td>
                  <span className={`status-badge ${getWorkflowStatusTone(item.itemStatus)}`}>{item.itemStatus}</span>
                </td>
                <td>
                  <span className={`status-badge ${getWorkflowStatusTone(item.transactionStatus)}`}>{item.transactionStatus}</span>
                </td>
                <td>
                  <div className="admin-actions">
                    <UpdateCargo id={item.id} />
                    <DeleteCargo id={item.id} resi={item.resi} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination totalPages={totalPages} />

      {cargoItems.length === 0 ? (
        <div className="empty-state admin-empty-state">Data cargo tidak ditemukan untuk pencarian saat ini.</div>
      ) : null}
    </>
  )
}
