'use client'

import { useState, useMemo, useEffect } from 'react'
import Icon from '../components/Icon'
import PaginationControls from '../components/PaginationControls'
import {
  initialUsers,
  cargoLetterFields,
  vehicleCodePattern,
  vehicleCapacityPattern,
  digitsOnlyPattern,
  decimalNumberPattern,
  lettersOnlyPattern,
  vehicleTypes,
  vehicleStatuses,
  activityItems,
  workflowStatuses,
} from '../lib/constants'

import {
  parseApiResponse,
  cleanCargoFormValue,
  cleanVehicleFormValue,
} from '../lib/utils'

function getWorkflowStatusTone(status: string) {
  switch (status) {
    case 'Selesai':
    case 'Sampai Tujuan':
      return 'green'
    case 'Dalam Pengiriman':
      return 'blue'
    case 'Diproses':
      return 'violet'
    case 'Pending':
      return 'yellow'
    default:
      return 'red'
  }
}

function formatRupiah(amount: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount)
}

function getTimeAgo(dateString: string) {
  if (!dateString) return 'Baru saja'
  const date = new Date(dateString)
  const now = new Date()
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000)
  
  if (seconds < 60) return 'Baru saja'
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes} min ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours} hour ago`
  const days = Math.floor(hours / 24)
  return `${days} day ago`
}

export default function AdminView({ adminMode, onAdminModeChange }: any) {
  const [query, setQuery] = useState('')
  const [users, setUsers] = useState(initialUsers)
  const [localActivityItems, setLocalActivityItems] = useState<any[]>([])
  const [isActivityLoading, setIsActivityLoading] = useState(true)

  const fetchActivities = async () => {
    try {
      const response = await fetch('/api/activity')
      const result = await parseApiResponse(response)
      if (result && result.items) {
        setLocalActivityItems(result.items)
      }
    } catch (error) {
      console.error('Failed to fetch activity logs', error)
    } finally {
      setIsActivityLoading(false)
    }
  }

  useEffect(() => {
    fetchActivities()
    const interval = setInterval(fetchActivities, 5000)
    return () => clearInterval(interval)
  }, [])

  const addActivity = async (title: string, detail: string, type: string = 'action') => {
    try {
      await fetch('/api/activity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, title, actor: 'Admin', detail })
      })
      fetchActivities() // Re-fetch immediately to reflect change
    } catch (error) {
      console.error('Failed to post activity', error)
    }
  }
  const [requestedPage, setRequestedPage] = useState(1)
  const [formMode, setFormMode] = useState('add')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedUserId, setSelectedUserId] = useState(null)
  const [formError, setFormError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [formState, setFormState] = useState<any>({
    id: '',
    name: '',
    email: '',
    role: 'Operator',
    status: 'Active',
  })
  const [cargoQuery, setCargoQuery] = useState('')
  const [cargoItems, setCargoItems] = useState<any[]>([])
  const [cargoRequestedPage, setCargoRequestedPage] = useState(1)
  const [cargoError, setCargoError] = useState('')
  const [cargoFormError, setCargoFormError] = useState('')
  const [cargoFeedback, setCargoFeedback] = useState('')
  const [isCargoLoading, setIsCargoLoading] = useState(false)
  const [cargoFormMode, setCargoFormMode] = useState('add')
  const [isCargoFormOpen, setIsCargoFormOpen] = useState(false)
  const [cargoFieldErrors, setCargoFieldErrors] = useState<Record<string, string>>({})
  const [cargoFormState, setCargoFormState] = useState<any>({
    id: '',
    resi: '',
    senderName: '',
    receiverName: '',
    itemName: '',
    deliveryStatus: 'Diproses',
    itemStatus: 'Pending',
    transactionStatus: 'Pending',
    shippingPrice: '',
  })
  const [vehicleQuery, setVehicleQuery] = useState('')
  const [vehicles, setVehicles] = useState<any[]>([])
  const [vehicleRequestedPage, setVehicleRequestedPage] = useState(1)
  const [vehicleError, setVehicleError] = useState('')
  const [vehicleFormError, setVehicleFormError] = useState('')
  const [vehicleFieldErrors, setVehicleFieldErrors] = useState<Record<string, string>>({})
  const [vehicleFeedback, setVehicleFeedback] = useState('')
  const [isVehicleLoading, setIsVehicleLoading] = useState(false)
  const [vehicleFormMode, setVehicleFormMode] = useState('add')
  const [isVehicleFormOpen, setIsVehicleFormOpen] = useState(false)
  const [vehicleFormState, setVehicleFormState] = useState<any>({
    id: '',
    name: '',
    type: vehicleTypes[0],
    code: '',
    capacity: '',
    status: 'Diproses',
  })

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const search = query.toLowerCase()
      return (
        user.name.toLowerCase().includes(search) ||
        user.email.toLowerCase().includes(search) ||
        user.id.toLowerCase().includes(search) ||
        user.role.toLowerCase().includes(search) ||
        user.status.toLowerCase().includes(search)
      )
    })
  }, [query, users])

  const adminPageSize = 4
  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / adminPageSize))
  const currentPage = Math.min(requestedPage, totalPages)
  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * adminPageSize
    return filteredUsers.slice(startIndex, startIndex + adminPageSize)
  }, [adminPageSize, currentPage, filteredUsers])

  const filteredVehicles = useMemo(() => {
    const search = vehicleQuery.trim().toLowerCase()

    if (!search) {
      return vehicles
    }

    return vehicles.filter((vehicle) =>
      [vehicle.name, vehicle.type, vehicle.code, vehicle.capacity, vehicle.status].some((value) =>
        value.toLowerCase().includes(search)
      )
    )
  }, [vehicleQuery, vehicles])

  const cargoPageSize = 4
  const cargoTotalPages = Math.max(1, Math.ceil(cargoItems.length / cargoPageSize))
  const cargoCurrentPage = Math.min(cargoRequestedPage, cargoTotalPages)
  const paginatedCargo = useMemo(() => {
    const startIndex = (cargoCurrentPage - 1) * cargoPageSize
    return cargoItems.slice(startIndex, startIndex + cargoPageSize)
  }, [cargoCurrentPage, cargoItems, cargoPageSize])

  const vehiclePageSize = 4
  const vehicleTotalPages = Math.max(1, Math.ceil(filteredVehicles.length / vehiclePageSize))
  const vehicleCurrentPage = Math.min(vehicleRequestedPage, vehicleTotalPages)
  const paginatedVehicles = useMemo(() => {
    const startIndex = (vehicleCurrentPage - 1) * vehiclePageSize
    return filteredVehicles.slice(startIndex, startIndex + vehiclePageSize)
  }, [filteredVehicles, vehicleCurrentPage, vehiclePageSize])

  useEffect(() => {
    let ignore = false

    async function loadCargo() {
      setIsCargoLoading(true)
      setCargoError('')

      try {
        const response = await fetch(`/api/cargo?query=${encodeURIComponent(cargoQuery)}`, {
          cache: 'no-store',
        })

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}))
          throw new Error(errorData.message || 'Gagal mengambil data cargo.')
        }

        const data = await parseApiResponse(response)

        if (!ignore) {
          setCargoItems(Array.isArray(data.items) ? data.items : [])
        }
      } catch (error) {
        if (!ignore) {
          setCargoError(error.message || 'Gagal mengambil data cargo.')
          setCargoItems([])
        }
      } finally {
        if (!ignore) {
          setIsCargoLoading(false)
        }
      }
    }

    loadCargo()

    return () => {
      ignore = true
    }
  }, [cargoQuery])

  useEffect(() => {
    let ignore = false

    async function loadVehicles() {
      setIsVehicleLoading(true)
      setVehicleError('')

      try {
        const response = await fetch('/api/vehicles', {
          cache: 'no-store',
        })

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}))
          throw new Error(errorData.message || 'Gagal mengambil data kendaraan.')
        }

        const data = await parseApiResponse(response)

        if (!ignore) {
          setVehicles(Array.isArray(data.items) ? data.items : [])
        }
      } catch (error) {
        if (!ignore) {
          setVehicleError(error.message || 'Gagal mengambil data kendaraan.')
          setVehicles([])
        }
      } finally {
        if (!ignore) {
          setIsVehicleLoading(false)
        }
      }
    }

    loadVehicles()

    return () => {
      ignore = true
    }
  }, [])

  const openAddUserForm = () => {
    const lastNumber = users.reduce((maxNumber, user) => {
      const parsedNumber = Number.parseInt(user.id.replace(/\D/g, ''), 10)
      return Number.isNaN(parsedNumber) ? maxNumber : Math.max(maxNumber, parsedNumber)
    }, 0)
    const nextNumber = lastNumber + 1
    const nextId = `U${String(nextNumber).padStart(3, '0')}`

    setFormMode('add')
    setSelectedUserId(null)
    setFormError('')
    setFormState({
      id: nextId,
      name: '',
      email: '',
      role: 'Operator',
      status: 'Active',
    })
    setIsFormOpen(true)
  }

  const handleEditUser = (id) => {
    const selectedUser = users.find((user) => user.id === id)

    if (!selectedUser) {
      return
    }

    setFormMode('edit')
    setSelectedUserId(id)
    setFormError('')
    setFormState({ ...selectedUser })
    setIsFormOpen(true)
  }

  const handleDeleteUser = (id) => {
    setUsers((current) => current.filter((user) => user.id !== id))
    addActivity('User Deleted', `User ${id} was removed from the system`, 'alert')
  }

  const closeUserForm = () => {
    setIsFormOpen(false)
    setSelectedUserId(null)
    setFormError('')
    setFieldErrors({})
  }

  const handleFormChange = (field, value) => {
    setFormState((current) => ({
      ...current,
      [field]: value,
    }))
    setFieldErrors((current) => ({
      ...current,
      [field]: '',
    }))
  }

  const handleSubmitUserForm = (event) => {
    event.preventDefault()

    const trimmedName = formState.name.trim()
    const trimmedEmail = formState.email.trim().toLowerCase()
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    const newErrors: Record<string, string> = {}
    if (!trimmedName) {
      newErrors.name = 'Wajib diisi.'
    } else if (!lettersOnlyPattern.test(trimmedName)) {
      newErrors.name = 'Nama hanya boleh berisi huruf dan spasi.'
    }
    
    if (!trimmedEmail) {
      newErrors.email = 'Wajib diisi.'
    } else if (!trimmedEmail.includes('@')) {
      newErrors.email = 'Email harus memiliki @.'
    } else if (!emailPattern.test(trimmedEmail)) {
      newErrors.email = 'Format email tidak valid.'
    } else if (users.some((user) => user.email.toLowerCase() === trimmedEmail && user.id !== selectedUserId)) {
      newErrors.email = 'Email sudah dipakai user lain.'
    }

    if (Object.keys(newErrors).length > 0) {
      const isCompletelyEmpty = Object.values(newErrors).every((err) => err === 'Wajib diisi.')
      setFieldErrors(newErrors)
      setFormError(isCompletelyEmpty ? 'Beberapa kolom wajib diisi.' : 'Periksa kembali kolom yang diisi.')
      return
    }

    if (formMode === 'add') {
      setUsers((current) => [
        ...current,
        {
          ...formState,
          name: trimmedName,
          email: trimmedEmail,
        },
      ])
      addActivity('New User Added', `User ${trimmedName} was added to the system`, 'action')
    } else {
      setUsers((current) =>
        current.map((user) =>
          user.id === selectedUserId
            ? {
                ...formState,
                name: trimmedName,
                email: trimmedEmail,
              }
            : user
        )
      )
      addActivity('User Updated', `User ${trimmedName} details were updated`, 'action')
    }

    closeUserForm()
  }

  const handleEditCargo = (item) => {
    setCargoFormMode('edit')
    setCargoFormError('')
    setCargoFeedback('')
    setCargoFormState({
      ...item,
      shippingPrice: String(item.shippingPrice ?? ''),
    })
    setIsCargoFormOpen(true)
  }

  const openAddCargoForm = () => {
    const lastNumber = cargoItems.reduce((maxNumber, item) => {
      const parsedNumber = Number.parseInt(item.id.replace(/\D/g, ''), 10)
      return Number.isNaN(parsedNumber) ? maxNumber : Math.max(maxNumber, parsedNumber)
    }, 0)
    const nextNumber = lastNumber + 1

    setCargoFormMode('add')
    setCargoFormError('')
    setCargoFeedback('')
    setCargoFormState({
      id: `C${String(nextNumber).padStart(3, '0')}`,
      resi: `RESI-${String(Date.now()).slice(-6)}${String(nextNumber).padStart(3, '0')}`,
      shippingDate: new Date().toISOString().split('T')[0],
      senderName: '',
      receiverName: '',
      phoneNumber: '',
      originCity: '',
      destinationCity: '',
      itemType: '',
      itemName: '',
      itemWeight: '',
      deliveryStatus: 'Diproses',
      itemStatus: 'Pending',
      transactionStatus: 'Pending',
      shippingPrice: '',
      vehicleType: 'Truk Biasa',
      shippingType: 'Biasa',
      description: '',
    })
    setIsCargoFormOpen(true)
  }

  const closeCargoForm = () => {
    setIsCargoFormOpen(false)
    setCargoFormError('')
    setCargoFieldErrors({})
  }

  const handleCargoFormChange = (field, value) => {
    setCargoFormState((current) => ({
      ...current,
      [field]: value,
    }))
    setCargoFieldErrors((current) => ({
      ...current,
      [field]: '',
    }))
  }

  const handleSubmitCargoForm = async (event) => {
    event.preventDefault()

    const trimmedResi = (cargoFormState.resi || '').trim()
    const trimmedSenderName = (cargoFormState.senderName || '').trim()
    const trimmedReceiverName = (cargoFormState.receiverName || '').trim()
    const trimmedItemName = (cargoFormState.itemName || '').trim()
    const trimmedPhoneNumber = (cargoFormState.phoneNumber || '').trim()
    const trimmedOriginCity = (cargoFormState.originCity || '').trim()
    const trimmedDestinationCity = (cargoFormState.destinationCity || '').trim()
    const trimmedItemType = (cargoFormState.itemType || '').trim()
    const trimmedVehicleType = (cargoFormState.vehicleType || '').trim()
    const trimmedDescription = (cargoFormState.description || '').trim()
    const trimmedItemWeight = String(cargoFormState.itemWeight || '').trim()
    const trimmedShippingPrice = String(cargoFormState.shippingPrice || '').trim()
    const itemWeight = Number(trimmedItemWeight.replace(',', '.'))
    const shippingPrice = Number(trimmedShippingPrice)

    const newErrors: Record<string, string> = {}
    if (!cargoFormState.shippingDate) newErrors.shippingDate = 'Wajib diisi.'
    
    if (!trimmedSenderName) newErrors.senderName = 'Wajib diisi.'
    else if (!lettersOnlyPattern.test(trimmedSenderName)) newErrors.senderName = 'Nama pengirim hanya boleh berisi huruf dan spasi.'

    if (!trimmedReceiverName) newErrors.receiverName = 'Wajib diisi.'
    else if (!lettersOnlyPattern.test(trimmedReceiverName)) newErrors.receiverName = 'Nama penerima hanya boleh berisi huruf dan spasi.'
    else if (trimmedSenderName.toLowerCase() === trimmedReceiverName.toLowerCase()) newErrors.receiverName = 'Nama pengirim dan nama penerima tidak boleh sama.'

    if (!trimmedItemName) newErrors.itemName = 'Wajib diisi.'
    else if (!lettersOnlyPattern.test(trimmedItemName)) newErrors.itemName = 'Nama barang hanya boleh berisi huruf dan spasi.'

    if (!trimmedPhoneNumber || !trimmedPhoneNumber.startsWith('08')) newErrors.phoneNumber = 'Wajib berawalan 08'
    else if (!digitsOnlyPattern.test(trimmedPhoneNumber)) newErrors.phoneNumber = 'Nomor telepon hanya boleh berisi angka.'
    else if (trimmedPhoneNumber.length < 10 || trimmedPhoneNumber.length > 13) newErrors.phoneNumber = 'Nomor telepon harus 10-13 digit.'

    if (!trimmedOriginCity) newErrors.originCity = 'Wajib diisi.'
    else if (!lettersOnlyPattern.test(trimmedOriginCity)) newErrors.originCity = 'Kota asal hanya boleh berisi huruf dan spasi.'

    if (!trimmedDestinationCity) newErrors.destinationCity = 'Wajib diisi.'
    else if (!lettersOnlyPattern.test(trimmedDestinationCity)) newErrors.destinationCity = 'Kota tujuan hanya boleh berisi huruf dan spasi.'
    else if (trimmedOriginCity.toLowerCase() === trimmedDestinationCity.toLowerCase()) newErrors.destinationCity = 'Kota asal dan tujuan tidak boleh sama.'

    if (!trimmedItemType) newErrors.itemType = 'Wajib diisi.'
    else if (!lettersOnlyPattern.test(trimmedItemType)) newErrors.itemType = 'Jenis barang hanya boleh berisi huruf dan spasi.'

    if (!trimmedVehicleType) newErrors.vehicleType = 'Wajib diisi.'
    else if (!lettersOnlyPattern.test(trimmedVehicleType)) newErrors.vehicleType = 'Jenis kendaraan hanya boleh berisi huruf dan spasi.'

    if (!trimmedItemWeight) newErrors.itemWeight = 'Wajib diisi.'
    else if (!decimalNumberPattern.test(trimmedItemWeight)) newErrors.itemWeight = 'Berat barang hanya boleh berisi angka.'
    else if (!Number.isFinite(itemWeight) || itemWeight <= 0) newErrors.itemWeight = 'Berat barang harus lebih dari 0.'

    if (!trimmedShippingPrice) newErrors.shippingPrice = 'Wajib diisi.'
    else if (!digitsOnlyPattern.test(trimmedShippingPrice)) newErrors.shippingPrice = 'Harga pengiriman hanya boleh berisi angka.'
    else if (!Number.isFinite(shippingPrice) || shippingPrice <= 0) newErrors.shippingPrice = 'Harga pengiriman harus lebih dari 0.'

    if (Object.keys(newErrors).length > 0) {
      const isCompletelyEmpty = Object.values(newErrors).every(
        (err) => err === 'Wajib diisi.' || err === 'Wajib berawalan 08'
      )

      setCargoFieldErrors(newErrors)
      setCargoFormError(isCompletelyEmpty ? 'Beberapa kolom wajib diisi.' : 'Periksa kembali kolom yang diisi.')
      return
    }

    try {
      const response = await fetch('/api/cargo', {
        method: cargoFormMode === 'add' ? 'POST' : 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...cargoFormState,
          resi: trimmedResi,
          senderName: trimmedSenderName,
          receiverName: trimmedReceiverName,
          phoneNumber: trimmedPhoneNumber,
          originCity: trimmedOriginCity,
          destinationCity: trimmedDestinationCity,
          itemType: trimmedItemType,
          itemName: trimmedItemName,
          vehicleType: trimmedVehicleType,
          itemWeight,
          description: trimmedDescription,
          shippingPrice,
        }),
      })

      const data = await parseApiResponse(response)

      if (!response.ok) {
        throw new Error(data.message || (cargoFormMode === 'add' ? 'Gagal menambahkan data cargo.' : 'Gagal memperbarui data cargo.'))
      }

      setCargoItems((current) =>
        cargoFormMode === 'add'
          ? [data.item, ...current]
          : current.map((item) => (item.id === data.item.id ? data.item : item))
      )
      setCargoRequestedPage(1)
      setCargoFeedback(
        cargoFormMode === 'add'
          ? `Data cargo ${data.item.resi} berhasil ditambahkan.`
          : `Data cargo ${data.item.resi} berhasil diperbarui.`
      )
      addActivity(
        cargoFormMode === 'add' ? 'Cargo Added' : 'Cargo Updated',
        `Cargo ${data.item.resi} was ${cargoFormMode === 'add' ? 'added' : 'updated'}`,
        'action'
      )
      closeCargoForm()
    } catch (error) {
      setCargoFormError(error.message || (cargoFormMode === 'add' ? 'Gagal menambahkan data cargo.' : 'Gagal memperbarui data cargo.'))
    }
  }

  const handleDeleteCargo = async (id) => {
    try {
      const response = await fetch(`/api/cargo?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      })
      const data = await parseApiResponse(response)

      if (!response.ok) {
        throw new Error(data.message || 'Gagal menghapus data cargo.')
      }

      setCargoItems((current) => current.filter((item) => item.id !== id))
      setCargoFeedback(`Data cargo ${id} berhasil dihapus.`)
      addActivity('Cargo Deleted', `Cargo ${id} was deleted`, 'alert')
    } catch (error) {
      setCargoError(error.message || 'Gagal menghapus data cargo.')
    }
  }

  const handleEditVehicle = (vehicle) => {
    setVehicleFormMode('edit')
    setVehicleFormError('')
    setVehicleFeedback('')
    setVehicleFormState({ ...vehicle })
    setIsVehicleFormOpen(true)
  }

  const openAddVehicleForm = () => {
    const lastNumber = vehicles.reduce((maxNumber, item) => {
      const parsedNumber = Number.parseInt(item.id.replace(/\D/g, ''), 10)
      return Number.isNaN(parsedNumber) ? maxNumber : Math.max(maxNumber, parsedNumber)
    }, 0)
    const nextNumber = lastNumber + 1

    setVehicleFormMode('add')
    setVehicleFormError('')
    setVehicleFeedback('')
    setVehicleFormState({
      id: `K${String(nextNumber).padStart(3, '0')}`,
      name: '',
      type: vehicleTypes[0],
      code: '',
      capacity: '',
      status: 'Diproses',
    })
    setIsVehicleFormOpen(true)
  }

  const closeVehicleForm = () => {
    setIsVehicleFormOpen(false)
    setVehicleFormError('')
    setVehicleFieldErrors({})
  }

  const handleVehicleFormChange = (field, value) => {
    setVehicleFormState((current) => ({
      ...current,
      [field]: value,
    }))
    setVehicleFieldErrors((current) => ({
      ...current,
      [field]: '',
    }))
  }

  const handleSubmitVehicleForm = async (event) => {
    event.preventDefault()

    const trimmedName = (vehicleFormState.name || '').trim()
    const trimmedCode = (vehicleFormState.code || '').trim().toUpperCase()
    const trimmedCapacity = (vehicleFormState.capacity || '').trim()

    const newErrors: Record<string, string> = {}
    
    if (!trimmedName) {
      newErrors.name = 'Wajib diisi.'
    } else if (!lettersOnlyPattern.test(trimmedName)) {
      newErrors.name = 'Nama kendaraan hanya boleh berisi huruf dan spasi.'
    }
    
    if (!trimmedCode) {
      newErrors.code = 'Wajib diisi.'
    } else if (!vehicleCodePattern.test(trimmedCode)) {
      newErrors.code = 'Kode kendaraan harus berisi gabungan huruf dan angka. Contoh: VH-003.'
    }
    
    if (!trimmedCapacity) {
      newErrors.capacity = 'Wajib diisi.'
    } else if (!vehicleCapacityPattern.test(trimmedCapacity)) {
      newErrors.capacity = 'Kapasitas muatan harus berisi gabungan angka dan huruf. Contoh: 2 Ton.'
    }

    if (Object.keys(newErrors).length > 0) {
      const isCompletelyEmpty = Object.values(newErrors).every((err) => err === 'Wajib diisi.')
      setVehicleFieldErrors(newErrors)
      setVehicleFormError(isCompletelyEmpty ? 'Beberapa kolom wajib diisi.' : 'Periksa kembali kolom yang diisi.')
      return
    }

    try {
      const response = await fetch('/api/vehicles', {
        method: vehicleFormMode === 'add' ? 'POST' : 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...vehicleFormState,
          name: trimmedName,
          code: trimmedCode,
          capacity: trimmedCapacity,
        }),
      })

      const data = await parseApiResponse(response)

      if (!response.ok) {
        throw new Error(data.message || (vehicleFormMode === 'add' ? 'Gagal menambahkan data kendaraan.' : 'Gagal memperbarui data kendaraan.'))
      }

      setVehicles((current) =>
        vehicleFormMode === 'add'
          ? [data.item, ...current]
          : current.map((item) => (item.id === data.item.id ? data.item : item))
      )
      setVehicleRequestedPage(1)
      setVehicleFeedback(
        vehicleFormMode === 'add'
          ? `Data kendaraan ${data.item.code} berhasil ditambahkan.`
          : `Data kendaraan ${data.item.code} berhasil diperbarui.`
      )
      addActivity(
        vehicleFormMode === 'add' ? 'Vehicle Added' : 'Vehicle Updated',
        `Vehicle ${data.item.code} was ${vehicleFormMode === 'add' ? 'added' : 'updated'}`,
        'action'
      )
      closeVehicleForm()
    } catch (error) {
      setVehicleFormError(error.message || (vehicleFormMode === 'add' ? 'Gagal menambahkan data kendaraan.' : 'Gagal memperbarui data kendaraan.'))
    }
  }

  const handleDeleteVehicle = async (id) => {
    try {
      const response = await fetch(`/api/vehicles?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      })
      const data = await parseApiResponse(response)

      if (!response.ok) {
        throw new Error(data.message || 'Gagal menghapus data kendaraan.')
      }

      setVehicles((current) => current.filter((item) => item.id !== id))
      setVehicleFeedback(`Data kendaraan ${id} berhasil dihapus.`)
      addActivity('Vehicle Deleted', `Vehicle ${id} was deleted`, 'alert')
    } catch (error) {
      setVehicleError(error.message || 'Gagal menghapus data kendaraan.')
    }
  }

  const liveStats = {
    login: localActivityItems.filter((item) => item.type === 'login').length,
    logout: localActivityItems.filter((item) => item.type === 'logout').length,
    shift: localActivityItems.filter((item) => item.type === 'shift').length,
    action: localActivityItems.filter((item) => item.type === 'action').length,
    alert: localActivityItems.filter((item) => item.type === 'alert').length,
  }

  return (
    <section className="console-section admin-section">
      <div className="admin-switcher">
        <button
          type="button"
          className={`admin-switch ${adminMode === 'users' ? 'active' : ''}`}
          onClick={() => onAdminModeChange('users')}
        >
          <Icon name="users" />
          User Management
        </button>
        <button
          type="button"
          className={`admin-switch ${adminMode === 'activity' ? 'active' : ''}`}
          onClick={() => onAdminModeChange('activity')}
        >
          <Icon name="activity" />
          Activity Log
        </button>
        <button
          type="button"
          className={`admin-switch ${adminMode === 'cargo' ? 'active' : ''}`}
          onClick={() => onAdminModeChange('cargo')}
        >
          <Icon name="ship" />
          Cargo Data
        </button>
        <button
          type="button"
          className={`admin-switch ${adminMode === 'vehicles' ? 'active' : ''}`}
          onClick={() => onAdminModeChange('vehicles')}
        >
          <Icon name="fleet" />
          Kendaraan
        </button>
      </div>

      {adminMode === 'users' ? (
        <div className="panel-card admin-panel">
          <div className="panel-header">
            <div className="admin-title-row">
              <span className="admin-title-icon">
                <Icon name="users" />
              </span>
              <div>
                <h2>USER MANAGEMENT</h2>
                <p>{users.length} total users</p>
              </div>
            </div>
            <button type="button" className="admin-add-button" onClick={openAddUserForm}>
              <Icon name="add-user" />
              Add User
            </button>
          </div>

          <label className="search-field admin-search">
            <Icon name="search" />
            <input
              type="text"
              placeholder="Search by ID, name, email, role, or status..."
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setRequestedPage(1)
              }}
            />
          </label>

          <div className="table-wrap admin-table-wrap">
            <table className="fleet-table admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>NAME</th>
                  <th>EMAIL</th>
                  <th>ROLE</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {paginatedUsers.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`status-badge ${user.role === 'Admin' ? 'violet' : 'blue'}`}>{user.role}</span>
                    </td>
                    <td>
                      <span className={`status-badge ${user.status === 'Active' ? 'green' : 'red'}`}>{user.status}</span>
                    </td>
                    <td>
                      <div className="admin-actions">
                        <button type="button" className="admin-action edit" onClick={() => handleEditUser(user.id)} aria-label={`Edit ${user.name}`}>
                          <Icon name="edit" />
                        </button>
                        <button type="button" className="admin-action delete" onClick={() => handleDeleteUser(user.id)} aria-label={`Delete ${user.name}`}>
                          <Icon name="delete" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <PaginationControls
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filteredUsers.length}
            onPageChange={setRequestedPage}
          />

          {filteredUsers.length === 0 ? (
            <div className="empty-state admin-empty-state">Tidak ada user yang cocok dengan pencarian saat ini.</div>
          ) : null}

          {isFormOpen ? (
            <div className="admin-modal-backdrop" role="presentation" onClick={closeUserForm}>
              <div
                className="admin-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="admin-user-form-title"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="panel-header compact admin-modal-header">
                  <div>
                    <h2 id="admin-user-form-title">{formMode === 'add' ? 'ADD USER' : 'EDIT USER'}</h2>
                    <p>
                      {formMode === 'add'
                        ? 'Tambahkan user baru ke sistem admin.'
                        : `Perbarui data user ${formState.name || formState.id}.`}
                    </p>
                  </div>
                  <button type="button" className="icon-button admin-close-button" onClick={closeUserForm} aria-label="Close user form">
                    <Icon name="delete" />
                  </button>
                </div>

                <form className="admin-user-form" onSubmit={handleSubmitUserForm} noValidate>
                  <div className="admin-form-grid">
                    <label className="admin-form-field">
                      <span>ID User</span>
                      <input type="text" value={formState.id} disabled />
                    </label>
                    <label className="admin-form-field">
                      <span>Nama Lengkap</span>
                      <input
                        type="text"
                        value={formState.name}
                        style={{ borderColor: fieldErrors.name ? '#ff4d4d' : undefined }}
                        onChange={(event) => handleFormChange('name', event.target.value)}
                        placeholder="Masukkan nama user"
                        required
                      />
                    {fieldErrors.name && <span style={{color: '#ff4d4d', fontSize: '12px', marginTop: '-4px'}}>{fieldErrors.name}</span>}
                    </label>
                    <label className="admin-form-field">
                      <span>Email</span>
                      <input
                        type="email"
                        value={formState.email}
                        style={{ borderColor: fieldErrors.email ? '#ff4d4d' : undefined }}
                        onChange={(event) => handleFormChange('email', event.target.value)}
                        placeholder="nama@tessera.com"
                        required
                      />
                    {fieldErrors.email && <span style={{color: '#ff4d4d', fontSize: '12px', marginTop: '-4px'}}>{fieldErrors.email}</span>}
                    </label>
                    <label className="admin-form-field">
                      <span>Role</span>
                      <select value={formState.role} onChange={(event) => handleFormChange('role', event.target.value)}>
                        <option>Admin</option>
                        <option>Operator</option>
                      </select>
                    </label>
                    <label className="admin-form-field">
                      <span>Status</span>
                      <select value={formState.status} onChange={(event) => handleFormChange('status', event.target.value)}>
                        <option>Active</option>
                        <option>Inactive</option>
                      </select>
                    </label>
                  </div>

                  {formError ? <div className="admin-form-error">{formError}</div> : null}

                  <div className="admin-form-actions">
                    <button type="button" className="admin-secondary-button" onClick={closeUserForm}>
                      Cancel
                    </button>
                    <button type="submit" className="admin-primary-button">
                      {formMode === 'add' ? 'Save User' : 'Update User'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          ) : null}
        </div>
      ) : adminMode === 'cargo' ? (
        <div className="panel-card admin-panel">
          <div className="panel-header">
            <div className="admin-title-row">
              <span className="admin-title-icon">
                <Icon name="ship" />
              </span>
              <div>
                <h2>CARGO MANAGEMENT</h2>
                <p>{cargoItems.length} data cargo dari database</p>
              </div>
            </div>
            <button type="button" className="admin-add-button" onClick={openAddCargoForm}>
              <Icon name="add-user" />
              Add Cargo Data
            </button>
          </div>

          <label className="search-field admin-search">
            <Icon name="search" />
            <input
              type="text"
              placeholder="Cari No Resi, Nama Pengirim, Nama Penerima, atau Nama Barang..."
              value={cargoQuery}
              onChange={(event) => {
                setCargoQuery(event.target.value)
                setCargoRequestedPage(1)
                setCargoError('')
                setCargoFeedback('')
              }}
            />
          </label>

          {cargoError ? <div className="admin-form-error">{cargoError}</div> : null}
          {cargoFeedback ? <div className="empty-state admin-empty-state">{cargoFeedback}</div> : null}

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
                {paginatedCargo.map((item) => (
                  <tr key={item.id}>
                    <td>{item.resi}</td>
                    <td>{item.shippingDate || '-'}</td>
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
                        <button type="button" className="admin-action edit" onClick={() => handleEditCargo(item)} aria-label={`Edit ${item.resi}`}>
                          <Icon name="edit" />
                        </button>
                        <button type="button" className="admin-action delete" onClick={() => handleDeleteCargo(item.id)} aria-label={`Delete ${item.resi}`}>
                          <Icon name="delete" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <PaginationControls
            currentPage={cargoCurrentPage}
            totalPages={cargoTotalPages}
            totalItems={cargoItems.length}
            onPageChange={setCargoRequestedPage}
          />

          {!isCargoLoading && cargoItems.length === 0 ? (
            <div className="empty-state admin-empty-state">Data cargo tidak ditemukan untuk keyword saat ini.</div>
          ) : null}

          {isCargoFormOpen ? (
            <div className="admin-modal-backdrop" role="presentation" onClick={closeCargoForm}>
              <div
                className="admin-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="admin-cargo-form-title"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="panel-header compact admin-modal-header">
                  <div>
                    <h2 id="admin-cargo-form-title">{cargoFormMode === 'add' ? 'ADD CARGO DATA' : 'EDIT DATA CARGO'}</h2>
                    <p>{cargoFormMode === 'add' ? 'Isi form untuk menambahkan data cargo baru ke database.' : 'Data lama otomatis ditampilkan dan bisa langsung diperbarui.'}</p>
                  </div>
                  <button type="button" className="icon-button admin-close-button" onClick={closeCargoForm} aria-label="Close cargo form">
                    <Icon name="close" />
                  </button>
                </div>

                <form className="admin-user-form" onSubmit={handleSubmitCargoForm} noValidate>
                  <div className="admin-form-grid">
                    <label className="admin-form-field">
                      <span>Id Pengiriman / No Resi</span>
                      <input type="text" value={cargoFormState.resi || cargoFormState.id} disabled />
                    </label>
                    <label className="admin-form-field">
                      <span>Tanggal Kirim</span>
                      <input type="date" value={cargoFormState.shippingDate || ''}  style={{ borderColor: cargoFieldErrors.shippingDate ? '#ff4d4d' : undefined }} onChange={(event) => handleCargoFormChange('shippingDate', event.target.value)} required />
                    {cargoFieldErrors.shippingDate && <span style={{color: '#ff4d4d', fontSize: '12px', marginTop: '-4px'}}>{cargoFieldErrors.shippingDate}</span>}
</label>
                    <label className="admin-form-field">
                      <span>Nama Pengirim</span>
                      <input type="text" value={cargoFormState.senderName}  style={{ borderColor: cargoFieldErrors.senderName ? '#ff4d4d' : undefined }} onChange={(event) => handleCargoFormChange('senderName', event.target.value)} required />
                    {cargoFieldErrors.senderName && <span style={{color: '#ff4d4d', fontSize: '12px', marginTop: '-4px'}}>{cargoFieldErrors.senderName}</span>}
</label>
                    <label className="admin-form-field">
                      <span>Nama Penerima</span>
                      <input type="text" value={cargoFormState.receiverName}  style={{ borderColor: cargoFieldErrors.receiverName ? '#ff4d4d' : undefined }} onChange={(event) => handleCargoFormChange('receiverName', event.target.value)} required />
                    {cargoFieldErrors.receiverName && <span style={{color: '#ff4d4d', fontSize: '12px', marginTop: '-4px'}}>{cargoFieldErrors.receiverName}</span>}
</label>
                    <label className="admin-form-field">
                      <span>No Telepon</span>
                      <input type="tel" inputMode="numeric" value={cargoFormState.phoneNumber || ''}  style={{ borderColor: cargoFieldErrors.phoneNumber ? '#ff4d4d' : undefined }} onChange={(event) => handleCargoFormChange('phoneNumber', event.target.value)} required />
                    {cargoFieldErrors.phoneNumber && <span style={{color: '#ff4d4d', fontSize: '12px', marginTop: '-4px'}}>{cargoFieldErrors.phoneNumber}</span>}
</label>
                    <label className="admin-form-field">
                      <span>Kota Asal</span>
                      <input type="text" value={cargoFormState.originCity || ''}  style={{ borderColor: cargoFieldErrors.originCity ? '#ff4d4d' : undefined }} onChange={(event) => handleCargoFormChange('originCity', event.target.value)} required />
                    {cargoFieldErrors.originCity && <span style={{color: '#ff4d4d', fontSize: '12px', marginTop: '-4px'}}>{cargoFieldErrors.originCity}</span>}
</label>
                    <label className="admin-form-field">
                      <span>Kota Tujuan</span>
                      <input type="text" value={cargoFormState.destinationCity || ''}  style={{ borderColor: cargoFieldErrors.destinationCity ? '#ff4d4d' : undefined }} onChange={(event) => handleCargoFormChange('destinationCity', event.target.value)} required />
                    {cargoFieldErrors.destinationCity && <span style={{color: '#ff4d4d', fontSize: '12px', marginTop: '-4px'}}>{cargoFieldErrors.destinationCity}</span>}
</label>
                    <label className="admin-form-field">
                      <span>Jenis Barang</span>
                      <input type="text" value={cargoFormState.itemType || ''}  style={{ borderColor: cargoFieldErrors.itemType ? '#ff4d4d' : undefined }} onChange={(event) => handleCargoFormChange('itemType', event.target.value)} required />
                    {cargoFieldErrors.itemType && <span style={{color: '#ff4d4d', fontSize: '12px', marginTop: '-4px'}}>{cargoFieldErrors.itemType}</span>}
</label>
                    <label className="admin-form-field">
                      <span>Nama Barang</span>
                      <input type="text" value={cargoFormState.itemName}  style={{ borderColor: cargoFieldErrors.itemName ? '#ff4d4d' : undefined }} onChange={(event) => handleCargoFormChange('itemName', event.target.value)} required />
                    {cargoFieldErrors.itemName && <span style={{color: '#ff4d4d', fontSize: '12px', marginTop: '-4px'}}>{cargoFieldErrors.itemName}</span>}
</label>
                    <label className="admin-form-field">
                      <span>Berat Barang (Kg)</span>
                      <input type="text" inputMode="decimal" value={cargoFormState.itemWeight || ''}  style={{ borderColor: cargoFieldErrors.itemWeight ? '#ff4d4d' : undefined }} onChange={(event) => handleCargoFormChange('itemWeight', event.target.value)} required />
                    {cargoFieldErrors.itemWeight && <span style={{color: '#ff4d4d', fontSize: '12px', marginTop: '-4px'}}>{cargoFieldErrors.itemWeight}</span>}
</label>
                    <label className="admin-form-field">
                      <span>Harga/Tarif Pengiriman</span>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={cargoFormState.shippingPrice}
                         style={{ borderColor: cargoFieldErrors.shippingPrice ? '#ff4d4d' : undefined }} onChange={(event) => handleCargoFormChange('shippingPrice', event.target.value)}
                        required
                      />
                    {cargoFieldErrors.shippingPrice && <span style={{color: '#ff4d4d', fontSize: '12px', marginTop: '-4px'}}>{cargoFieldErrors.shippingPrice}</span>}
</label>
                    <label className="admin-form-field">
                      <span>Jenis Kendaraan</span>
                      <input type="text" value={cargoFormState.vehicleType || ''}  style={{ borderColor: cargoFieldErrors.vehicleType ? '#ff4d4d' : undefined }} onChange={(event) => handleCargoFormChange('vehicleType', event.target.value)} required />
                    {cargoFieldErrors.vehicleType && <span style={{color: '#ff4d4d', fontSize: '12px', marginTop: '-4px'}}>{cargoFieldErrors.vehicleType}</span>}
</label>
                    <label className="admin-form-field">
                      <span>Jenis Pengiriman</span>
                      <select value={cargoFormState.shippingType || 'Biasa'} onChange={(event) => handleCargoFormChange('shippingType', event.target.value)}>
                        <option value="Biasa">Biasa</option>
                        <option value="Cepat">Cepat</option>
                        <option value="Vvip">Vvip</option>
                      </select>
                    </label>
                    <label className="admin-form-field">
                      <span>Status Pengiriman</span>
                      <select value={cargoFormState.deliveryStatus} onChange={(event) => handleCargoFormChange('deliveryStatus', event.target.value)}>
                        {workflowStatuses.map((status) => (
                          <option key={status}>{status}</option>
                        ))}
                      </select>
                    </label>
                    <label className="admin-form-field">
                      <span>Status Barang</span>
                      <select value={cargoFormState.itemStatus} onChange={(event) => handleCargoFormChange('itemStatus', event.target.value)}>
                        {workflowStatuses.map((status) => (
                          <option key={status}>{status}</option>
                        ))}
                      </select>
                    </label>
                    <label className="admin-form-field">
                      <span>Status Transaksi</span>
                      <select value={cargoFormState.transactionStatus} onChange={(event) => handleCargoFormChange('transactionStatus', event.target.value)}>
                        {workflowStatuses.map((status) => (
                          <option key={status}>{status}</option>
                        ))}
                      </select>
                    </label>
                    <label className="admin-form-field" style={{ gridColumn: '1 / -1' }}>
                      <span>Deskripsi/Catatan Barang</span>
                      <textarea value={cargoFormState.description || ''} onChange={(event) => handleCargoFormChange('description', event.target.value)} rows={3} style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #333', background: '#2a2a2a', color: 'white' }}></textarea>
                    </label>
                  </div>

                  {cargoFormError ? <div className="admin-form-error">{cargoFormError}</div> : null}

                  <div className="admin-form-actions">
                    <button type="button" className="admin-secondary-button" onClick={closeCargoForm}>
                      Cancel
                    </button>
                    <button type="submit" className="admin-primary-button">
                      {cargoFormMode === 'add' ? 'Add Cargo' : 'Update Cargo'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          ) : null}
        </div>
      ) : adminMode === 'vehicles' ? (
        <div className="panel-card admin-panel">
          <div className="panel-header">
            <div className="admin-title-row">
              <span className="admin-title-icon">
                <Icon name="fleet" />
              </span>
              <div>
                <h2>VEHICLE MANAGEMENT</h2>
                <p>{vehicles.length} data kendaraan dari database</p>
              </div>
            </div>
            <button type="button" className="admin-add-button" onClick={openAddVehicleForm}>
              <Icon name="add-user" />
              Add Kendaraan
            </button>
          </div>

          <label className="search-field admin-search">
            <Icon name="search" />
            <input
              type="text"
              placeholder="Cari nama kendaraan, jenis, kode, kapasitas, atau status..."
              value={vehicleQuery}
              onChange={(event) => {
                setVehicleQuery(event.target.value)
                setVehicleRequestedPage(1)
                setVehicleError('')
                setVehicleFeedback('')
              }}
            />
          </label>

          {vehicleError ? <div className="admin-form-error">{vehicleError}</div> : null}
          {vehicleFeedback ? <div className="empty-state admin-empty-state">{vehicleFeedback}</div> : null}

          <div className="table-wrap admin-table-wrap">
            <table className="fleet-table admin-table">
              <thead>
                <tr>
                  <th>NAMA</th>
                  <th>JENIS</th>
                  <th>KODE</th>
                  <th>KAPASITAS</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {paginatedVehicles.map((vehicle) => (
                  <tr key={vehicle.id}>
                    <td>{vehicle.name}</td>
                    <td>{vehicle.type}</td>
                    <td>{vehicle.code}</td>
                    <td>{vehicle.capacity}</td>
                    <td>
                      <span className={`status-badge ${getWorkflowStatusTone(vehicle.status)}`}>{vehicle.status}</span>
                    </td>
                    <td>
                      <div className="admin-actions">
                        <button type="button" className="admin-action edit" onClick={() => handleEditVehicle(vehicle)} aria-label={`Edit ${vehicle.code}`}>
                          <Icon name="edit" />
                        </button>
                        <button type="button" className="admin-action delete" onClick={() => handleDeleteVehicle(vehicle.id)} aria-label={`Delete ${vehicle.code}`}>
                          <Icon name="delete" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <PaginationControls
            currentPage={vehicleCurrentPage}
            totalPages={vehicleTotalPages}
            totalItems={filteredVehicles.length}
            onPageChange={setVehicleRequestedPage}
          />

          {!isVehicleLoading && filteredVehicles.length === 0 ? (
            <div className="empty-state admin-empty-state">Data kendaraan tidak ditemukan untuk pencarian saat ini.</div>
          ) : null}

          {isVehicleFormOpen ? (
            <div className="admin-modal-backdrop" role="presentation" onClick={closeVehicleForm}>
              <div
                className="admin-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="admin-vehicle-form-title"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="panel-header compact admin-modal-header">
                  <div>
                    <h2 id="admin-vehicle-form-title">{vehicleFormMode === 'add' ? 'ADD DATA KENDARAAN' : 'EDIT DATA KENDARAAN'}</h2>
                    <p>{vehicleFormMode === 'add' ? 'Isi form untuk menambahkan kendaraan baru ke database.' : 'Form menampilkan data lama kendaraan sebelum diperbarui.'}</p>
                  </div>
                  <button type="button" className="icon-button admin-close-button" onClick={closeVehicleForm} aria-label="Close vehicle form">
                    <Icon name="close" />
                  </button>
                </div>

                <form className="admin-user-form" onSubmit={handleSubmitVehicleForm} noValidate>
                  <div className="admin-form-grid">
                    <label className="admin-form-field">
                      <span>ID Kendaraan</span>
                      <input type="text" value={vehicleFormState.id} disabled />
                    </label>
                    <label className="admin-form-field">
                      <span>Nama Kendaraan</span>
                      <input type="text" value={vehicleFormState.name} style={{ borderColor: vehicleFieldErrors.name ? '#ff4d4d' : undefined }} onChange={(event) => handleVehicleFormChange('name', event.target.value)} required />
                    {vehicleFieldErrors.name && <span style={{color: '#ff4d4d', fontSize: '12px', marginTop: '-4px'}}>{vehicleFieldErrors.name}</span>}
                    </label>
                    <label className="admin-form-field">
                      <span>Jenis Kendaraan</span>
                      <select value={vehicleFormState.type} onChange={(event) => handleVehicleFormChange('type', event.target.value)}>
                        {vehicleTypes.map((type) => (
                          <option key={type}>{type}</option>
                        ))}
                      </select>
                    </label>
                    <label className="admin-form-field">
                      <span>Kode Kendaraan</span>
                      <input
                        type="text"
                        value={vehicleFormState.code}
                        style={{ borderColor: vehicleFieldErrors.code ? '#ff4d4d' : undefined }}
                        onChange={(event) => handleVehicleFormChange('code', event.target.value)}
                        placeholder="VH-003"
                        required
                      />
                    {vehicleFieldErrors.code && <span style={{color: '#ff4d4d', fontSize: '12px', marginTop: '-4px'}}>{vehicleFieldErrors.code}</span>}
                    </label>
                    <label className="admin-form-field">
                      <span>Kapasitas Muatan</span>
                      <input
                        type="text"
                        inputMode="text"
                        value={vehicleFormState.capacity}
                        style={{ borderColor: vehicleFieldErrors.capacity ? '#ff4d4d' : undefined }}
                        onChange={(event) => handleVehicleFormChange('capacity', event.target.value)}
                        placeholder="2 Ton"
                        required
                      />
                    {vehicleFieldErrors.capacity && <span style={{color: '#ff4d4d', fontSize: '12px', marginTop: '-4px'}}>{vehicleFieldErrors.capacity}</span>}
                    </label>
                    <label className="admin-form-field">
                      <span>Status Kendaraan</span>
                      <select value={vehicleFormState.status} onChange={(event) => handleVehicleFormChange('status', event.target.value)}>
                        {vehicleStatuses.map((status) => (
                          <option key={status}>{status}</option>
                        ))}
                      </select>
                    </label>
                  </div>

                  {vehicleFormError ? <div className="admin-form-error">{vehicleFormError}</div> : null}

                  <div className="admin-form-actions">
                    <button type="button" className="admin-secondary-button" onClick={closeVehicleForm}>
                      Cancel
                    </button>
                    <button type="submit" className="admin-primary-button">
                      {vehicleFormMode === 'add' ? 'Add Kendaraan' : 'Update Kendaraan'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          ) : null}
        </div>
      ) : (
        <div className="panel-card admin-panel">
          <div className="panel-header">
            <div className="admin-title-row">
              <span className="admin-title-icon">
                <Icon name="activity" />
              </span>
              <div>
                <h2>ACTIVITY LOG</h2>
                <p>Recent system activities</p>
              </div>
            </div>
            <span className="live-badge">
              <span className="live-dot" />
              LIVE
            </span>
          </div>

          <div className="activity-list">
            {isActivityLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <article key={`skel-${i}`} className="activity-card" style={{opacity: 0.7}}>
                  <div className="activity-icon dashboard-skeleton-avatar" style={{background: 'rgba(255,255,255,0.1)'}}></div>
                  <div className="activity-copy">
                    <h3 className="dashboard-skeleton-line" style={{width: '50%', marginBottom: '8px'}}></h3>
                    <p className="dashboard-skeleton-line" style={{width: '30%', marginBottom: '12px'}}></p>
                    <span className="dashboard-skeleton-line" style={{width: '70%', marginBottom: 0}}></span>
                  </div>
                  <div className="dashboard-skeleton-line" style={{width: '60px', marginBottom: 0}}></div>
                </article>
              ))
            ) : localActivityItems.length === 0 ? (
              <div style={{padding: '2rem', textAlign: 'center', color: 'rgba(255,255,255,0.4)'}}>
                Belum ada aktivitas tercatat.
              </div>
            ) : (
              localActivityItems.map((item) => (
                <article key={item.id} className="activity-card">
                  <div className={`activity-icon ${item.type}`}>
                    <Icon
                      name={
                        item.type === 'login'
                          ? 'login'
                          : item.type === 'logout'
                            ? 'logout'
                            : item.type === 'shift'
                              ? 'clock'
                              : item.type === 'action'
                                ? 'activity'
                                : 'alert'
                      }
                    />
                  </div>
                  <div className="activity-copy">
                    <h3>{item.title}</h3>
                    <p>{item.actor}</p>
                    <span>{item.detail}</span>
                  </div>
                  <time>{item.time || getTimeAgo(item.created_at)}</time>
                </article>
              ))
            )}
          </div>

          <div className="admin-stats-strip">
            <div className="admin-mini-card">
              <strong className="green">{liveStats.login}</strong>
              <span>LOGIN</span>
            </div>
            <div className="admin-mini-card">
              <strong className="yellow">{liveStats.logout}</strong>
              <span>LOGOUT</span>
            </div>
            <div className="admin-mini-card">
              <strong className="blue">{liveStats.shift}</strong>
              <span>SHIFT</span>
            </div>
            <div className="admin-mini-card">
              <strong className="violet">{liveStats.action}</strong>
              <span>ACTION</span>
            </div>
            <div className="admin-mini-card">
              <strong className="red">{liveStats.alert}</strong>
              <span>ALERT</span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

