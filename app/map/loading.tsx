export default function MapLoading() {
  return (
    <section className="console-section dashboard-skeleton">
      <div className="panel-card">
        <div className="panel-header">
          <div>
            <div className="map-title-row" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div className="dashboard-skeleton-avatar" style={{ opacity: 0.5, width: '24px', height: '24px', borderRadius: '4px' }} />
              <div className="dashboard-skeleton-line short" style={{ margin: 0, width: '150px' }} />
            </div>
            <div className="dashboard-skeleton-line tiny" style={{ marginTop: '12px' }} />
          </div>
        </div>
        <div className="map-stage" style={{ height: '600px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="dashboard-skeleton-block" style={{ width: '100%', height: '100%' }} />
        </div>
      </div>
    </section>
  )
}
