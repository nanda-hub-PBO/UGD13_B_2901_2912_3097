'use client'

import { submenuContent } from '../lib/constants'

interface NavSubmenuProps {
  tabId: keyof typeof submenuContent
  onSelectTab: (target: string) => void
}

export default function NavSubmenu({ tabId, onSelectTab }: NavSubmenuProps) {
  const section = submenuContent[tabId]

  if (!section) {
    return null
  }

  return (
    <div className="nav-submenu" role="menu" aria-label={`${tabId} submenu`}>
      <div className="nav-submenu-pointer" />
      <div className="nav-submenu-grid">
        <div className="nav-submenu-column">
          <h3>{section.leftTitle}</h3>
          {section.leftItems.map((item) => (
            <button
              key={`${tabId}-${item.title}`}
              type="button"
              className="nav-submenu-item"
              onClick={() => onSelectTab(item.target)}
            >
              <strong>{item.title}</strong>
              <span>{item.detail}</span>
            </button>
          ))}
        </div>
        <div className="nav-submenu-column">
          <h3>{section.rightTitle}</h3>
          {section.rightItems.map((item) => (
            <button
              key={`${tabId}-${item.title}`}
              type="button"
              className="nav-submenu-item"
              onClick={() => onSelectTab(item.target)}
            >
              <strong>{item.title}</strong>
              <span>{item.detail}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
