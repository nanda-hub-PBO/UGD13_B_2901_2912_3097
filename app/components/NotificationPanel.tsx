'use client'

import Icon from './Icon'
import { weatherSnapshot, weatherWarnings } from '../lib/constants'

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

  const weatherMetrics = [
    { label: 'Wind', value: weatherSnapshot.wind, note: weatherSnapshot.windDirection, icon: 'route', tone: 'violet' },
    { label: 'Humidity', value: weatherSnapshot.humidity, icon: 'humidity', tone: 'cyan' },
    { label: 'Visibility', value: weatherSnapshot.visibility, icon: 'visibility', tone: 'green' },
    { label: 'Pressure', value: weatherSnapshot.pressure, icon: 'pressure', tone: 'yellow' },
  ]

  return (
    <>
      <button
        type="button"
        className="notification-overlay"
        onClick={onClose}
        aria-label="Close notifications"
      />
      <aside className="notification-panel" role="dialog" aria-modal="true" aria-label="Weather and emergency notifications">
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
                <strong>{weatherSnapshot.temperature}</strong>
                <span>{weatherSnapshot.condition}</span>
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
              <article key={warning.id} className={`notification-alert-card ${warning.tone}`}>
                <div className="notification-alert-copy">
                  <div className="notification-alert-title-row">
                    <span className={`notification-icon ${warning.tone}`}>
                      <Icon name="warning" />
                    </span>
                    <strong>{warning.title}</strong>
                  </div>
                  <p>Affected: {warning.affected}</p>
                </div>
                <span className={`notification-pill ${warning.tone}`}>{warning.badge}</span>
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
              >
                <div className="notification-alert-copy">
                  <div className="notification-alert-title-row">
                    <span className={`notification-icon ${notification.tone}`}>
                      <Icon name={notification.tone === 'info' ? 'sound' : notification.tone === 'warning' ? 'tool' : 'alert'} />
                    </span>
                    <strong>{notification.title}</strong>
                  </div>
                  <span className="notification-vessel">{notification.vessel}</span>
                  <p>{notification.message}</p>
                </div>
                <div className="notification-alert-meta">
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
        </div>
      </aside>
    </>
  )
}
