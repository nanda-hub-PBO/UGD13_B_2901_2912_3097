export default function FleetLoading() {
  return (
    <section className="console-section dashboard-skeleton">
      <div className="toolbar-card">
        <div className="toolbar-top">
          <div className="dashboard-skeleton-line medium" style={{ height: '40px', margin: 0, width: '300px' }} />
          <div className="dashboard-skeleton-line short" style={{ height: '40px', margin: 0 }} />
        </div>
        <div className="toolbar-stats">
          {[1, 2, 3, 4].map(i => (
             <div key={i} className="toolbar-stat">
               <div className="dashboard-skeleton-line tiny" style={{ margin: '0 0 8px 0' }} />
               <div className="dashboard-skeleton-line short" style={{ margin: 0 }} />
             </div>
          ))}
        </div>
      </div>

      <div className="section-heading">
        <div className="dashboard-skeleton-line short" />
        <div className="dashboard-skeleton-line tiny" />
      </div>

      <div className="fleet-grid">
        {[1, 2, 3, 4].map((i) => (
          <article key={i} className="fleet-card">
            <div className="fleet-card-top">
              <div className="fleet-card-title">
                <div className="dashboard-skeleton-avatar" style={{ opacity: 0.5, borderRadius: '8px' }} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '150px' }}>
                  <div className="dashboard-skeleton-line medium" style={{ margin: 0 }} />
                  <div className="dashboard-skeleton-line tiny" style={{ margin: 0 }} />
                </div>
              </div>
              <div className="dashboard-skeleton-pill" />
            </div>
            <div className="fleet-meta" style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
               {[1, 2, 3, 4].map(j => <div key={j} className="dashboard-skeleton-line short" style={{ margin: 0 }} />)}
            </div>
            <div className="fleet-footer" style={{ marginTop: '24px' }}>
              <div className="dashboard-skeleton-line tiny" style={{ margin: 0, width: '40px' }} />
              <div className="dashboard-skeleton-line short" style={{ margin: 0, width: '60px' }} />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
