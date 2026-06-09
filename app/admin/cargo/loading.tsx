export default function AdminCargoLoading() {
  return (
    <section className="console-section admin-section dashboard-skeleton">
      <div className="admin-switcher" style={{ display: 'flex', gap: '8px' }}>
        {[1, 2, 3, 4].map(i => <div key={i} className="dashboard-skeleton-line short" style={{ height: '36px', width: '120px', margin: 0, borderRadius: '8px' }} />)}
      </div>

      <div className="panel-card admin-panel">
        <div className="panel-header">
           <div style={{ width: '200px' }}>
             <div className="dashboard-skeleton-line medium" style={{ marginBottom: '8px' }} />
             <div className="dashboard-skeleton-line tiny" style={{ margin: 0 }} />
           </div>
           <div className="dashboard-skeleton-pill" style={{ height: '40px', width: '120px' }} />
        </div>

        <div style={{ padding: '0 24px' }}>
           <div className="dashboard-skeleton-line medium" style={{ height: '44px', width: '100%', margin: '0 0 24px 0', borderRadius: '8px' }} />
        </div>

        <div className="table-wrap admin-table-wrap" style={{ padding: '0 24px 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
             {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => <div key={i} className="dashboard-skeleton-line tiny" style={{ width: '80px', margin: 0 }} />)}
          </div>
          {[1, 2, 3, 4, 5, 6].map(row => (
             <div key={row} style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
               {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => <div key={i} className="dashboard-skeleton-line short" style={{ width: '80px', margin: 0 }} />)}
             </div>
          ))}
        </div>
      </div>
    </section>
  )
}
