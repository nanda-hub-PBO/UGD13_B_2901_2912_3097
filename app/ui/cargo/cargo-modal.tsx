'use client'

import { useRouter } from "next/navigation"

export default function CargoModal({ children, title = "DATA CARGO", subtitle }: { children: React.ReactNode, title?: string, subtitle?: string }) {
  const router = useRouter()

  const handleClose = () => {
    router.push('/admin/cargo')
  }

  return (
    <div className="admin-modal-backdrop" role="presentation" onClick={handleClose}>
      <div
        className="admin-modal"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="panel-header compact admin-modal-header" style={{ marginBottom: '1rem', padding: '16px' }}>
          <div className="admin-title-row">
            <div>
              <h2 id="admin-cargo-form-title">{title}</h2>
              {subtitle && <p style={{ color: 'rgba(204, 161, 255, 0.72)', fontSize: '0.78rem', letterSpacing: '0.04em', marginTop: '6px' }}>{subtitle}</p>}
            </div>
          </div>
          <button type="button" className="icon-button admin-close-button" onClick={handleClose} aria-label="Close form">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div style={{ padding: '0 16px 16px' }}>
          {children}
        </div>
      </div>
    </div>
  )
}
