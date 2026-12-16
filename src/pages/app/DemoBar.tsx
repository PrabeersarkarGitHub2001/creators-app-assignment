import { useEffect, useRef, useState } from 'react'
import { Calendar, RotateCcw, Sparkle, X } from '../../components/Icons'
import { useRouter } from '../../lib/router'
import { defaultAvailability, initialRequests, initialUpcoming } from '../../lib/data'
import { useApp, type CallPhase } from '../../lib/store'
import { leaveGuard } from '../../lib/guard'

/**
 * Discreet floating helper that lets reviewers jump straight to any designed
 * state (intro, dashboard, live call, availability, etc.). Purely a demo aid —
 * every state is also reachable through the real flow.
 */
export default function DemoBar() {
  const [open, setOpen] = useState(false)
  const { path, navigate } = useRouter()
  const { store, patch, reset } = useApp()
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [open])

  const tryGo = (fn: () => void) => {
    if (leaveGuard.active && leaveGuard.requestLeave) {
      // let the availability page handle its unsaved-changes modal first
      setOpen(false)
      leaveGuard.requestLeave(path === '/availability' ? '/availability' : '/bookings')
      return
    }
    fn()
    setOpen(false)
  }

  const go = (to: string, changes: Parameters<typeof patch>[0]) => {
    tryGo(() => {
      patch(changes)
      if (to !== path) navigate(to)
    })
  }

  const setPhase = (phase: CallPhase) => {
    patch({ callPhase: phase, setupDone: true })
  }

  return (
    <div className="demo" ref={ref}>
      {open && (
        <div className="demo-panel" role="dialog" aria-label="Demo controls">
          <div className="demo-panel-head">
            <b>Demo controls</b>
            <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Close demo controls">
              <X size={14} />
            </button>
          </div>
          <p className="demo-hint">Jump to any designed state. These shortcuts only speed up review.</p>

          <div className="demo-section">Screens</div>
          <button type="button" className="demo-item" onClick={() => go('/', { signedIn: false })}>
            Sign in <span>3a</span>
          </button>
          <button
            type="button"
            className="demo-item"
            onClick={() => go('/bookings', { signedIn: true, setupDone: false })}
          >
            Bookings · first-time intro <span>C0</span>
          </button>
          <button
            type="button"
            className="demo-item"
            onClick={() =>
              go('/bookings', { signedIn: true, setupDone: true, requests: initialRequests, upcoming: initialUpcoming })
            }
          >
            Bookings · dashboard <span>C1</span>
          </button>
          <button type="button" className="demo-item" onClick={() => go('/availability', { signedIn: true, setupDone: true })}>
            Availability &amp; pricing <span>C5</span>
          </button>
          <button type="button" className="demo-item" onClick={() => go('/website', { signedIn: true })}>
            Your website preview <span>3g</span>
          </button>
          <button type="button" className="demo-item" onClick={() => go('/profile', {})}>
            Complete profile <span>3f</span>
          </button>

          <div className="demo-section">Call state</div>
          <div className="demo-seg">
            {(['upcoming', 'window', 'live'] as CallPhase[]).map((p) => (
              <button
                key={p}
                type="button"
                className={store.callPhase === p ? 'on' : ''}
                onClick={() =>
                  tryGo(() => {
                    setPhase(p)
                    if (path !== '/bookings') navigate('/bookings')
                  })
                }
              >
                {p === 'upcoming' ? 'Upcoming' : p === 'window' ? 'Join window' : 'Live now'}
              </button>
            ))}
          </div>

          <div className="demo-section">Data</div>
          <button
            type="button"
            className="demo-item"
            onClick={() => {
              tryGo(() => {
                reset()
                navigate('/')
              })
            }}
          >
            <RotateCcw size={13} /> Reset demo &amp; sign out
          </button>
        </div>
      )}
      <button
        type="button"
        className={`demo-fab${open ? ' open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <Sparkle size={14} /> Demo
      </button>
    </div>
  )
}

/** Used by reset flows to ensure default store shape stays in sync. */
export const freshDefaults = {
  availability: defaultAvailability,
  requests: initialRequests,
  upcoming: initialUpcoming,
}
