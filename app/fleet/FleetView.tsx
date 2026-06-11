'use client'

import { useState, useMemo } from 'react'
import { useEffect } from 'react'
import Icon from '../components/Icon'
import PaginationControls from '../components/PaginationControls'
import { statusColors } from '../lib/constants'
import { parseApiResponse } from '../lib/utils'

export default function FleetView() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const [requestedPage, setRequestedPage] = useState(1)
  const [vessels, setVessels] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let ignore = false
    async function fetchVessels() {
      try {
        const response = await fetch('/api/vessels', { cache: 'no-store' })
        const data = await parseApiResponse(response)
        if (!ignore && data && data.items) {
          setVessels(data.items)
        }
      } catch (error) {
        console.error('Failed to fetch vessels', error)
      } finally {
        if (!ignore) setIsLoading(false)
      }
    }
    fetchVessels()
    return () => { ignore = true }
  }, [])

  const countByStatus = (status: string) => {
    return vessels.filter((v) => v.status === status).length
  }

  const filteredVessels = useMemo(() => {
    return vessels.filter((vessel) => {
      const matchesQuery =
        vessel.name.toLowerCase().includes(query.toLowerCase()) ||
        vessel.id.toLowerCase().includes(query.toLowerCase()) ||
        vessel.location.toLowerCase().includes(query.toLowerCase())
      const matchesFilter = filter === 'All' ? true : vessel.status === filter

      return matchesQuery && matchesFilter
    })
  }, [filter, query, vessels])

  const filters = ['All', 'En Route', 'In Port', 'Delayed', 'Maintenance']
  const fleetPageSize = 4
  const fleetTotalPages = Math.max(1, Math.ceil(filteredVessels.length / fleetPageSize))
  const currentPage = Math.min(requestedPage, fleetTotalPages)
  const paginatedVessels = useMemo(() => {
    const startIndex = (currentPage - 1) * fleetPageSize
    return filteredVessels.slice(startIndex, startIndex + fleetPageSize)
  }, [currentPage, filteredVessels, fleetPageSize])

  return (
    <section className="console-section">
      <div className="toolbar-card">
        <div className="toolbar-top">
          <label className="search-field">
            <Icon name="search" />
            <input
              type="text"
              placeholder="Search vessels..."
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setRequestedPage(1)
              }}
            />
          </label>

          <div className="filter-group">
            {filters.map((item) => (
              <button
                key={item}
                className={`filter-button ${filter === item ? 'active' : ''}`}
                onClick={() => {
                  setFilter(item)
                  setRequestedPage(1)
                }}
                type="button"
              >
                {item === 'All' ? <Icon name="filter" /> : null}
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="toolbar-stats">
          <div className="toolbar-stat">
            <span className="toolbar-label green">ACTIVE</span>
            <strong>{countByStatus('En Route')} vessels</strong>
          </div>
          <div className="toolbar-stat">
            <span className="toolbar-label blue">IN PORT</span>
            <strong>{countByStatus('In Port')} vessel</strong>
          </div>
          <div className="toolbar-stat">
            <span className="toolbar-label yellow">DELAYED</span>
            <strong>{countByStatus('Delayed')} vessel</strong>
          </div>
          <div className="toolbar-stat stream">
            <span className="toolbar-label violet">STREAMING</span>
            <strong>LIVE</strong>
          </div>
        </div>
      </div>

      <div className="section-heading">
        <h1>FLEET MANAGEMENT</h1>
        <p>Detail informasi armada kapal</p>
      </div>

      <div className="fleet-grid">
        {isLoading ? (
          <div className="empty-state">Memuat data kapal...</div>
        ) : (
          paginatedVessels.map((vessel) => (
          <article key={vessel.id} className="fleet-card">
            <div className="fleet-card-top">
              <div className="fleet-card-title">
                <span className="fleet-icon">
                  <Icon name="ship" />
                </span>
                <div>
                  <h3>{vessel.name}</h3>
                  <p>{vessel.id}</p>
                </div>
              </div>
              <span className={`status-badge ${statusColors[vessel.status as keyof typeof statusColors]}`}>{vessel.status}</span>
            </div>

            <div className="fleet-meta">
              <div><span>JENIS:</span><strong>{vessel.type}</strong></div>
              <div><span>KAPTEN:</span><strong>{vessel.captain}</strong></div>
              <div><span>LOKASI:</span><strong>{vessel.location}</strong></div>
              <div><span>ETA:</span><strong>{vessel.eta}</strong></div>
            </div>

            <div className="fleet-footer">
              <span>Speed</span>
              <strong>{vessel.speed}</strong>
            </div>
          </article>
        )))}
      </div>

      <PaginationControls
        currentPage={currentPage}
        totalPages={fleetTotalPages}
        totalItems={filteredVessels.length}
        onPageChange={setRequestedPage}
      />

      {!isLoading && filteredVessels.length === 0 ? (
        <div className="empty-state">Tidak ada kapal yang cocok dengan pencarian atau filter saat ini.</div>
      ) : null}
    </section>
  )
}
