export default function Icon({ name }: { name: string }) {
  const common = { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

  switch (name) {
    case 'dashboard':
      return (
        <svg {...common}>
          <path d="M3 13h8V3H3zM13 21h8v-6h-8zM13 10h8V3h-8zM3 21h8v-4H3z" />
        </svg>
      )
    case 'fleet':
      return (
        <svg {...common}>
          <path d="M3 18c2.5-2.5 5.2-3.8 9-3.8s6.5 1.3 9 3.8" />
          <path d="M6 16 8.5 7h7L18 16" />
          <path d="M9 7h6" />
          <circle cx="7" cy="18" r="1.2" />
          <circle cx="17" cy="18" r="1.2" />
        </svg>
      )
    case 'map':
      return (
        <svg {...common}>
          <path d="M12 21s6-5.3 6-11a6 6 0 1 0-12 0c0 5.7 6 11 6 11Z" />
          <circle cx="12" cy="10" r="2.2" />
        </svg>
      )
    case 'analytics':
      return (
        <svg {...common}>
          <path d="m4 15 5-5 4 4 7-8" />
          <path d="M4 20h16" />
        </svg>
      )
    case 'mail':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      )
    case 'bell':
      return (
        <svg {...common}>
          <path d="M15 17H5.5a1.5 1.5 0 0 1-1.3-2.2L6 12V9a6 6 0 1 1 12 0v3l1.8 2.8A1.5 1.5 0 0 1 18.5 17H15" />
          <path d="M9.5 20a2.5 2.5 0 0 0 5 0" />
        </svg>
      )
    case 'user':
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="3.2" />
          <path d="M5 20a7 7 0 0 1 14 0" />
        </svg>
      )
    case 'anchor':
      return (
        <svg {...common}>
          <circle cx="12" cy="5" r="1.5" />
          <path d="M12 7v11" />
          <path d="M8 10h8" />
          <path d="M7 14a5 5 0 0 0 10 0" />
        </svg>
      )
    case 'warning':
      return (
        <svg {...common}>
          <path d="M12 4 3.8 18a1 1 0 0 0 .9 1.5h14.6a1 1 0 0 0 .9-1.5L12 4Z" />
          <path d="M12 9v4" />
          <path d="M12 17h.01" />
        </svg>
      )
    case 'tool':
      return (
        <svg {...common}>
          <path d="m14 7 3-3 3 3-3 3" />
          <path d="m4 20 8.5-8.5" />
          <path d="m9 5 10 10" />
        </svg>
      )
    case 'clock':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 8v5l3 2" />
        </svg>
      )
    case 'percent':
      return (
        <svg {...common}>
          <path d="m6 18 12-12" />
          <circle cx="7.5" cy="7.5" r="1.8" />
          <circle cx="16.5" cy="16.5" r="1.8" />
        </svg>
      )
    case 'search':
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4 4" />
        </svg>
      )
    case 'filter':
      return (
        <svg {...common}>
          <path d="M4 6h16l-6 7v5l-4-2v-3z" />
        </svg>
      )
    case 'expand':
      return (
        <svg {...common}>
          <path d="M14 4h6v6" />
          <path d="m20 4-7 7" />
          <path d="M10 20H4v-6" />
          <path d="m4 20 7-7" />
        </svg>
      )
    case 'ship':
      return (
        <svg {...common}>
          <path d="M4 16c2.4 1.6 4.8 2.4 8 2.4s5.6-.8 8-2.4" />
          <path d="m7 14 1.8-6h6.4L17 14" />
          <path d="M9 8V5h6v3" />
        </svg>
      )
    case 'route':
      return (
        <svg {...common}>
          <path d="M6 18h.01" />
          <path d="M18 6h.01" />
          <path d="M7 18c4 0 2-8 8-8" />
        </svg>
      )
    case 'users':
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="2.5" />
          <path d="M4 18a5 5 0 0 1 10 0" />
          <circle cx="17" cy="10" r="2" />
          <path d="M15 18a4 4 0 0 1 5 0" />
        </svg>
      )
    case 'activity':
      return (
        <svg {...common}>
          <path d="M3 12h4l2-5 4 10 2-5h6" />
        </svg>
      )
    case 'add-user':
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="2.5" />
          <path d="M4 18a5 5 0 0 1 10 0" />
          <path d="M19 8v6" />
          <path d="M16 11h6" />
        </svg>
      )
    case 'edit':
      return (
        <svg {...common}>
          <path d="M4 20h4l10-10-4-4L4 16v4Z" />
          <path d="m12 6 4 4" />
        </svg>
      )
    case 'delete':
      return (
        <svg {...common}>
          <path d="M5 7h14" />
          <path d="M9 7V5h6v2" />
          <path d="M8 7v12h8V7" />
        </svg>
      )
    case 'login':
      return (
        <svg {...common}>
          <path d="M10 17H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h4" />
          <path d="m13 15 4-3-4-3" />
          <path d="M9 12h8" />
        </svg>
      )
    case 'logout':
      return (
        <svg {...common}>
          <path d="M10 17H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h4" />
          <path d="m14 9 4 3-4 3" />
          <path d="M18 12H9" />
        </svg>
      )
    case 'chevron-left':
      return (
        <svg {...common}>
          <path d="m15 6-6 6 6 6" />
        </svg>
      )
    case 'chevron-right':
      return (
        <svg {...common}>
          <path d="m9 6 6 6-6 6" />
        </svg>
      )
    case 'alert':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 8v4" />
          <path d="M12 16h.01" />
        </svg>
      )
    case 'weather':
      return (
        <svg {...common}>
          <path d="M8 18h8a4 4 0 0 0 .6-8A5.5 5.5 0 0 0 6 11.5 3.5 3.5 0 0 0 8 18Z" />
        </svg>
      )
    case 'humidity':
      return (
        <svg {...common}>
          <path d="M12 4s4.5 4.7 4.5 8.2A4.5 4.5 0 1 1 7.5 12.2C7.5 8.7 12 4 12 4Z" />
        </svg>
      )
    case 'visibility':
      return (
        <svg {...common}>
          <path d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z" />
          <circle cx="12" cy="12" r="2.5" />
        </svg>
      )
    case 'pressure':
      return (
        <svg {...common}>
          <circle cx="12" cy="13" r="7" />
          <path d="M12 13 16 9" />
          <path d="M12 6v1" />
        </svg>
      )
    case 'sound':
      return (
        <svg {...common}>
          <path d="M11 5 7 8H4v8h3l4 3V5Z" />
          <path d="M16 9a4 4 0 0 1 0 6" />
          <path d="M18.5 6.5a7.5 7.5 0 0 1 0 11" />
        </svg>
      )
    case 'close':
      return (
        <svg {...common}>
          <path d="m6 6 12 12" />
          <path d="M18 6 6 18" />
        </svg>
      )
    default:
      return null
  }
}
