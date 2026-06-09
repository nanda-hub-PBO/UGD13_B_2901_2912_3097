export default function AnalyticsLoading() {
  return (
    <section className="console-section dashboard-skeleton">
      <div className="section-heading">
        <div className="dashboard-skeleton-line short" />
        <div className="dashboard-skeleton-line tiny" />
      </div>

      <div className="analytics-top-grid">
        {[1, 2, 3, 4].map((i) => (
          <article key={i} className="metric-card analytics">
            <div className="metric-icon dashboard-skeleton-avatar" style={{ margin: 0, opacity: 0.5, borderRadius: '12px' }} />
            <div className="metric-copy" style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
              <div className="dashboard-skeleton-line short" style={{ margin: 0 }} />
              <div className="dashboard-skeleton-line tiny" style={{ margin: 0 }} />
              <div className="dashboard-skeleton-line tiny" style={{ margin: 0, width: '40%' }} />
            </div>
          </article>
        ))}
      </div>

      <div className="analytics-grid">
        <article className="panel-card chart-card">
          <div className="panel-header compact">
             <div style={{ width: '200px' }}>
               <div className="dashboard-skeleton-line medium" style={{ marginBottom: '8px' }} />
               <div className="dashboard-skeleton-line tiny" style={{ margin: 0 }} />
             </div>
          </div>
          <div className="dashboard-skeleton-block" style={{ height: '240px', margin: '24px' }} />
        </article>
        <article className="panel-card chart-card">
          <div className="panel-header compact">
             <div style={{ width: '200px' }}>
               <div className="dashboard-skeleton-line medium" style={{ marginBottom: '8px' }} />
               <div className="dashboard-skeleton-line tiny" style={{ margin: 0 }} />
             </div>
          </div>
          <div className="dashboard-skeleton-block" style={{ height: '240px', margin: '24px' }} />
        </article>
      </div>

      <div className="mini-analytics-grid">
        {[1, 2, 3].map(i => (
          <article key={i} className="mini-stat-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div className="dashboard-skeleton-line short" style={{ margin: 0 }} />
            <div className="dashboard-skeleton-line medium" style={{ margin: 0, width: '50%' }} />
            <div className="dashboard-skeleton-line tiny" style={{ margin: 0 }} />
          </article>
        ))}
      </div>
    </section>
  )
}
