export default function AdminActivityLoading() {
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

        <div className="activity-feed" style={{ padding: '24px' }}>
          {[1, 2, 3, 4, 5].map(row => (
            <div key={row} className="activity-card" style={{ padding: '16px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
               <div className="dashboard-skeleton-pill" style={{ width: '40px', height: '40px', margin: 0, borderRadius: '50%' }} />
               <div style={{ flex: 1 }}>
                 <div className="dashboard-skeleton-line short" style={{ marginBottom: '8px' }} />
                 <div className="dashboard-skeleton-line tiny" style={{ margin: 0 }} />
               </div>
               <div className="dashboard-skeleton-line tiny" style={{ width: '60px', margin: 0 }} />
            </div>
          ))}
        </div>

        <div className="admin-stats-strip" style={{ display: 'flex', gap: '16px', padding: '0 24px 24px' }}>
           {[1, 2, 3, 4, 5].map(i => (
             <div key={i} className="admin-mini-card" style={{ height: '80px', flex: 1, background: 'rgba(255,255,255,0.03)', borderRadius: '8px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div className="dashboard-skeleton-line medium" style={{ margin: '0 auto 8px', width: '40px' }} />
                <div className="dashboard-skeleton-line tiny" style={{ margin: '0 auto', width: '60px' }} />
             </div>
           ))}
        </div>
      </div>
    </section>
  )
}
