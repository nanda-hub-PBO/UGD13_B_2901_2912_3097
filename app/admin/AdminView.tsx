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
  getWorkflowStatusTone,
} from '../lib/utils'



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
  const [users, setUsers] = useState<any[]>([])
  const [isUserLoading, setIsUserLoading] = useState(false)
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

  const [vesselQuery, setVesselQuery] = useState('')
  const [vessels, setVessels] = useState<any[]>([])
  const [routes, setRoutes] = useState<any[]>([])
  const [vesselRequestedPage, setVesselRequestedPage] = useState(1)
  const [vesselError, setVesselError] = useState('')
  const [vesselFormError, setVesselFormError] = useState('')
  const [vesselFieldErrors, setVesselFieldErrors] = useState<Record<string, string>>({})
  const [vesselFeedback, setVesselFeedback] = useState('')
  const [isVesselLoading, setIsVesselLoading] = useState(false)
  const [vesselFormMode, setVesselFormMode] = useState('add')
  const [isVesselFormOpen, setIsVesselFormOpen] = useState(false)
  const [vesselFormState, setVesselFormState] = useState<any>({
    id: '', name: '', type: 'Cargo', status: 'In Port', route_id: '', eta: '', captain: '', location: '', speed: '0 knots', x: 50, y: 50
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



  const vehiclePageSize = 4
  const vehicleTotalPages = Math.max(1, Math.ceil(filteredVehicles.length / vehiclePageSize))
  const vehicleCurrentPage = Math.min(vehicleRequestedPage, vehicleTotalPages)
  const paginatedVehicles = useMemo(() => {
    const startIndex = (vehicleCurrentPage - 1) * vehiclePageSize
    return filteredVehicles.slice(startIndex, startIndex + vehiclePageSize)
  }, [filteredVehicles, vehicleCurrentPage, vehiclePageSize])

  const filteredVessels = useMemo(() => {
    const search = vesselQuery.trim().toLowerCase()
    if (!search) return vessels
    return vessels.filter((vessel) =>
      [vessel.name, vessel.type, vessel.status, vessel.captain, vessel.id].some((value) =>
        value?.toLowerCase().includes(search)
      )
    )
  }, [vesselQuery, vessels])

  const vesselPageSize = 4
  const vesselTotalPages = Math.max(1, Math.ceil(filteredVessels.length / vesselPageSize))
  const vesselCurrentPage = Math.min(vesselRequestedPage, vesselTotalPages)
  const paginatedVessels = useMemo(() => {
    const startIndex = (vesselCurrentPage - 1) * vesselPageSize
    return filteredVessels.slice(startIndex, startIndex + vesselPageSize)
  }, [filteredVessels, vesselCurrentPage, vesselPageSize])

  const [activityRequestedPage, setActivityRequestedPage] = useState(1)
  const activityPageSize = 5
  const activityTotalPages = Math.max(1, Math.ceil(localActivityItems.length / activityPageSize))
  const activityCurrentPage = Math.min(activityRequestedPage, activityTotalPages)
  const paginatedActivities = useMemo(() => {
    const startIndex = (activityCurrentPage - 1) * activityPageSize
    return localActivityItems.slice(startIndex, startIndex + activityPageSize)
  }, [localActivityItems, activityCurrentPage, activityPageSize])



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

    async function loadVessels() {
      setIsVesselLoading(true)
      setVesselError('')
      try {
        const response = await fetch('/api/vessels', { cache: 'no-store' })
        if (!response.ok) throw new Error('Gagal mengambil data kapal.')
        const data = await parseApiResponse(response)
        if (!ignore) setVessels(Array.isArray(data.items) ? data.items : [])
      } catch (error: any) {
        if (!ignore) {
          setVesselError(error.message || 'Gagal mengambil data kapal.')
          setVessels([])
        }
      } finally {
        if (!ignore) setIsVesselLoading(false)
      }
    }

    async function loadRoutes() {
      try {
        const response = await fetch('/api/routes', { cache: 'no-store' })
        const data = await parseApiResponse(response)
        if (!ignore && data.items) setRoutes(data.items)
      } catch (error) {
        console.error('Gagal mengambil routes', error)
      }
    }

    async function loadUsers() {
      setIsUserLoading(true)
      try {
        const response = await fetch('/api/users', { cache: 'no-store' })
        const data = await parseApiResponse(response)
        if (!ignore && data.items) setUsers(data.items)
      } catch (error) {
        console.error('Gagal mengambil users', error)
      } finally {
        if (!ignore) setIsUserLoading(false)
      }
    }

    loadUsers()
    loadVehicles()
    loadVessels()
    loadRoutes()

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

  const handleDeleteUser = async (id) => {
    try {
      const response = await fetch(`/api/users?id=${encodeURIComponent(id)}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Gagal menghapus user.')
      
      setUsers((current) => current.filter((user) => user.id !== id))
      addActivity('User Deleted', `User ${id} was removed from the system`, 'alert')
    } catch (error) {
      console.error(error)
    }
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

  const handleSubmitUserForm = async (event) => {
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

    try {
      const response = await fetch('/api/users', {
        method: formMode === 'add' ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formState,
          name: trimmedName,
          email: trimmedEmail,
        }),
      })

      const data = await parseApiResponse(response)
      if (!response.ok) throw new Error(data.error || 'Gagal menyimpan user.')

      if (formMode === 'add') {
        setUsers((current) => [...current, data.item])
        addActivity('New User Added', `User ${trimmedName} was added to the system`, 'action')
      } else {
        setUsers((current) => current.map((user) => (user.id === selectedUserId ? data.item : user)))
        addActivity('User Updated', `User ${trimmedName} details were updated`, 'action')
      }

      closeUserForm()
    } catch (error: any) {
      setFormError(error.message)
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

  const openAddVesselForm = () => {
    const nextId = `V${String(vessels.reduce((max, v) => Math.max(max, parseInt(v.id?.replace(/\D/g, '') || '0', 10) || 0), 0) + 1).padStart(3, '0')}`
    setVesselFormMode('add')
    setVesselFormError('')
    setVesselFieldErrors({})
    setVesselFormState({ id: nextId, name: '', type: 'Cargo', status: 'En Route', route_id: routes[0]?.id || '', eta: '', captain: '', location: '', speed: '', x: 50, y: 50 })
    setIsVesselFormOpen(true)
  }

  const handleEditVessel = (id: string) => {
    const vessel = vessels.find((v) => v.id === id)
    if (!vessel) return
    setVesselFormMode('edit')
    setVesselFormError('')
    setVesselFieldErrors({})
    setVesselFormState({ 
      ...vessel,
      captain: vessel.captain ? vessel.captain.replace(/^(?:Capt\.?\s*)/i, '') : ''
    })
    setIsVesselFormOpen(true)
  }

  const closeVesselForm = () => {
    setIsVesselFormOpen(false)
  }

  const handleVesselFormChange = (field: string, value: string | number) => {
    setVesselFormState((current: any) => {
      const newState = { ...current, [field]: value }
      if (field === 'status') {
        if (value === 'In Port') {
          newState.eta = 'Docked'
          newState.speed = '0 kn'
        } else if (current.eta === 'Docked') {
          newState.eta = ''
          if (current.speed === '0 kn') newState.speed = ''
        }
      }
      return newState
    })
    setVesselFieldErrors((current: any) => {
      const newErrors = { ...current, [field]: '' }
      if (field === 'status' && value === 'In Port') {
        newErrors.eta = ''
        newErrors.speed = ''
      }
      return newErrors
    })
  }

  const handleSubmitVesselForm = async (event: any) => {
    event.preventDefault()
    
    const newErrors: any = {}
    const lettersOnlyPattern = /^[a-zA-Z\s]+$/
    const numbersOnlyPattern = /^\d+$/

    const trimmedName = vesselFormState.name?.trim()
    if (!trimmedName) {
      newErrors.name = 'Wajib diisi.'
    } else if (!lettersOnlyPattern.test(trimmedName)) {
      newErrors.name = 'Hanya boleh berisi huruf dan spasi.'
    }

    let trimmedCaptain = vesselFormState.captain?.trim()
    if (!trimmedCaptain) {
      newErrors.captain = 'Wajib diisi.'
    } else {
      const captainMatch = trimmedCaptain.match(/^(?:Capt\.?\s*)?([a-zA-Z\s]+)$/i)
      if (!captainMatch) {
        newErrors.captain = 'Hanya boleh berisi huruf dan spasi.'
      } else {
        trimmedCaptain = `Capt. ${captainMatch[1].trim()}`
        
        if (trimmedName && trimmedName.toLowerCase() === captainMatch[1].trim().toLowerCase()) {
          newErrors.name = 'Nama kapal tidak boleh sama dengan nama kapten.'
          newErrors.captain = 'Nama kapten tidak boleh sama dengan nama kapal.'
        }
      }
    }

    const etaPattern = /^(\d+\s*(h|m|jam|menit|hours|mins)\s*)+$/i
    const trimmedEta = vesselFormState.eta?.trim()
    if (!trimmedEta) {
      newErrors.eta = 'Wajib diisi.'
    } else if (vesselFormState.status === 'In Port' && trimmedEta.toLowerCase() !== 'docked') {
      newErrors.eta = 'Kapal di pelabuhan harus memiliki ETA "Docked".'
    } else if (vesselFormState.status !== 'In Port' && trimmedEta.toLowerCase() === 'docked') {
      newErrors.eta = 'Kapal yang berlayar tidak boleh memiliki ETA "Docked".'
    } else if (trimmedEta.toLowerCase() !== 'docked' && !etaPattern.test(trimmedEta)) {
      newErrors.eta = 'Harus menggunakan satuan waktu (contoh: 2h 30m atau 45 mins).'
    }

    if (!vesselFormState.location?.trim()) newErrors.location = 'Wajib diisi.'

    let trimmedSpeed = vesselFormState.speed?.trim()
    if (!trimmedSpeed) {
      newErrors.speed = 'Wajib diisi.'
    } else {
      const speedMatch = trimmedSpeed.match(/^(\d+(?:\.\d+)?)\s*(?:kn|knots)?$/i)
      if (!speedMatch) {
        newErrors.speed = 'Hanya boleh berisi angka.'
      } else {
        trimmedSpeed = `${speedMatch[1]} kn`
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setVesselFieldErrors(newErrors)
      const hasFormatError = Object.values(newErrors).some((err) => err !== 'Wajib diisi.')
      if (hasFormatError) {
        setVesselFormError('Periksa kembali kolom yang diisi.')
      } else if (Object.keys(newErrors).length === 1) {
        setVesselFormError('Ada kolom yang wajib diisi.')
      } else {
        setVesselFormError('Beberapa kolom wajib diisi.')
      }
      return
    }

    const payload = {
      ...vesselFormState,
      name: trimmedName,
      captain: trimmedCaptain,
      eta: trimmedEta,
      speed: trimmedSpeed,
    }

    try {
      const response = await fetch('/api/vessels', {
        method: vesselFormMode === 'add' ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const data = await parseApiResponse(response)
      if (!response.ok) throw new Error(data.message || 'Gagal menyimpan data kapal.')

      setVessels((current) => vesselFormMode === 'add' ? [data.item, ...current] : current.map((item) => (item.id === data.item.id ? data.item : item)))
      setVesselRequestedPage(1)
      setVesselFeedback(`Data kapal ${data.item.name} berhasil disimpan.`)
      addActivity(`Vessel ${vesselFormMode === 'add' ? 'Added' : 'Updated'}`, `Vessel ${data.item.name} was saved`, 'action')
      closeVesselForm()
    } catch (error: any) {
      setVesselFormError(error.message)
    }
  }

  const handleDeleteVessel = async (id: string) => {
    try {
      const response = await fetch(`/api/vessels?id=${encodeURIComponent(id)}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Gagal menghapus data kapal.')
      setVessels((current) => current.filter((item) => item.id !== id))
      setVesselFeedback(`Data kapal ${id} berhasil dihapus.`)
      addActivity('Vessel Deleted', `Vessel ${id} was deleted`, 'alert')
    } catch (error: any) {
      setVesselError(error.message)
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
        <button
          type="button"
          className={`admin-switch ${adminMode === 'vessels' ? 'active' : ''}`}
          onClick={() => onAdminModeChange('vessels')}
        >
          <Icon name="anchor" />
          Armada Kapal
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
      ) : adminMode === 'activity' ? (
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
              paginatedActivities.map((item) => (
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

          <PaginationControls
            currentPage={activityCurrentPage}
            totalPages={activityTotalPages}
            totalItems={localActivityItems.length}
            onPageChange={setActivityRequestedPage}
          />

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
      ) : adminMode === 'vessels' ? (
        <div className="panel-card admin-panel">
          <div className="panel-header">
            <div className="admin-title-row">
              <span className="admin-title-icon">
                <Icon name="anchor" />
              </span>
              <div>
                <h2>VESSELS MANAGEMENT</h2>
                <p>{vessels.length} total vessels</p>
              </div>
            </div>
            <button type="button" className="admin-add-button" onClick={openAddVesselForm}>
              <Icon name="add" />
              Add Vessel
            </button>
          </div>

          <label className="search-field admin-search">
            <Icon name="search" />
            <input
              type="text"
              placeholder="Cari nama kapal, tipe, status..."
              value={vesselQuery}
              onChange={(event) => {
                setVesselQuery(event.target.value)
                setVesselRequestedPage(1)
                setVesselError('')
                setVesselFeedback('')
              }}
            />
          </label>

          <div className="table-wrap admin-table-wrap">
            <table className="fleet-table admin-table">
              <thead>
                <tr>
                  <th style={{ width: '5%' }}>ID</th>
                  <th style={{ width: '14%' }}>NAMA KAPAL</th>
                  <th style={{ width: '12%' }}>TIPE KAPAL</th>
                  <th style={{ width: '9%' }}>STATUS</th>
                  <th style={{ width: '6%' }}>RUTE</th>
                  <th style={{ width: '15%' }}>KAPTEN</th>
                  <th style={{ width: '8%' }}>KECEPATAN</th>
                  <th style={{ width: '8%' }}>ETA</th>
                  <th style={{ width: '14%' }}>LOKASI SAAT INI</th>
                  <th style={{ width: '9%' }}>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {isVesselLoading ? (
                  <tr><td colSpan={10} style={{ textAlign: 'center', padding: '2rem' }}>Memuat data kapal...</td></tr>
                ) : paginatedVessels.length === 0 ? (
                  <tr><td colSpan={10} style={{ textAlign: 'center', padding: '2rem' }}>Tidak ada kapal ditemukan.</td></tr>
                ) : (
                  paginatedVessels.map((vessel) => (
                    <tr key={vessel.id}>
                      <td>{vessel.id}</td>
                      <td>{vessel.name}</td>
                      <td>{vessel.type}</td>
                      <td>
                        <span className={`status-badge ${vessel.status === 'En Route' ? 'green' : vessel.status === 'In Port' ? 'blue' : vessel.status === 'Delayed' ? 'yellow' : 'red'}`}>{vessel.status}</span>
                      </td>
                      <td>{vessel.route_id}</td>
                      <td>{vessel.captain}</td>
                      <td>{vessel.speed || '-'}</td>
                      <td>{vessel.eta || '-'}</td>
                      <td style={{ maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={vessel.location}>{vessel.location || '-'}</td>
                      <td>
                        <div className="admin-actions">
                          <button type="button" className="admin-action edit" onClick={() => handleEditVessel(vessel.id)} aria-label={`Edit ${vessel.name}`}>
                            <Icon name="edit" />
                          </button>
                          <button type="button" className="admin-action delete" onClick={() => { if (window.confirm('Yakin ingin menghapus kapal ini?')) handleDeleteVessel(vessel.id) }} aria-label={`Delete ${vessel.name}`}>
                            <Icon name="delete" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <PaginationControls
            currentPage={vesselCurrentPage}
            totalPages={vesselTotalPages}
            totalItems={filteredVessels.length}
            onPageChange={setVesselRequestedPage}
          />

          {vesselError ? <div className="admin-feedback error">{vesselError}</div> : null}
          {vesselFeedback ? <div className="admin-feedback success">{vesselFeedback}</div> : null}

          {!isVesselLoading && filteredVessels.length === 0 ? (
            <div className="empty-state admin-empty-state">Data kapal tidak ditemukan untuk pencarian saat ini.</div>
          ) : null}

          {isVesselFormOpen ? (
            <div className="admin-modal-backdrop" role="presentation" onClick={closeVesselForm}>
              <div
                className="admin-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="admin-vessel-form-title"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="panel-header compact admin-modal-header">
                  <div>
                    <h2 id="admin-vessel-form-title">{vesselFormMode === 'add' ? 'ADD DATA KAPAL' : 'EDIT DATA KAPAL'}</h2>
                    <p>{vesselFormMode === 'add' ? 'Isi form untuk menambahkan kapal baru ke database.' : 'Form menampilkan data lama kapal sebelum diperbarui.'}</p>
                  </div>
                  <button type="button" className="icon-button admin-close-button" onClick={closeVesselForm} aria-label="Close vessel form">
                    <Icon name="close" />
                  </button>
                </div>
                <form className="admin-user-form" onSubmit={handleSubmitVesselForm} noValidate>
                  <div className="admin-form-grid">
                    <label className="admin-form-field">
                      <span>ID Kapal</span>
                      <input type="text" value={vesselFormState.id} disabled />
                    </label>
                    <label className="admin-form-field">
                      <span>Nama Kapal</span>
                      <input type="text" value={vesselFormState.name} style={{ borderColor: vesselFieldErrors.name ? '#ff4d4d' : undefined }} onChange={(event) => handleVesselFormChange('name', event.target.value)} required />
                      {vesselFieldErrors.name && <span style={{color: '#ff4d4d', fontSize: '12px', marginTop: '-4px'}}>{vesselFieldErrors.name}</span>}
                    </label>
                    <label className="admin-form-field">
                      <span>Tipe Kapal</span>
                      <select value={vesselFormState.type} onChange={(event) => handleVesselFormChange('type', event.target.value)}>
                        <option>Cargo</option>
                        <option>Tanker</option>
                        <option>Passenger</option>
                      </select>
                    </label>
                    <label className="admin-form-field">
                      <span>Status</span>
                      <select value={vesselFormState.status} onChange={(event) => handleVesselFormChange('status', event.target.value)}>
                        <option>En Route</option>
                        <option>In Port</option>
                        <option>Delayed</option>
                        <option>Maintenance</option>
                      </select>
                    </label>
                    <label className="admin-form-field">
                      <span>Rute (Route ID)</span>
                      <select value={vesselFormState.route_id} onChange={(event) => handleVesselFormChange('route_id', event.target.value)}>
                        {routes.map(r => <option key={r.id} value={r.id}>{r.name} ({r.code})</option>)}
                      </select>
                    </label>
                    <label className="admin-form-field">
                      <span>Kapten</span>
                      <input type="text" value={vesselFormState.captain} style={{ borderColor: vesselFieldErrors.captain ? '#ff4d4d' : undefined }} onChange={(event) => handleVesselFormChange('captain', event.target.value)} required />
                      {vesselFieldErrors.captain && <span style={{color: '#ff4d4d', fontSize: '12px', marginTop: '-4px'}}>{vesselFieldErrors.captain}</span>}
                    </label>
                    <label className="admin-form-field">
                      <span>Kecepatan (Speed)</span>
                      <input type="text" value={vesselFormState.speed} disabled={vesselFormState.status === 'In Port'} style={{ borderColor: vesselFieldErrors.speed ? '#ff4d4d' : undefined, color: vesselFormState.status === 'In Port' ? '#888' : undefined }} onChange={(event) => handleVesselFormChange('speed', event.target.value)} required />
                      {vesselFieldErrors.speed && <span style={{color: '#ff4d4d', fontSize: '12px', marginTop: '-4px'}}>{vesselFieldErrors.speed}</span>}
                    </label>
                    <label className="admin-form-field">
                      <span>ETA</span>
                      <input type="text" value={vesselFormState.eta} disabled={vesselFormState.status === 'In Port'} style={{ borderColor: vesselFieldErrors.eta ? '#ff4d4d' : undefined, color: vesselFormState.status === 'In Port' ? '#888' : undefined }} onChange={(event) => handleVesselFormChange('eta', event.target.value)} required />
                      {vesselFieldErrors.eta && <span style={{color: '#ff4d4d', fontSize: '12px', marginTop: '-4px'}}>{vesselFieldErrors.eta}</span>}
                    </label>
                    <label className="admin-form-field" style={{ gridColumn: '1 / -1' }}>
                      <span>Lokasi Saat Ini</span>
                      <input type="text" value={vesselFormState.location} style={{ borderColor: vesselFieldErrors.location ? '#ff4d4d' : undefined }} onChange={(event) => handleVesselFormChange('location', event.target.value)} required />
                      {vesselFieldErrors.location && <span style={{color: '#ff4d4d', fontSize: '12px', marginTop: '-4px'}}>{vesselFieldErrors.location}</span>}
                    </label>
                    <label className="admin-form-field">
                      <span>Koordinat X (10-100)</span>
                      <input type="number" min="0" max="100" value={vesselFormState.x} onChange={(event) => handleVesselFormChange('x', parseInt(event.target.value) || 0)} required />
                    </label>
                    <label className="admin-form-field">
                      <span>Koordinat Y (10-100)</span>
                      <input type="number" min="0" max="100" value={vesselFormState.y} onChange={(event) => handleVesselFormChange('y', parseInt(event.target.value) || 0)} required />
                    </label>
                  </div>

                  {vesselFormError ? <div className="admin-form-error">{vesselFormError}</div> : null}

                  <div className="admin-form-actions">
                    <button type="button" className="admin-secondary-button" onClick={closeVesselForm}>Cancel</button>
                    <button type="submit" className="admin-primary-button">{vesselFormMode === 'add' ? 'Add Vessel' : 'Update Vessel'}</button>
                  </div>
                </form>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}

