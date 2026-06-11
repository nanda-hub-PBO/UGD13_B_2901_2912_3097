'use client'

import { useState, useEffect } from 'react'
import Icon from './Icon'
import { weatherSnapshot as defaultWeather, weatherWarnings } from '../lib/constants'

interface NotificationItem {
  id: string
  title: string
  vessel: string
  message: string
  tone: string
  badge: string
  time: string
  read: boolean
}

interface NotificationPanelProps {
  notifications: NotificationItem[]
  unreadCount: number
  onClose: () => void
  onToggleRead: (id: string) => void
}

export default function NotificationPanel({
  notifications,
  unreadCount,
  onClose,
  onToggleRead,
}: NotificationPanelProps) {
  const summary = {
    critical: notifications.filter((item) => item.tone === 'critical').length,
    warning: notifications.filter((item) => item.tone === 'warning').length,
    info: notifications.filter((item) => item.tone === 'info').length,
  }

  const [currentWeather, setCurrentWeather] = useState(defaultWeather)

  useEffect(() => {
    let mounted = true
    async function fetchWeather() {
      try {
        const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=-6.2088&longitude=106.8456&current=temperature_2m,relative_humidity_2m,surface_pressure,wind_speed_10m,wind_direction_10m,weather_code')
        const data = await res.json()
        if (mounted && data.current) {
          const { temperature_2m, relative_humidity_2m, surface_pressure, wind_speed_10m, wind_direction_10m, weather_code } = data.current
          
          let condition = 'Clear sky'
          if (weather_code === 1 || weather_code === 2 || weather_code === 3) condition = 'Partly cloudy'
          else if (weather_code === 45 || weather_code === 48) condition = 'Fog'
          else if (weather_code >= 51 && weather_code <= 55) condition = 'Drizzle'
          else if (weather_code >= 61 && weather_code <= 65) condition = 'Rain'
          else if (weather_code >= 71 && weather_code <= 75) condition = 'Snow'
          else if (weather_code >= 80 && weather_code <= 82) condition = 'Showers'
          else if (weather_code >= 95) condition = 'Thunderstorm'

          const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
          const windDir = directions[Math.round(wind_direction_10m / 45) % 8]

          setCurrentWeather({
            temperature: `${Math.round(temperature_2m)}°C`,
            condition,
            wind: `${Math.round(wind_speed_10m)} km/h`,
            windDirection: windDir,
            humidity: `${Math.round(relative_humidity_2m)}%`,
            visibility: '10 km',
            pressure: `${Math.round(surface_pressure)} hPa`,
          })
        }
      } catch (err) {
        console.error('Failed to fetch weather', err)
      }
    }
    
    fetchWeather()
    const interval = setInterval(fetchWeather, 30 * 60 * 1000)
    
    return () => {
      mounted = false
      clearInterval(interval)
    }
  }, [])

  const weatherMetrics = [
    { label: 'Wind', value: currentWeather.wind, note: currentWeather.windDirection, icon: 'route', tone: 'violet' },
    { label: 'Humidity', value: currentWeather.humidity, icon: 'humidity', tone: 'cyan' },
    { label: 'Visibility', value: currentWeather.visibility, icon: 'visibility', tone: 'green' },
    { label: 'Pressure', value: currentWeather.pressure, icon: 'pressure', tone: 'yellow' },
  ]

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        .notification-panel {
          top: 10px !important;
          right: 14px !important;
          bottom: 14px !important;
          left: 14px !important;
          height: auto !important;
          max-height: none !important;
          overflow-y: auto !important;
          z-index: 2147483647 !important;
          background: #020103 !important;
          padding-bottom: 20px !important;
          overscroll-behavior: contain !important;
        }
        .weather-card, .active-alerts-card {
          flex-shrink: 0 !important;
          margin-bottom: 20px !important;
          overflow: visible !important;
        }
        .notification-alert-card {
          min-height: 80px !important;
          height: fit-content !important;
          flex-shrink: 0 !important;
          overflow: visible !important;
        }
      ` }} />
      <div className="notification-backdrop" style={{ position: 'fixed', inset: 0, zIndex: 2147483646, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }} onClick={onClose} />
      <aside 
        className="notification-panel" 
        role="dialog" 
        aria-modal="true" 
        aria-label="Weather and emergency notifications"
        style={{ 
          position: 'fixed', 
          top: '10px', 
          bottom: '14px', 
          right: '14px', 
          height: 'auto', 
          maxHeight: 'none', 
          zIndex: 99999,
          overflowY: 'auto',
          backgroundColor: '#020103'
        }}
      >
        <button type="button" className="notification-close-button" onClick={onClose} aria-label="Exit notifications">
          <Icon name="close" />
        </button>
        <div className="notification-card weather-card">
          <div className="notification-block-header">
            <div className="notification-title-group">
              <span className="notification-icon weather">
                <Icon name="weather" />
              </span>
              <div>
                <h2>WEATHER</h2>
                <p>Current conditions</p>
              </div>
            </div>
          </div>

          <div className="weather-surface">
            <div className="weather-current">
              <span className="notification-icon cyan weather-current-icon">
                <Icon name="weather" />
              </span>
              <div>
                <strong>{currentWeather.temperature}</strong>
                <span>{currentWeather.condition}</span>
              </div>
            </div>

            <div className="weather-metrics">
              {weatherMetrics.map((metric) => (
                <article key={metric.label} className="weather-metric">
                  <span className={`weather-metric-label ${metric.tone}`}>
                    <Icon name={metric.icon} />
                    {metric.label}
                  </span>
                  <strong>{metric.value}</strong>
                  {metric.note ? <small>{metric.note}</small> : null}
                </article>
              ))}
            </div>
          </div>

          <div className="notification-warning-stack">
            <span className="notification-subheading">Weather warnings</span>
            {weatherWarnings.map((warning) => (
              <article key={warning.id} className={`notification-alert-card ${warning.tone}`} style={{ flexShrink: 0, minHeight: '80px' }}>
                <div className="notification-alert-copy">
                  <div className="notification-alert-title-row">
                    <span className={`notification-icon ${warning.tone}`}>
                      <Icon name="warning" />
                    </span>
                    <strong>{warning.title}</strong>
                  </div>
                  <p style={{ marginTop: '10px' }}>Affected: {warning.affected}</p>
                </div>
                <span className={`notification-pill ${warning.tone}`} style={{ flexShrink: 0 }}>{warning.badge}</span>
              </article>
            ))}
          </div>
        </div>

        <div className="notification-card active-alerts-card">
          <div className="notification-block-header notification-block-header-alerts">
            <div className="notification-title-group">
              <span className="notification-icon critical">
                <Icon name="alert" />
              </span>
              <div>
                <h2>ACTIVE ALERTS</h2>
                <p>{unreadCount} active notifications</p>
              </div>
            </div>
            <button type="button" className="icon-button notification-sound-button" aria-label="Notification sound status">
              <Icon name="sound" />
            </button>
          </div>

          <div className="notification-alert-list">
            {notifications.map((notification) => (
              <button
                key={notification.id}
                type="button"
                className={`notification-alert-card ${notification.tone} ${notification.read ? 'is-read' : ''}`}
                onClick={() => onToggleRead(notification.id)}
                style={{ flexShrink: 0, minHeight: '80px' }}
              >
                <div className="notification-alert-copy">
                  <div className="notification-alert-title-row">
                    <span className={`notification-icon ${notification.tone}`}>
                      <Icon name={notification.tone === 'info' ? 'sound' : notification.tone === 'warning' ? 'tool' : 'alert'} />
                    </span>
                    <strong>{notification.title}</strong>
                  </div>
                  <span className="notification-vessel">{notification.vessel}</span>
                  <p style={{ marginTop: '10px' }}>{notification.message}</p>
                </div>
                <div className="notification-alert-meta" style={{ flexShrink: 0 }}>
                  <span className={`notification-pill ${notification.tone}`}>{notification.badge}</span>
                  <time>{notification.time}</time>
                </div>
              </button>
            ))}
          </div>

          <div className="notification-summary-grid">
            <article className="notification-summary critical">
              <strong>{summary.critical}</strong>
              <span>Critical</span>
            </article>
            <article className="notification-summary warning">
              <strong>{summary.warning}</strong>
              <span>Warning</span>
            </article>
            <article className="notification-summary info">
              <strong>{summary.info}</strong>
              <span>Info</span>
            </article>
          </div>
          {/* Spacer to fix scroll cutoff bug */}
          <div style={{ height: '60px', width: '100%', flexShrink: 0 }} />
        </div>
      </aside>
    </>
  )
}
