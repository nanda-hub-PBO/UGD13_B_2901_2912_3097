'use client'

import Link from 'next/link'
import { workflowStatuses } from '../../lib/constants'
import { updateCargo } from '../../lib/actions'
import { Cargo } from '../../lib/definitions'
import { useActionState, useState, useTransition } from 'react'

export default function EditCargoForm({ cargo }: { cargo: Cargo }) {
  const initialState = { message: null, errors: {} };
  const updateCargoWithId = async (prevState: any, formData: FormData) => {
    return await updateCargo(cargo.id, prevState, formData)
  }
  const [state, formAction] = useActionState(updateCargoWithId, initialState);
  const [isPending, startTransition] = useTransition();

  const [formError, setFormError] = useState('')

  const handleChange = () => {
    if (formError) {
      setFormError('')
    }
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    
    const trimmedSenderName = (formData.get('senderName')?.toString() || '').trim()
    const trimmedReceiverName = (formData.get('receiverName')?.toString() || '').trim()
    const trimmedItemName = (formData.get('itemName')?.toString() || '').trim()
    const trimmedPhoneNumber = (formData.get('phoneNumber')?.toString() || '').trim()
    const trimmedOriginCity = (formData.get('originCity')?.toString() || '').trim()
    const trimmedDestinationCity = (formData.get('destinationCity')?.toString() || '').trim()
    const trimmedItemType = (formData.get('itemType')?.toString() || '').trim()
    const trimmedVehicleType = (formData.get('vehicleType')?.toString() || '').trim()
    const trimmedItemWeight = (formData.get('itemWeight')?.toString() || '').trim()
    const trimmedShippingPrice = (formData.get('shippingPrice')?.toString() || '').trim()
    const shippingDate = formData.get('shippingDate')?.toString()

    const itemWeight = Number(trimmedItemWeight.replace(',', '.'))
    const shippingPrice = Number(trimmedShippingPrice)

    const lettersOnlyPattern = /^[a-zA-Z\s]+$/
    const digitsOnlyPattern = /^\d+$/
    const decimalNumberPattern = /^[\d.,]+$/

    if (!trimmedSenderName || !trimmedReceiverName || !trimmedItemName || !trimmedPhoneNumber || !trimmedOriginCity || !trimmedDestinationCity || !trimmedItemType || !trimmedVehicleType || !shippingDate || !trimmedItemWeight || !trimmedShippingPrice) {
      setFormError('Semua data cargo wajib diisi dengan lengkap.')
      return
    }

    const invalidLetterField = [
      [trimmedSenderName, 'Nama pengirim'],
      [trimmedReceiverName, 'Nama penerima'],
      [trimmedOriginCity, 'Kota asal'],
      [trimmedDestinationCity, 'Kota tujuan'],
      [trimmedItemType, 'Jenis barang'],
      [trimmedItemName, 'Nama barang'],
      [trimmedVehicleType, 'Jenis kendaraan'],
    ].find(([value]) => !lettersOnlyPattern.test(value))

    if (invalidLetterField) {
      setFormError(`${invalidLetterField[1]} hanya boleh berisi huruf dan spasi.`)
      return
    }

    if (trimmedSenderName.toLowerCase() === trimmedReceiverName.toLowerCase()) {
      setFormError('Nama pengirim dan nama penerima tidak boleh sama.')
      return
    }

    if (!digitsOnlyPattern.test(trimmedPhoneNumber)) {
      setFormError('Nomor telepon hanya boleh berisi angka.')
      return
    }

    if (!trimmedPhoneNumber.startsWith('08') || trimmedPhoneNumber.length < 10 || trimmedPhoneNumber.length > 13) {
      setFormError('Nomor telepon harus diawali dengan \'08\' dan terdiri dari 10 hingga 13 digit.')
      return
    }

    if (trimmedOriginCity.toLowerCase() === trimmedDestinationCity.toLowerCase()) {
      setFormError('Kota asal dan kota tujuan tidak boleh sama.')
      return
    }

    if (!decimalNumberPattern.test(trimmedItemWeight)) {
      setFormError('Berat barang hanya boleh berisi angka. Gunakan koma atau titik untuk desimal.')
      return
    }

    if (!Number.isFinite(itemWeight) || itemWeight <= 0) {
      setFormError('Berat barang harus berupa angka yang valid dan lebih dari 0.')
      return
    }

    if (!digitsOnlyPattern.test(trimmedShippingPrice)) {
      setFormError('Harga pengiriman hanya boleh berisi angka.')
      return
    }

    if (!Number.isFinite(shippingPrice) || shippingPrice <= 0) {
      setFormError('Harga pengiriman harus berupa angka yang valid dan lebih besar dari 0.')
      return
    }

    setFormError('')
    
    startTransition(() => {
      formAction(formData)
    })
  }

  return (
    <form onSubmit={handleSubmit} className="admin-user-form" noValidate>
      <div className="admin-form-grid">
        <label className="admin-form-field">
          <span>Id Pengiriman / No Resi</span>
          <input type="text" name="resi" defaultValue={cargo.resi} disabled style={{opacity: 0.7}} />
        </label>
        <label className="admin-form-field">
          <span>Tanggal Kirim</span>
          <input type="date" name="shippingDate" defaultValue={cargo.shippingDate} required onChange={handleChange} />
        </label>
        <label className="admin-form-field">
          <span>Nama Pengirim</span>
          <input type="text" name="senderName" defaultValue={cargo.senderName} required onChange={handleChange} />
        </label>
        <label className="admin-form-field">
          <span>Nama Penerima</span>
          <input type="text" name="receiverName" defaultValue={cargo.receiverName} required onChange={handleChange} />
        </label>
        <label className="admin-form-field">
          <span>No Telepon</span>
          <input type="tel" name="phoneNumber" inputMode="numeric" defaultValue={cargo.phoneNumber} required onChange={handleChange} />
        </label>
        <label className="admin-form-field">
          <span>Kota Asal</span>
          <input type="text" name="originCity" defaultValue={cargo.originCity} required onChange={handleChange} />
        </label>
        <label className="admin-form-field">
          <span>Kota Tujuan</span>
          <input type="text" name="destinationCity" defaultValue={cargo.destinationCity} required onChange={handleChange} />
        </label>
        <label className="admin-form-field">
          <span>Jenis Barang</span>
          <input type="text" name="itemType" defaultValue={cargo.itemType} required onChange={handleChange} />
        </label>
        <label className="admin-form-field">
          <span>Nama Barang</span>
          <input type="text" name="itemName" defaultValue={cargo.itemName} required onChange={handleChange} />
        </label>
        <label className="admin-form-field">
          <span>Berat Barang (Kg)</span>
          <input type="text" name="itemWeight" inputMode="decimal" defaultValue={cargo.itemWeight} required onChange={handleChange} />
        </label>
        <label className="admin-form-field">
          <span>Harga/Tarif Pengiriman</span>
          <input type="text" name="shippingPrice" inputMode="numeric" defaultValue={cargo.shippingPrice} required onChange={handleChange} />
        </label>
        <label className="admin-form-field">
          <span>Jenis Kendaraan</span>
          <input type="text" name="vehicleType" defaultValue={cargo.vehicleType} required onChange={handleChange} />
        </label>
        <label className="admin-form-field">
          <span>Jenis Pengiriman</span>
          <select name="shippingType" defaultValue={cargo.shippingType} onChange={handleChange}>
            <option value="Biasa">Biasa</option>
            <option value="Cepat">Cepat</option>
            <option value="Vvip">Vvip</option>
          </select>
        </label>
        <label className="admin-form-field">
          <span>Status Pengiriman</span>
          <select name="deliveryStatus" defaultValue={cargo.deliveryStatus} onChange={handleChange}>
            {workflowStatuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </label>
        <label className="admin-form-field">
          <span>Status Barang</span>
          <select name="itemStatus" defaultValue={cargo.itemStatus} onChange={handleChange}>
            {workflowStatuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </label>
        <label className="admin-form-field">
          <span>Status Transaksi</span>
          <select name="transactionStatus" defaultValue={cargo.transactionStatus} onChange={handleChange}>
            {workflowStatuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </label>
        <label className="admin-form-field" style={{ gridColumn: '1 / -1' }}>
          <span>Deskripsi/Catatan Barang</span>
          <textarea name="description" rows={3} defaultValue={cargo.description} onChange={handleChange}></textarea>
        </label>
      </div>

      {(formError || state.message) && <div className="admin-form-error">{formError || state.message}</div>}

      <div className="admin-form-actions">
        <Link href="/admin/cargo" className="admin-secondary-button" style={{textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
          Cancel
        </Link>
        <button type="submit" className="admin-primary-button" disabled={isPending}>
          {isPending ? 'Menyimpan...' : 'Update Cargo'}
        </button>
      </div>
    </form>
  )
}
