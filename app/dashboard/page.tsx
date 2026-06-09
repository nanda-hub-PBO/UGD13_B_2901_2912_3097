export const dynamic = 'force-dynamic'
import Link from 'next/link'
import Icon from '../components/Icon'
import { vessels, statusColors } from '../lib/constants'
import { countByStatus } from '../lib/utils'

export const metadata = {
  title: 'Dashboard | Tessera Maritime',
  description: 'Dashboard Utama Operator dan Monitoring Aktivitas Kapal/Kargo.',
}

export default async function DashboardPage() {
  await new Promise((resolve) => setTimeout(resolve, 500))


  const cards = [
    { label: 'Total Kapal', value: vessels.length, icon: 'fleet', tone: 'violet' },
    { label: 'En Route', value: countByStatus('En Route'), icon: 'analytics', tone: 'green' },
    { label: 'In Port', value: countByStatus('In Port'), icon: 'anchor', tone: 'blue' },
    { label: 'Delayed', value: countByStatus('Delayed'), icon: 'warning', tone: 'yellow' },
    { label: 'Maintenance', value: countByStatus('Maintenance'), icon: 'tool', tone: 'red' },
  ]

  return (
    <section className="console-section">
      <div className="section-heading">
        <h1>DASHBOARD OVERVIEW</h1>
      </div>

      <div className="overview-grid">
        {cards.map((card) => (
          <article key={card.label} className={`metric-card tone-${card.tone}`}>
            <div className="metric-icon">
              <Icon name={card.icon} />
            </div>
            <div className="metric-copy">
              <strong>{card.value}</strong>
              <span>{card.label}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="panel-card">
        <div className="panel-header">
          <div>
            <h2>DAFTAR KAPAL</h2>
            <p>Status perjalanan real-time</p>
          </div>
          <span className="live-badge">
            <span className="live-dot" />
            LIVE
          </span>
        </div>

        <div className="table-wrap">
          <table className="fleet-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>NAMA KAPAL</th>
                <th>STATUS</th>
                <th>RUTE</th>
                <th>ETA</th>
              </tr>
            </thead>
            <tbody>
              {vessels.slice(0, 5).map((vessel) => (
                <tr key={vessel.id}>
                  <td>{vessel.id}</td>
                  <td>
                    <div className="table-ship">
                      <Icon name="ship" />
                      <span>{vessel.name}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge ${statusColors[vessel.status as keyof typeof statusColors]}`}>{vessel.status}</span>
                  </td>
                  <td>{vessel.route}</td>
                  <td>{vessel.eta}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Link href="/fleet" className="inline-link">
          Lihat armada lengkap
        </Link>
      </div>
    </section>
  )
}
