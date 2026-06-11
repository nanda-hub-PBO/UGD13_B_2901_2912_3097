'use client'

import Link from 'next/link'
import { workflowStatuses } from '../../lib/constants'
import { createCargo } from '../../lib/actions'
import { useActionState, useState, useTransition, useEffect } from 'react'

export default function CreateCargoForm() {
  const initialState = { message: null, errors: {} };
  const [state, formAction] = useActionState(createCargo, initialState);
  const [isPending, startTransition] = useTransition();

  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState('')
  const [generatedResi, setGeneratedResi] = useState('')
  const [currentDate, setCurrentDate] = useState('')

  useEffect(() => {
    const random = Math.floor(100000000 + Math.random() * 900000000).toString().substring(1);
    setGeneratedResi(`RESI-0${random}`)
    
    const today = new Date()
    const yyyy = today.getFullYear()
    const mm = String(today.getMonth() + 1).padStart(2, '0')
    const dd = String(today.getDate()).padStart(2, '0')
    setCurrentDate(`${yyyy}-${mm}-${dd}`)
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name } = e.target
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }))
    }
    if (formError) {
      setFormError('')
    }
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    
    formData.set('resi', generatedResi)
    formData.set('shippingDate', currentDate)

    const trimmedResi = generatedResi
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
    const shippingDate = currentDate

    const itemWeight = Number(trimmedItemWeight.replace(',', '.'))
    const shippingPrice = Number(trimmedShippingPrice)

    const lettersOnlyPattern = /^[a-zA-Z\s]+$/
    const digitsOnlyPattern = /^\d+$/
    const decimalNumberPattern = /^[\d.,]+$/

    const errors: Record<string, string> = {}

    if (!trimmedResi) errors.resi = 'Wajib diisi.'
    if (!shippingDate) errors.shippingDate = 'Wajib diisi.'

    if (!trimmedSenderName) errors.senderName = 'Wajib diisi.'
    else if (!lettersOnlyPattern.test(trimmedSenderName)) errors.senderName = 'Nama pengirim hanya boleh berisi huruf dan spasi.'

    if (!trimmedReceiverName) errors.receiverName = 'Wajib diisi.'
    else if (!lettersOnlyPattern.test(trimmedReceiverName)) errors.receiverName = 'Nama penerima hanya boleh berisi huruf dan spasi.'

    if (!trimmedPhoneNumber) errors.phoneNumber = 'Wajib diisi.'
    else if (!trimmedPhoneNumber.startsWith('08')) errors.phoneNumber = 'Wajib berawalan 08'
    else if (!digitsOnlyPattern.test(trimmedPhoneNumber)) errors.phoneNumber = 'Wajib berawalan 08 dan berisi angka.'
    else if (trimmedPhoneNumber.length < 10 || trimmedPhoneNumber.length > 13) errors.phoneNumber = 'Wajib terdiri dari 10-13 digit.'

    if (!trimmedOriginCity) errors.originCity = 'Wajib diisi.'
    else if (!lettersOnlyPattern.test(trimmedOriginCity)) errors.originCity = 'Kota asal hanya boleh berisi huruf dan spasi.'

    if (!trimmedDestinationCity) errors.destinationCity = 'Wajib diisi.'
    else if (!lettersOnlyPattern.test(trimmedDestinationCity)) errors.destinationCity = 'Kota tujuan hanya boleh berisi huruf dan spasi.'

    if (!trimmedItemType) errors.itemType = 'Wajib diisi.'
    else if (!lettersOnlyPattern.test(trimmedItemType)) errors.itemType = 'Jenis barang hanya boleh berisi huruf dan spasi.'

    if (!trimmedItemName) errors.itemName = 'Wajib diisi.'
    else if (!lettersOnlyPattern.test(trimmedItemName)) errors.itemName = 'Nama barang hanya boleh berisi huruf dan spasi.'

    if (!trimmedItemWeight) errors.itemWeight = 'Wajib diisi.'
    else if (!decimalNumberPattern.test(trimmedItemWeight)) errors.itemWeight = 'Berat barang hanya boleh berisi angka.'
    else if (!Number.isFinite(itemWeight) || itemWeight <= 0) errors.itemWeight = 'Berat barang harus lebih dari 0.'

    if (!trimmedShippingPrice) errors.shippingPrice = 'Wajib diisi.'
    else if (!digitsOnlyPattern.test(trimmedShippingPrice)) errors.shippingPrice = 'Harga pengiriman hanya boleh berisi angka.'
    else if (!Number.isFinite(shippingPrice) || shippingPrice <= 0) errors.shippingPrice = 'Harga pengiriman harus lebih dari 0.'

    if (!trimmedVehicleType) errors.vehicleType = 'Wajib diisi.'

    if (trimmedSenderName && trimmedReceiverName && trimmedSenderName.toLowerCase() === trimmedReceiverName.toLowerCase()) {
      errors.senderName = 'Nama pengirim dan penerima tidak boleh sama.'
      errors.receiverName = 'Nama pengirim dan penerima tidak boleh sama.'
    }

    if (trimmedOriginCity && trimmedDestinationCity && trimmedOriginCity.toLowerCase() === trimmedDestinationCity.toLowerCase()) {
      errors.originCity = 'Kota asal dan tujuan tidak boleh sama.'
      errors.destinationCity = 'Kota asal dan tujuan tidak boleh sama.'
    }

    setFormErrors(errors)

    if (Object.keys(errors).length > 0) {
      setFormError('Beberapa kolom wajib diisi.')
      return
    }

    setFormError('')
    
    startTransition(() => {
      formAction(formData)
    })
  }

  const renderError = (name: string) => {
    if (!formErrors[name]) return null
    return (
      <span style={{ color: '#ff5d86', fontSize: '0.65rem', marginTop: '-2px', fontFamily: '"Space Mono", monospace' }}>
        {formErrors[name]}
      </span>
    )
  }

  const getStyle = (name: string) => {
    return formErrors[name] ? { border: '1px solid #ff5d86' } : {}
  }

  return (
    <form onSubmit={handleSubmit} className="admin-user-form" noValidate>
      <div className="admin-form-grid">
        <label className="admin-form-field">
          <span>Id Pengiriman / No Resi</span>
          <input type="text" name="resi" value={generatedResi} disabled readOnly style={getStyle('resi')} />
        </label>
        <label className="admin-form-field">
          <span>Tanggal Kirim</span>
          <input type="date" name="shippingDate" value={currentDate} disabled readOnly style={getStyle('shippingDate')} />
        </label>
        <label className="admin-form-field">
          <span>Nama Pengirim</span>
          <input type="text" name="senderName" onChange={handleChange} style={getStyle('senderName')} />
          {renderError('senderName')}
        </label>
        <label className="admin-form-field">
          <span>Nama Penerima</span>
          <input type="text" name="receiverName" onChange={handleChange} style={getStyle('receiverName')} />
          {renderError('receiverName')}
        </label>
        <label className="admin-form-field">
          <span>No Telepon</span>
          <input type="tel" name="phoneNumber" inputMode="numeric" onChange={handleChange} style={getStyle('phoneNumber')} />
          {renderError('phoneNumber')}
        </label>
        <label className="admin-form-field">
          <span>Kota Asal</span>
          <input type="text" name="originCity" onChange={handleChange} style={getStyle('originCity')} />
          {renderError('originCity')}
        </label>
        <label className="admin-form-field">
          <span>Kota Tujuan</span>
          <input type="text" name="destinationCity" onChange={handleChange} style={getStyle('destinationCity')} />
          {renderError('destinationCity')}
        </label>
        <label className="admin-form-field">
          <span>Jenis Barang</span>
          <input type="text" name="itemType" onChange={handleChange} style={getStyle('itemType')} />
          {renderError('itemType')}
        </label>
        <label className="admin-form-field">
          <span>Nama Barang</span>
          <input type="text" name="itemName" onChange={handleChange} style={getStyle('itemName')} />
          {renderError('itemName')}
        </label>
        <label className="admin-form-field">
          <span>Berat Barang (Kg)</span>
          <input type="text" name="itemWeight" inputMode="decimal" onChange={handleChange} style={getStyle('itemWeight')} />
          {renderError('itemWeight')}
        </label>
        <label className="admin-form-field">
          <span>Harga/Tarif Pengiriman</span>
          <input type="text" name="shippingPrice" inputMode="numeric" onChange={handleChange} style={getStyle('shippingPrice')} />
          {renderError('shippingPrice')}
        </label>
        <label className="admin-form-field">
          <span>Jenis Kendaraan</span>
          <input type="text" name="vehicleType" onChange={handleChange} style={getStyle('vehicleType')} />
          {renderError('vehicleType')}
        </label>
        <label className="admin-form-field">
          <span>Jenis Pengiriman</span>
          <select name="shippingType" defaultValue="Biasa" onChange={handleChange}>
            <option value="Biasa">Biasa</option>
            <option value="Cepat">Cepat</option>
            <option value="Vvip">Vvip</option>
          </select>
        </label>
        <label className="admin-form-field">
          <span>Status Pengiriman</span>
          <select name="deliveryStatus" defaultValue="Diproses" onChange={handleChange}>
            {workflowStatuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </label>
        <label className="admin-form-field">
          <span>Status Barang</span>
          <select name="itemStatus" defaultValue="Pending" onChange={handleChange}>
            {workflowStatuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </label>
        <label className="admin-form-field">
          <span>Status Transaksi</span>
          <select name="transactionStatus" defaultValue="Pending" onChange={handleChange}>
            {workflowStatuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </label>
        <label className="admin-form-field" style={{ gridColumn: '1 / -1' }}>
          <span>Deskripsi/Catatan Barang</span>
          <textarea name="description" rows={3} onChange={handleChange}></textarea>
        </label>
      </div>

      {(formError || state.message) && <div className="admin-form-error">{formError || state.message}</div>}

      <div className="admin-form-actions">
        <Link href="/admin/cargo" className="admin-secondary-button" style={{textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
          Cancel
        </Link>
        <button type="submit" className="admin-primary-button" disabled={isPending}>
          {isPending ? 'Menyimpan...' : 'Add Cargo'}
        </button>
      </div>
    </form>
  )
}
