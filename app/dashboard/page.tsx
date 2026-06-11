export const dynamic = 'force-dynamic'
import Link from 'next/link'
import Icon from '../components/Icon'
import pool from '@/lib/db'
import { statusColors } from '../lib/constants'

export const metadata = {
  title: 'Dashboard | Tessera Maritime',
  description: 'Dashboard Utama Operator dan Monitoring Aktivitas Kapal/Kargo.',
}

export default async function DashboardPage() {
  const result = await pool.query(`
    SELECT v.*, r.code as route_code, r.name as route_name 
    FROM vessels v 
    LEFT JOIN routes r ON v.route_id = r.id 
    ORDER BY v.id
  `)
  
  const vessels = result.rows.map(row => ({
    ...row,
    route: row.route_name || row.route_id
  }))

  const countByStatus = (status: string) => {
    return vessels.filter((v: any) => v.status === status).length
  }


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
