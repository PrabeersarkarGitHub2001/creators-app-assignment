import { useState, type ReactNode } from 'react'
import {
  BookOpen,
  Briefcase,
  Calendar,
  Chart,
  ChevronDown,
  ChevronRight,
  Home,
  LogoMark,
  Message,
  Send,
  Wallet,
  Zap,
} from '../../components/Icons'
import { useRouter } from '../../lib/router'
import { useApp } from '../../lib/store'
import { attemptNavigate } from '../../lib/guard'
import { useToast } from '../../lib/toast'
import DemoBar from './DemoBar'

type NavItem = {
  label: string
  icon: (p: { size?: number; className?: string }) => ReactNode
  to?: string
  active?: boolean
  badge?: number
}

const OVERVIEW: NavItem[] = [
  { label: 'Home', icon: Home },
  { label: 'Bookings', icon: Calendar, to: '/bookings' },
  { label: 'Messages', icon: Message },
  { label: 'Analytics', icon: Chart },
]

const MAIN: NavItem[] = [
  { label: 'Brands & Work', icon: Briefcase, badge: 3 },
  { label: 'DM Automation', icon: Zap },
  { label: 'Scheduling Posts', icon: Send },
]

const MORE: NavItem[] = [
  { label: 'Wallet & Earnings', icon: Wallet },
  { label: 'Learn & Earn', icon: BookOpen },
]

export function Sidebar() {
  const { path, navigate } = useRouter()
  const { store } = useApp()
  const toast = useToast()

  const displayName =
    store.firstName || store.lastName ? `${store.firstName} ${store.lastName}`.trim() : 'Karina Dang'
  const displayEmail = store.email || 'karina.dang@gmail.com'
  const initials = (
    store.firstName || store.lastName
      ? `${store.firstName[0] ?? ''}${store.lastName[0] ?? ''}`
      : 'KD'
  ).toUpperCase()

  const notInScope = (label: string) => {
    toast.show(`${label} isn't part of this demo`, {
      detail: 'The assignment scope covers sign-in, onboarding, Bookings & Availability.',
      kind: 'info',
    })
  }

  const renderItem = (item: NavItem, idx: number) => {
    const active = item.to === '/bookings' && (path === '/bookings' || path === '/availability')
    const Icon = item.icon
    return (
      <button
        key={item.label}
        type="button"
        className={`nav-item${active ? ' active' : ''}`}
        onClick={() => (item.to ? attemptNavigate(item.to, navigate) : notInScope(item.label))}
        aria-current={active ? 'page' : undefined}
        style={{ animationDelay: `${idx * 18}ms` }}
      >
        <Icon size={16} className="nav-icon" />
        <span className="nav-label">{item.label}</span>
        {item.badge ? <span className="nav-badge">{item.badge}</span> : null}
      </button>
    )
  }

  return (
    <aside className="side" aria-label="Dashboard navigation">
      <button
        type="button"
        className="side-brand"
        onClick={() => attemptNavigate('/bookings', navigate)}
        aria-label="Creators.app home"
      >
        <LogoMark size={24} />
        <span>Creators.app</span>
      </button>

      <div className="side-kicker">YOUR WEBSITE</div>
      <button
        type="button"
        className="site-pill"
        onClick={() => attemptNavigate('/website', navigate)}
        title="Open your website preview"
      >
        <span className="site-avatar">
          {store.avatar ? <img src={store.avatar} alt="" /> : initials}
        </span>
        <span className="site-url">creators.app/{store.username}</span>
        <ChevronRight size={13} />
      </button>

      <div className="side-kicker">OVERVIEW</div>
      <nav className="nav-group">{OVERVIEW.map(renderItem)}</nav>

      <div className="side-kicker">MAIN</div>
      <nav className="nav-group">{MAIN.map((it, i) => renderItem(it, i + 4))}</nav>

      <div className="side-kicker">MORE</div>
      <nav className="nav-group">{MORE.map((it, i) => renderItem(it, i + 7))}</nav>

      <div className="side-spacer" />

      <button type="button" className="side-user" onClick={() => navigate('/')} title="Back to sign in">
        <span className="user-avatar">
          {store.avatar ? <img src={store.avatar} alt="" /> : initials}
        </span>
        <span className="user-meta">
          <b>{displayName}</b>
          <span>{displayEmail}</span>
        </span>
        <ChevronDown size={13} />
      </button>
    </aside>
  )
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="dash">
      <Sidebar />
      <main className="dash-main">{children}</main>
      <DemoBar />
    </div>
  )
}
