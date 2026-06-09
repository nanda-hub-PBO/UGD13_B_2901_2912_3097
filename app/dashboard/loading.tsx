export default function DashboardLoading() {
  return (
    <section className="console-section dashboard-skeleton">
      <div className="section-heading">
        <div className="dashboard-skeleton-line short" />
      </div>

      <div className="overview-grid">
        {[1, 2, 3, 4, 5].map((i) => (
          <article key={i} className="metric-card">
            <div className="metric-icon dashboard-skeleton-avatar" style={{ margin: 0, opacity: 0.5, borderRadius: '12px' }} />
            <div className="metric-copy" style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
              <div className="dashboard-skeleton-line short" style={{ margin: 0 }} />
              <div className="dashboard-skeleton-line tiny" style={{ margin: 0 }} />
            </div>
          </article>
        ))}
      </div>

      <div className="panel-card">
        <div className="panel-header">
          <div style={{ width: '200px' }}>
            <div className="dashboard-skeleton-line medium" />
            <div className="dashboard-skeleton-line short" />
          </div>
          <div className="dashboard-skeleton-pill" />
        </div>
        <div className="table-wrap" style={{ padding: '24px' }}>
          <div className="dashboard-skeleton-block" style={{ height: '300px' }} />
        </div>
      </div>
    </section>
  )
}
