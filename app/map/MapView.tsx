'use client'

import { useState, useEffect } from 'react'
import Icon from '../components/Icon'
import { statusColors } from '../lib/constants'
import { parseApiResponse } from '../lib/utils'

export default function MapView() {
  const [vessels, setVessels] = useState<any[]>([])
  const [selectedVesselId, setSelectedVesselId] = useState('')
  const selectedVessel = vessels.find((vessel) => vessel.id === selectedVesselId) || vessels[0] || null
  const [isExpanded, setIsExpanded] = useState(false)
  const [mapOffset, setMapOffset] = useState({ x: 0, y: 0 })
  const [dragState, setDragState] = useState<{
    pointerId: number
    startX: number
    startY: number
    originX: number
    originY: number
  } | null>(null)

  const clampOffset = (nextOffset: { x: number; y: number }) => {
    if (!isExpanded) {
      return { x: 0, y: 0 }
    }

    const maxOffset = { x: 240, y: 140 }

    return {
      x: Math.max(-maxOffset.x, Math.min(maxOffset.x, nextOffset.x)),
      y: Math.max(-maxOffset.y, Math.min(maxOffset.y, nextOffset.y)),
    }
  }

  useEffect(() => {
    if (!isExpanded) {
      return undefined
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsExpanded(false)
        setMapOffset({ x: 0, y: 0 })
        setDragState(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

  }, [isExpanded])

  useEffect(() => {
    let ignore = false
    async function fetchVessels() {
      try {
        const response = await fetch('/api/vessels', { cache: 'no-store' })
        const data = await parseApiResponse(response)
        if (!ignore && data && data.items) {
          setVessels(data.items)
          if (data.items.length > 0 && !selectedVesselId) {
            setSelectedVesselId(data.items[0].id)
          }
        }
      } catch (error) {
        console.error('Failed to fetch vessels', error)
      }
    }
    fetchVessels()
    return () => { ignore = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleToggleExpand = () => {
    setIsExpanded((current) => {
      const next = !current

      if (!next) {
        setMapOffset({ x: 0, y: 0 })
        setDragState(null)
      }

      return next
    })
  }

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isExpanded) {
      return
    }

    event.currentTarget.setPointerCapture(event.pointerId)
    setDragState({
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: mapOffset.x,
      originY: mapOffset.y,
    })
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState || !isExpanded) {
      return
    }

    const deltaX = event.clientX - dragState.startX
    const deltaY = event.clientY - dragState.startY

    setMapOffset(
      clampOffset({
        x: dragState.originX + deltaX,
        y: dragState.originY + deltaY,
      })
    )
  }

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragState?.pointerId === event.pointerId) {
      event.currentTarget.releasePointerCapture(event.pointerId)
      setDragState(null)
    }
  }

  return (
    <section className="console-section">
      <div className="panel-card">
        <div className="panel-header">
          <div>
            <div className="map-title-row">
              <Icon name="map" />
              <h2>GLOBAL TRACKING</h2>
              <span className="live-pill">LIVE</span>
            </div>
            <p>Real-time vessel monitoring - Updated: 2s ago</p>
          </div>

          <button
            className="icon-button"
            type="button"
            aria-label={isExpanded ? 'Collapse map' : 'Expand map'}
            onClick={handleToggleExpand}
          >
            <Icon name="expand" />
          </button>
        </div>

        {isExpanded ? (
          <button
            type="button"
            className="map-expanded-backdrop"
            onClick={handleToggleExpand}
            aria-label="Close expanded map"
          />
        ) : null}

        <div
          className={`map-stage ${isExpanded ? 'expanded' : ''} ${dragState ? 'dragging' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <div className="map-coords">LAT: {selectedVessel?.lat} deg | LNG: {selectedVessel?.lng} deg</div>
          <div
            className="map-canvas"
            style={{
              transform: `translate(${mapOffset.x}px, ${mapOffset.y}px) scale(${isExpanded ? 1.85 : 1.08})`,
            }}
          >
            <svg className="map-svg" viewBox="0 0 1200 620" role="img" aria-label="Global vessel tracking map">
              <g className="map-grid">
                {[140, 280, 420, 560].map((y) => (
                  <line key={`lat-${y}`} x1="40" y1={y} x2="1160" y2={y} />
                ))}
                {[180, 360, 540, 720, 900, 1080].map((x) => (
                  <line key={`lng-${x}`} x1={x} y1="40" x2={x} y2="580" />
                ))}
              </g>

              <g className="map-land">
                <path d="M138 138 188 102 252 128 277 186 268 243 228 292 190 336 154 300 126 248 126 176 138 138Z" />
                <path d="m190 350 28 58-14 58-24 62-34 32-24-34-14-56-10-56 28-20 34-44z" />
                <path d="M485 112 512 102 528 120 524 150 500 162 480 150 478 124Z" />
                <path d="m520 134 48-14 58 18 36 44-12 42-54 18-40 8-36-26z" />
                <path d="m554 262 58-16 40 52-10 70-14 90-40 34-34-38-16-72V262Z" />
                <path d="m732 118 116-18 96 38 56 26 44 78-44 60-96-34-92-36-58-32-22-32z" />
                <path d="m854 370 76-18 38 44-20 56-70-12-52-38z" />
                <path d="m906 468 60 24 48 34-16 34-72-10-58-28-12-30z" />
                <path d="M106 96 136 74 166 86 164 116 126 126 100 114Z" />
              </g>

              <g className="route-lines">
                <line x1="412" y1="148" x2="560" y2="300" />
                <line x1="468" y1="352" x2="596" y2="330" />
                <line x1="594" y1="206" x2="892" y2="182" />
              </g>

              {vessels.map((vessel) => (
                <g
                  key={vessel.id}
                  className={`map-marker ${selectedVessel?.id === vessel.id ? 'active' : ''} ${statusColors[vessel.status as keyof typeof statusColors]}`}
                  transform={`translate(${vessel.x * 12}, ${vessel.y * 6.1})`}
                  onClick={() => setSelectedVesselId(vessel.id)}
                >
                  <circle className="marker-pulse" r="18" />
                  <circle className="marker-ring" r="10" />
                  <circle className="marker-core" r="5" />
                </g>
              ))}
            </svg>
          </div>

          <div className="map-legend">
            <span>STATUS LEGEND</span>
            <button type="button" className="legend-item green" onClick={() => setSelectedVesselId('V001')}>
              En Route
            </button>
            <button type="button" className="legend-item blue" onClick={() => setSelectedVesselId('V002')}>
              In Port
            </button>
            <button type="button" className="legend-item yellow" onClick={() => setSelectedVesselId('V004')}>
              Delayed
            </button>
            <button type="button" className="legend-item red" onClick={() => setSelectedVesselId('V006')}>
              Maintenance
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
