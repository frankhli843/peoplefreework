export function RealEstateIcon({ name, size = 22, className = '' }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.85,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
    'aria-hidden': 'true',
  }

  switch (name) {
    case 'hero':
      return (
        <svg {...common}>
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5.5 9.5V20h13V9.5" />
          <path d="M9.5 20v-5.5h5V20" />
          <circle cx="18.5" cy="5.5" r="2.2" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'smsGroup':
      return (
        <svg {...common}>
          <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7A2.5 2.5 0 0 1 17.5 16H10l-4.5 3.5V16H6.5A2.5 2.5 0 0 1 4 13.5v-7Z" />
          <path d="M8.5 9.5h7" />
          <path d="M8.5 12.5h4.5" />
        </svg>
      )
    case 'alertBell':
      return (
        <svg {...common}>
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 8.5-3 8.5h18s-3-1.5-3-8.5" />
          <path d="M10.3 20a2 2 0 0 0 3.4 0" />
          <circle cx="18.5" cy="5.5" r="2.5" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'mute':
      return (
        <svg {...common}>
          <path d="M8.7 4.7A6 6 0 0 1 18 8c0 2.9.6 4.9 1.3 6.2" />
          <path d="M6 8c0 7-3 8.5-3 8.5h12.5" />
          <path d="M10.3 20a2 2 0 0 0 3.4 0" />
          <path d="m3 3 18 18" />
        </svg>
      )
    case 'lockbox':
      return (
        <svg {...common}>
          <rect x="4" y="10" width="16" height="10" rx="2.5" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3" />
          <circle cx="12" cy="14.5" r="1.2" fill="currentColor" stroke="none" />
          <path d="M12 15.7V17.5" />
        </svg>
      )
    case 'closing':
      return (
        <svg {...common}>
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <path d="M14 3v5h5" />
          <path d="m9 14.5 2 2 4-4.5" />
        </svg>
      )
    case 'digest':
      return (
        <svg {...common}>
          <rect x="4" y="3.5" width="16" height="17" rx="2.5" />
          <path d="M8 8.5h8" />
          <path d="M8 12.5h8" />
          <path d="M8 16.5h5" />
        </svg>
      )
    case 'shield':
      return (
        <svg {...common}>
          <path d="M12 3 5 6v5.5c0 4.6 3 8.4 7 9.5 4-1.1 7-4.9 7-9.5V6l-7-3Z" />
          <path d="m9.2 12.2 1.9 1.9 3.8-4.1" />
        </svg>
      )
    case 'calendar':
      return (
        <svg {...common}>
          <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
          <path d="M8 3v4" />
          <path d="M16 3v4" />
          <path d="M3.5 9.5h17" />
          <path d="m9.5 14.5 1.8 1.8 3.5-3.8" />
        </svg>
      )
    case 'inbox':
      return (
        <svg {...common}>
          <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
          <path d="m4.5 7 7.5 5.5L19.5 7" />
        </svg>
      )
    case 'context':
      return (
        <svg {...common}>
          <circle cx="6" cy="7" r="2.5" />
          <circle cx="18" cy="7" r="2.5" />
          <circle cx="12" cy="17.5" r="2.5" />
          <path d="M8.3 8.1 10.6 15.3" />
          <path d="M15.7 8.1 13.4 15.3" />
          <path d="M8.5 7h7" />
        </svg>
      )
    case 'draft':
      return (
        <svg {...common}>
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      )
    case 'spark':
      return (
        <svg {...common}>
          <path d="M13 2 4.5 13h6L11 22l8.5-11h-6L13 2Z" />
        </svg>
      )
    case 'check':
    default:
      return (
        <svg {...common}>
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        </svg>
      )
  }
}
