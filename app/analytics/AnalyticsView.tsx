import Icon from '../components/Icon'
import pool from '@/lib/db'

export default async function AnalyticsView() {
  let totalPerjalanan = 0;
  let avgDuration = 0;
  let onTimeRate = 100;
  let delayRate = 0;
  let utilization = 0;
  let last6Months = [0, 0, 0, 0, 0, 0];
  let labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  let routeDuration: { label: string, value: number }[] = [];
  let safetyScore = 100;

  try {
    const totalCargoResult = await pool.query('SELECT COUNT(*) FROM cargo');
    totalPerjalanan = parseInt(totalCargoResult.rows[0].count, 10);

    const avgDurationResult = await pool.query('SELECT AVG(duration) FROM routes');
    avgDuration = avgDurationResult.rows[0].avg ? Math.round(avgDurationResult.rows[0].avg) : 0;

    const vesselsStatusResult = await pool.query('SELECT status, COUNT(*) FROM vessels GROUP BY status');
    let totalVessels = 0;
    let delayedVessels = 0;
    let activeVessels = 0;

    vesselsStatusResult.rows.forEach(row => {
      const count = parseInt(row.count, 10);
      totalVessels += count;
      if (row.status === 'Delayed') delayedVessels += count;
      if (row.status === 'En Route' || row.status === 'In Port') activeVessels += count;
    });

    delayRate = totalVessels > 0 ? Math.round((delayedVessels / totalVessels) * 100) : 0;
    onTimeRate = 100 - delayRate;
    utilization = totalVessels > 0 ? Math.round((activeVessels / totalVessels) * 100) : 0;

    const volumeResult = await pool.query(`
      SELECT 
        EXTRACT(MONTH FROM COALESCE(NULLIF(shipment_date, '')::date, CURRENT_DATE)) as month,
        COUNT(*) as count
      FROM cargo
      WHERE COALESCE(NULLIF(shipment_date, '')::date, CURRENT_DATE) >= CURRENT_DATE - INTERVAL '6 months'
      GROUP BY month
      ORDER BY month ASC
    `);
    
    const currentMonth = new Date().getMonth() + 1;
    const monthlyVolumeMap = new Map();
    volumeResult.rows.forEach(row => {
      monthlyVolumeMap.set(parseInt(row.month, 10), parseInt(row.count, 10));
    });

    last6Months = [];
    labels = [];
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    for (let i = 5; i >= 0; i--) {
      let m = currentMonth - i;
      if (m <= 0) m += 12;
      last6Months.push(monthlyVolumeMap.get(m) || 0);
      labels.push(monthNames[m - 1]);
    }

    const routesResult = await pool.query('SELECT code as label, duration as value FROM routes ORDER BY duration DESC LIMIT 5');
    routeDuration = routesResult.rows.map(r => ({
      label: r.label,
      value: parseFloat(r.value)
    }));

    const logsResult = await pool.query(`
      SELECT COUNT(*) FROM logs 
      WHERE type = 'alert' 
      AND created_at >= CURRENT_DATE - INTERVAL '1 month'
    `);
    const alertsCount = parseInt(logsResult.rows[0].count, 10);
    safetyScore = Math.max(100 - (alertsCount * 5), 0);

  } catch (error) {
    console.error("Failed to fetch analytics data", error);
  }

  const statCards = [
    { label: 'Total Perjalanan', value: totalPerjalanan.toString(), note: 'All-time cargo trips', icon: 'fleet', tone: 'violet' },
    { label: 'Rata-rata Waktu', value: `${avgDuration}h`, note: 'Per voyage', icon: 'clock', tone: 'blue' },
    { label: 'On-Time Rate', value: `${onTimeRate}%`, note: 'Delivery success', icon: 'analytics', tone: 'green' },
    { label: 'Delay Rate', value: `${delayRate}%`, note: 'Delayed voyages', icon: 'percent', tone: 'yellow' },
  ]

  const maxVolume = Math.max(...last6Months, 10);
  const linePoints = last6Months
    .map((value, index) => {
      const x = 50 + index * 70
      const y = 180 - (value / maxVolume) * 140
      return `${x},${y}`
    })
    .join(' ')

  const maxDuration = Math.max(...routeDuration.map(r => r.value), 100);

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
            {last6Months.map((value, index) => {
              const x = 50 + index * 70
              const y = 180 - (value / maxVolume) * 140
              return <circle key={`${value}-${index}`} cx={x} cy={y} r="4.5" className="line-chart-dot" />
            })}
            <g className="chart-axis">
              {labels.map((month, index) => (
                <text key={month} x={50 + index * 70} y="216">{month}</text>
              ))}
              {[0, maxVolume / 4, maxVolume / 2, maxVolume * 0.75, maxVolume].reverse().map((value, index) => (
                <text key={value} x="18" y={35 + index * 35}>{Math.round(value)}</text>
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
            {routeDuration.length > 0 ? routeDuration.map((item) => (
              <div key={item.label} className="bar-column">
                <div className="bar-track">
                  <div className="bar-fill" style={{ height: `${Math.round((item.value / maxDuration) * 100)}%` }} />
                </div>
                <span>{item.label}</span>
              </div>
            )) : <p style={{ textAlign: 'center', opacity: 0.5, marginTop: '50px' }}>No route data</p>}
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
          <strong>{safetyScore}%</strong>
          <p>{100 - safetyScore > 0 ? 'Recent alerts detected' : 'Zero incidents this month'}</p>
        </article>
        <article className="mini-stat-card">
          <h3>Fleet Utilization</h3>
          <strong>{utilization}%</strong>
          <p>Active vessels ratio</p>
        </article>
      </div>
    </section>
  )
}
