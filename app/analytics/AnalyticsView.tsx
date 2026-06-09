import Icon from '../components/Icon'
import { monthlyVolume, routeDuration } from '../lib/constants'

export default function AnalyticsView() {
  const statCards = [
    { label: 'Total Perjalanan', value: '328', note: 'Last 6 months', icon: 'fleet', tone: 'violet' },
    { label: 'Rata-rata Waktu', value: '58h', note: 'Per voyage', icon: 'clock', tone: 'blue' },
    { label: 'On-Time Rate', value: '92%', note: 'Delivery success', icon: 'analytics', tone: 'green' },
    { label: 'Delay Rate', value: '8%', note: 'Delayed voyages', icon: 'percent', tone: 'yellow' },
  ]

  const linePoints = monthlyVolume
    .map((value, index) => {
      const x = 50 + index * 70
      const y = 180 - ((value - 20) / 60) * 140
      return `${x},${y}`
    })
    .join(' ')

  return (
    <section className="console-section">
      <div className="section-heading">
        <h1>ANALYTICS &amp; REPORTS</h1>
        <p>Performance metrics dan statistik</p>
      </div>

      <div className="analytics-top-grid">
        {statCards.map((card) => (
          <article key={card.label} className={`metric-card analytics tone-${card.tone}`}>
            <div className="metric-icon">
              <Icon name={card.icon} />
            </div>
            <div className="metric-copy">
              <strong>{card.value}</strong>
              <span>{card.label}</span>
              <small>{card.note}</small>
            </div>
          </article>
        ))}
      </div>

      <div className="analytics-grid">
        <article className="panel-card chart-card">
          <div className="panel-header compact">
            <div>
              <h2>VOLUME PERJALANAN</h2>
              <p>Tren 6 bulan terakhir</p>
            </div>
          </div>
          <svg className="chart-svg" viewBox="0 0 460 240" role="img" aria-label="Travel volume line chart">
            <g className="chart-grid">
              {[0, 1, 2, 3, 4].map((row) => (
                <line key={row} x1="40" y1={30 + row * 35} x2="430" y2={30 + row * 35} />
              ))}
              {[0, 1, 2, 3, 4, 5].map((column) => (
                <line key={column} x1={50 + column * 70} y1="25" x2={50 + column * 70} y2="200" />
              ))}
            </g>
            <polyline points={linePoints} className="line-chart-path" />
            {monthlyVolume.map((value, index) => {
              const x = 50 + index * 70
              const y = 180 - ((value - 20) / 60) * 140
              return <circle key={`${value}-${index}`} cx={x} cy={y} r="4.5" className="line-chart-dot" />
            })}
            <g className="chart-axis">
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, index) => (
                <text key={month} x={50 + index * 70} y="216">{month}</text>
              ))}
              {[20, 40, 60, 80].map((value, index) => (
                <text key={value} x="18" y={184 - index * 46}>{value}</text>
              ))}
            </g>
          </svg>
        </article>

        <article className="panel-card chart-card">
          <div className="panel-header compact">
            <div>
              <h2>RATA-RATA WAKTU PER RUTE</h2>
              <p>Durasi perjalanan (jam)</p>
            </div>
          </div>
          <div className="bar-chart">
            {routeDuration.map((item) => (
              <div key={item.label} className="bar-column">
                <div className="bar-track">
                  <div className="bar-fill" style={{ height: `${item.value}%` }} />
                </div>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </article>
      </div>

      <div className="mini-analytics-grid">
        <article className="mini-stat-card">
          <h3>Fuel Efficiency</h3>
          <strong>87%</strong>
          <p>Fleet average score</p>
        </article>
        <article className="mini-stat-card">
          <h3>Safety Score</h3>
          <strong>95%</strong>
          <p>Zero incidents this month</p>
        </article>
        <article className="mini-stat-card">
          <h3>Fleet Utilization</h3>
          <strong>78%</strong>
          <p>Active vessels ratio</p>
        </article>
      </div>
    </section>
  )
}
