import type { ReactNode, CSSProperties } from 'react'

type IconProps = { size?: number; className?: string; style?: CSSProperties; strokeWidth?: number }

function S({
  children,
  size = 16,
  className,
  style,
  strokeWidth = 1.7,
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export const ChevronDown = (p: IconProps) => (
  <S {...p}>
    <path d="m6 9 6 6 6-6" />
  </S>
)
export const ChevronRight = (p: IconProps) => (
  <S {...p}>
    <path d="m9 6 6 6-6 6" />
  </S>
)
export const ChevronLeft = (p: IconProps) => (
  <S {...p}>
    <path d="m15 6-6 6 6 6" />
  </S>
)
export const ArrowLeft = (p: IconProps) => (
  <S {...p}>
    <path d="M19 12H5" />
    <path d="m12 19-7-7 7-7" />
  </S>
)
export const ArrowRight = (p: IconProps) => (
  <S {...p}>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </S>
)
export const ArrowUpRight = (p: IconProps) => (
  <S {...p}>
    <path d="M7 17 17 7" />
    <path d="M7 7h10v10" />
  </S>
)
export const Home = (p: IconProps) => (
  <S {...p}>
    <path d="M3 10.5 12 3l9 7.5" />
    <path d="M5 9.5V21h14V9.5" />
    <path d="M10 21v-6h4v6" />
  </S>
)
export const Calendar = (p: IconProps) => (
  <S {...p}>
    <rect x="3" y="4.5" width="18" height="16" rx="2.5" />
    <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
  </S>
)
export const Message = (p: IconProps) => (
  <S {...p}>
    <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l2-3.2A8.5 8.5 0 1 1 21 11.5Z" />
  </S>
)
export const Chart = (p: IconProps) => (
  <S {...p}>
    <path d="M4 20V4M4 20h16" />
    <path d="M8 16v-4M12 16V8M16 16v-6M20 16V6" />
  </S>
)
export const Briefcase = (p: IconProps) => (
  <S {...p}>
    <rect x="2.5" y="7" width="19" height="13" rx="2.5" />
    <path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7M2.5 12.5h19" />
  </S>
)
export const Zap = (p: IconProps) => (
  <S {...p}>
    <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
  </S>
)
export const Send = (p: IconProps) => (
  <S {...p}>
    <path d="m22 2-7 20-4-9-9-4L22 2Z" />
    <path d="M22 2 11 13" />
  </S>
)
export const Wallet = (p: IconProps) => (
  <S {...p}>
    <rect x="3" y="6" width="18" height="14" rx="2.5" />
    <path d="M3 10h18M16.5 14.5h.5" />
  </S>
)
export const BookOpen = (p: IconProps) => (
  <S {...p}>
    <path d="M12 6.5C10.5 5 8.3 4.5 3 4.5v13c5.3 0 7.5.5 9 2 1.5-1.5 3.7-2 9-2v-13c-5.3 0-7.5.5-9 2Z" />
    <path d="M12 6.5v13" />
  </S>
)
export const Copy = (p: IconProps) => (
  <S {...p}>
    <rect x="9" y="9" width="12" height="12" rx="2.5" />
    <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
  </S>
)
export const ExternalLink = (p: IconProps) => (
  <S {...p}>
    <path d="M14 4h6v6" />
    <path d="M20 4 10 14" />
    <path d="M19 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4" />
  </S>
)
export const Plus = (p: IconProps) => (
  <S {...p}>
    <path d="M12 5v14M5 12h14" />
  </S>
)
export const Minus = (p: IconProps) => (
  <S {...p}>
    <path d="M5 12h14" />
  </S>
)
export const X = (p: IconProps) => (
  <S {...p}>
    <path d="M18 6 6 18M6 6l12 12" />
  </S>
)
export const Eye = (p: IconProps) => (
  <S {...p}>
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </S>
)
export const EyeOff = (p: IconProps) => (
  <S {...p}>
    <path d="M10.6 5.2A10.7 10.7 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-2.5 3.4M6.6 6.7A17.3 17.3 0 0 0 2 12s3.6 7 10 7c1.7 0 3.2-.5 4.5-1.2" />
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    <path d="m2 2 20 20" />
  </S>
)
export const Check = (p: IconProps) => (
  <S {...p}>
    <path d="m4 12.5 5 5L20 6.5" />
  </S>
)
export const User = (p: IconProps) => (
  <S {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c.8-4 3.8-6 8-6s7.2 2 8 6" />
  </S>
)
export const Video = (p: IconProps) => (
  <S {...p}>
    <rect x="2.5" y="6" width="13" height="12" rx="2.5" />
    <path d="m15.5 10.5 6-3.5v10l-6-3.5" />
  </S>
)
export const Phone = (p: IconProps) => (
  <S {...p}>
    <path d="M5 3h3.5l1.5 4.5L8 9.5a12 12 0 0 0 6.5 6.5l2-2L21 15.5V19a2 2 0 0 1-2 2C10.6 21 3 13.4 3 5a2 2 0 0 1 2-2Z" />
  </S>
)
export const CreditCard = (p: IconProps) => (
  <S {...p}>
    <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
    <path d="M2.5 10h19" />
  </S>
)
export const Info = (p: IconProps) => (
  <S {...p}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12 11v5.5M12 7.6v.4" />
  </S>
)
export const Clock = (p: IconProps) => (
  <S {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.2 2" />
  </S>
)
export const Globe = (p: IconProps) => (
  <S {...p}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M2.5 12h19M12 2.5c2.7 2.6 4 6 4 9.5s-1.3 6.9-4 9.5c-2.7-2.6-4-6-4-9.5s1.3-6.9 4-9.5Z" />
  </S>
)
export const MoreHorizontal = (p: IconProps) => (
  <S {...p}>
    <circle cx="5" cy="12" r="1.1" fill="currentColor" />
    <circle cx="12" cy="12" r="1.1" fill="currentColor" />
    <circle cx="19" cy="12" r="1.1" fill="currentColor" />
  </S>
)
export const ImageIcon = (p: IconProps) => (
  <S {...p}>
    <rect x="3" y="4" width="18" height="16" rx="2.5" />
    <circle cx="8.5" cy="9.5" r="1.5" />
    <path d="m21 16-5-5-8 8" />
  </S>
)
export const Mic = (p: IconProps) => (
  <S {...p}>
    <rect x="9" y="2.5" width="6" height="12" rx="3" />
    <path d="M5 11a7 7 0 0 0 14 0M12 18v3.5" />
  </S>
)
export const Smartphone = (p: IconProps) => (
  <S {...p}>
    <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
    <path d="M11 18.5h2" />
  </S>
)
export const Mail = (p: IconProps) => (
  <S {...p}>
    <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
    <path d="m3 7 9 6 9-6" />
  </S>
)
export const Lock = (p: IconProps) => (
  <S {...p}>
    <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
  </S>
)
export const Sparkle = (p: IconProps) => (
  <S {...p}>
    <path d="M12 3.5 13.8 9 19.5 11 13.8 13 12 18.5 10.2 13 4.5 11l5.7-2L12 3.5Z" />
  </S>
)
export const TrendUp = (p: IconProps) => (
  <S {...p}>
    <path d="m3 16 5.5-5.5 3.5 3.5L20 6" />
    <path d="M15 6h5v5" />
  </S>
)
export const RotateCcw = (p: IconProps) => (
  <S {...p}>
    <path d="M3 12a9 9 0 1 0 2.6-6.4L3 8" />
    <path d="M3 3v5h5" />
  </S>
)
export const Crown = (p: IconProps) => (
  <S {...p}>
    <path d="m3 8 4.5 4L12 5l4.5 7L21 8l-1.8 10H4.8L3 8Z" />
  </S>
)

export const GoogleIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
    <path
      fill="#FFC107"
      d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z"
    />
    <path
      fill="#FF3D00"
      d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.1 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"
    />
    <path
      fill="#4CAF50"
      d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"
    />
    <path
      fill="#1976D2"
      d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"
    />
  </svg>
)

export const AppleIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16.4 12.8c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-2-.9-3.2-.9-1.7 0-3.2 1-4 2.5-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.4 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.5-1-2.5-3.9ZM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.5Z" />
  </svg>
)

export const LogoMark = ({ size = 20, light = false }: { size?: number; light?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
    <rect width="32" height="32" rx="9" fill={light ? '#fff' : '#0a0a0a'} />
    <path
      d="M10 21.5V10.5h4.1c2.6 0 4.2 2.2 4.2 5.5s-1.6 5.5-4.2 5.5H10Zm2.4-2h1.6c1.2 0 1.9-1.2 1.9-3.5s-.7-3.5-1.9-3.5h-1.6v7Z"
      fill={light ? '#0a0a0a' : '#fff'}
    />
    <circle cx="23" cy="12" r="2" fill={light ? '#0a0a0a' : '#fff'} />
  </svg>
)
