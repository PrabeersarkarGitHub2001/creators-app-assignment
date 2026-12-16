import { useEffect, useMemo, useState } from 'react'
import DashboardLayout from './DashboardLayout'
import RequestPanel from './RequestPanel'
import DeclineModal from './DeclineModal'
import {
  ArrowUpRight,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  Copy,
  CreditCard,
  Globe,
  Mic,
  MoreHorizontal,
  Sparkle,
  Video,
  X,
  Info,
} from '../../components/Icons'
import { inr, type FanRequest, type UpcomingCall } from '../../lib/data'
import { useApp, type CallPhase } from '../../lib/store'
import { useRouter } from '../../lib/router'
import { useToast } from '../../lib/toast'
import { attemptNavigate } from '../../lib/guard'

/* ------------------------------- Intro screen ------------------------------ */

function BookingsIntro() {
  const { navigate } = useRouter()
  return (
    <>
      <header className="page-head">
        <div>
          <h1 className="page-title">Bookings</h1>
          <p className="page-sub">Get booked for 1:1 calls by fans and brands.</p>
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-rings" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="hero-copy">
          <div className="hero-eyebrow">Bookings · 1:1 calls</div>
          <h2 id="hero-title" className="hero-title">
            Get paid for your time, and let brands come to you
          </h2>
          <p className="hero-text">
            Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the
            hours and prices — and approve every request.
          </p>
          <button type="button" className="btn btn-light hero-cta" onClick={() => attemptNavigate('/availability', navigate)}>
            Set up bookings <ArrowUpRight size={15} />
          </button>
          <p className="hero-note">Takes about 3 minutes. Nothing goes live until you share your link.</p>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="mock-request">
            <div className="mock-request-top">
              <span className="avatar avatar-sm avatar-gold">P</span>
              <div>
                <b>Priya Sharma</b>
                <span>Video · 30 min · ₹1,500</span>
              </div>
            </div>
            <div className="mock-request-actions">
              <span className="btn btn-outline btn-xs">Decline</span>
              <span className="btn btn-primary btn-xs">Accept</span>
            </div>
          </div>
          <div className="mock-collab">
            <span className="mock-collab-ico">
              <Sparkle size={12} />
            </span>
            Nike wants a collab call
          </div>
        </div>
      </section>

      <div className="steps-head">
        <span className="kicker-line">Get started · 2 steps · 2 ↳ optional</span>
        <span className="steps-progress">0 of 2 done</span>
      </div>

      <div className="steps-grid">
        <article className="step-card">
          <span className="step-num">1</span>
          <h3>Set your hours &amp; prices</h3>
          <p>Pick when people can book you and what each call costs — all on one page.</p>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => attemptNavigate('/availability', navigate)}>
            Set hours &amp; prices
          </button>
        </article>
        <article className="step-card">
          <span className="step-num">2</span>
          <h3>
            Let AI take brand calls <span className="mini-pill">Optional</span>
          </h3>
          <p>Your AI agent talks to your inbox, finds out budget and timeline, and sends you a summary.</p>
        </article>
      </div>
    </>
  )
}

/* --------------------------------- Helpers -------------------------------- */

function Sparkline() {
  return (
    <svg width="26" height="14" viewBox="0 0 26 14" fill="none" aria-hidden="true">
      <path
        d="M1 11.5 5.5 9l4 2.2L14.5 5l4 2.2L25 1.5"
        stroke="#3f9b6b"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function badgeFromWhen(when: string) {
  const m = when.match(/^([A-Za-z]{3}),\s*([A-Za-z]{3})\s+(\d{1,2})/)
  if (!m) return { top: 'OCT', day: '8' }
  return { top: m[2].toUpperCase(), day: m[3] }
}

function FanBadge({ top, day, dark = false }: { top: string; day: string; dark?: boolean }) {
  return (
    <span className={`date-badge${dark ? ' dark' : ''}`}>
      <i>{top}</i>
      <b>{day}</b>
    </span>
  )
}

/* ------------------------------- Call details ------------------------------ */

function CallDetailsModal({ call, onClose, onCancel }: { call: UpcomingCall; onClose: () => void; onCancel: (c: UpcomingCall) => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={`${call.name} call details`}>
      <div className="modal call-modal">
        <button type="button" className="modal-x" onClick={onClose} aria-label="Close">
          <X size={16} />
        </button>
        <div className="call-modal-head">
          <span className="avatar avatar-lg" style={{ background: call.color }}>
            {call.initials}
          </span>
          <div>
            <h2 className="modal-title left" style={{ marginBottom: 2 }}>
              {call.name}
            </h2>
            <p className="modal-sub left" style={{ marginBottom: 0 }}>
              {call.detail}
            </p>
          </div>
        </div>

        <div className="call-modal-grid">
          <div>
            <span className="sp-label">Call type</span>
            <b>{call.kind === 'Video' ? 'Video call' : 'Voice call'}</b>
          </div>
          <div>
            <span className="sp-label">Duration</span>
            <b>{call.duration} min</b>
          </div>
          <div>
            <span className="sp-label">You earn</span>
            <b>{inr(call.price)}</b>
          </div>
          <div>
            <span className="sp-label">Payment</span>
            <b>Held by Creators.app</b>
          </div>
        </div>

        <p className="helper" style={{ marginTop: 4 }}>
          A reminder and joining link are sent to both of you 24 hours and 10 minutes before the call.
        </p>

        <div className="modal-actions">
          <button type="button" className="btn btn-outline btn-sm" onClick={onClose}>
            Close
          </button>
          <button type="button" className="btn btn-outline btn-sm btn-danger-outline" onClick={() => onCancel(call)}>
            Cancel call
          </button>
        </div>
      </div>
    </div>
  )
}

/* --------------------------------- Call room ------------------------------- */

function CallRoom({ call, onLeave }: { call: UpcomingCall; onLeave: (seconds: number) => void }) {
  const [secs, setSecs] = useState(0)
  const [muted, setMuted] = useState(false)
  const [camOn, setCamOn] = useState(true)

  useEffect(() => {
    const t = window.setInterval(() => setSecs((s) => s + 1), 1000)
    return () => window.clearInterval(t)
  }, [])

  const mm = String(Math.floor(secs / 60)).padStart(2, '0')
  const ss = String(secs % 60).padStart(2, '0')

  return (
    <div className="callroom" role="dialog" aria-modal="true" aria-label={`Call with ${call.name}`}>
      <div className="callroom-top">
        <span className="callroom-live">
          <i /> Live · {mm}:{ss}
        </span>
        <span className="callroom-title">
          {call.kind} call · {call.duration} min
        </span>
      </div>
      <div className="callroom-stage">
        <div className="callroom-tile main" style={{ background: call.color }}>
          <span className="callroom-initials">{call.initials}</span>
          <span className="callroom-name">{call.name}</span>
        </div>
        <div className="callroom-tile self">
          <span>{camOn ? 'You' : 'Camera off'}</span>
        </div>
      </div>
      <div className="callroom-controls">
        <button type="button" className={`callroom-ctrl${muted ? ' off' : ''}`} onClick={() => setMuted((m) => !m)}>
          <Mic size={18} /> {muted ? 'Unmute' : 'Mute'}
        </button>
        <button type="button" className={`callroom-ctrl${camOn ? '' : ' off'}`} onClick={() => setCamOn((c) => !c)}>
          <Video size={18} /> {camOn ? 'Camera' : 'Camera off'}
        </button>
        <button type="button" className="callroom-ctrl end" onClick={() => onLeave(secs)}>
          End call
        </button>
      </div>
    </div>
  )
}

/* ------------------------------- Dashboard -------------------------------- */

function phaseLabel(phase: CallPhase) {
  if (phase === 'live') return 'Started 2 min ago'
  if (phase === 'window') return 'in 8 min'
  return 'in 2h 15m'
}

function UpcomingRows({
  upcoming,
  phase,
  onJoin,
  onDetails,
  menuFor,
  setMenuFor,
  onCancelCall,
}: {
  upcoming: UpcomingCall[]
  phase: CallPhase
  onJoin: () => void
  onDetails: (c: UpcomingCall) => void
  menuFor: string | null
  setMenuFor: (id: string | null) => void
  onCancelCall: (c: UpcomingCall) => void
}) {
  const toast = useToast()
  return (
    <div className="upcoming-card">
      {upcoming.length === 0 && (
        <div className="upcoming-empty">
          No upcoming calls yet. Accepted requests show up here with a join button 10 minutes before start.
        </div>
      )}
      {upcoming.map((c, i) => {
        const isNext = i === 0
        const joinable = isNext && (phase === 'live' || phase === 'window')
        const menuOpen = menuFor === c.id
        return (
          <div className="upcoming-row" key={c.id}>
            <FanBadge top={c.badgeTop} day={c.badgeDay} dark={isNext} />
            <span className="avatar avatar-sm" style={{ background: c.color }}>
              {c.initials}
            </span>
            <div className="upcoming-info">
              <b>{c.name}</b>
              <span>
                <Video size={12} /> {c.meta}
              </span>
            </div>
            <div className="upcoming-actions">
              {joinable ? (
                <>
                  {phase === 'live' ? (
                    <span className="live-tag">
                      <i /> Live
                    </span>
                  ) : (
                    <span className="starts-in soon">
                      <Clock size={12} /> Starts in 8 min
                    </span>
                  )}
                  <button
                    type="button"
                    className={`btn join-pill${phase === 'live' ? ' live' : ''}`}
                    onClick={onJoin}
                  >
                    <Video size={12} /> {phase === 'live' ? 'Join now' : 'Join'}
                  </button>
                </>
              ) : isNext ? (
                <span className="starts-in">
                  <Clock size={12} /> Starts in 2h 15m
                </span>
              ) : (
                <button type="button" className="btn btn-outline btn-xs" onClick={() => onDetails(c)}>
                  Details
                </button>
              )}
              <span className="menu-wrap">
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={`More options for ${c.name}`}
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  onClick={() => setMenuFor(menuOpen ? null : c.id)}
                >
                  <MoreHorizontal size={16} />
                </button>
                {menuOpen && (
                  <div className="menu" role="menu">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setMenuFor(null)
                        onDetails(c)
                      }}
                    >
                      View details
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setMenuFor(null)
                        toast.show('Reschedule link sent', {
                          detail: `${c.name} can pick a new time from your weekly hours.`,
                          kind: 'info',
                        })
                      }}
                    >
                      Reschedule
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      className="danger"
                      onClick={() => {
                        setMenuFor(null)
                        onCancelCall(c)
                      }}
                    >
                      Cancel call
                    </button>
                  </div>
                )}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function BookingsDashboard() {
  const { navigate } = useRouter()
  const { store, patch } = useApp()
  const toast = useToast()
  const [panelRequest, setPanelRequest] = useState<FanRequest | null>(null)
  const [declineRequest, setDeclineRequest] = useState<FanRequest | null>(null)
  const [menuFor, setMenuFor] = useState<string | null>(null)
  const [detailsCall, setDetailsCall] = useState<UpcomingCall | null>(null)
  const [inCall, setInCall] = useState(false)

  const { requests, upcoming, callPhase } = store

  useEffect(() => {
    if (!menuFor) return
    const onDown = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('.menu-wrap')) setMenuFor(null)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [menuFor])

  useEffect(() => {
    const anyModal = panelRequest || declineRequest || detailsCall || inCall
    if (!anyModal) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [panelRequest, declineRequest, detailsCall, inCall])

  const nextCall = upcoming[0] ?? null

  const acceptRequest = (r: FanRequest) => {
    const { top, day } = badgeFromWhen(r.when)
    const timePart = r.when.replace(/^[^·]+·\s*/, '')
    const added: UpcomingCall = {
      id: `acc-${r.id}-${Date.now().toString(36)}`,
      name: r.name,
      initials: r.initials,
      color: r.color,
      badgeTop: top,
      badgeDay: day,
      meta: `${timePart} · ${r.kind} · ${r.duration} min · ${inr(r.price)}`,
      detail: `${r.when} · ${r.kind} · ${r.duration} min`,
      price: r.price,
      kind: r.kind,
      duration: r.duration,
    }
    // keep the upcoming list roughly chronological by day-of-month
    const nextUpcoming = [...upcoming, added].sort((a, b) => Number(a.badgeDay) - Number(b.badgeDay))
    // if there was another pending request for the same slot, it is released
    const released = requests.filter(
      (x) => x.id !== r.id && x.when === r.when && r.otherNote,
    )
    patch({
      requests: requests.filter((x) => x.id !== r.id && !(x.when === r.when && r.otherNote)),
      upcoming: nextUpcoming,
    })
    setPanelRequest(null)
    toast.show(`Call booked with ${r.name}`, {
      detail: released.length
        ? `${r.when}. The other request for this slot was released with a refund.`
        : `${r.when} — added to your upcoming calls.`,
    })
  }

  const confirmDecline = (r: FanRequest) => {
    patch({ requests: requests.filter((x) => x.id !== r.id) })
    setDeclineRequest(null)
    setPanelRequest(null)
    toast.show('Request declined', {
      detail: `${r.name.split(' ')[0]} gets her ${inr(r.price)} back automatically — the slot opens up for others.`,
    })
  }

  const cancelCall = (c: UpcomingCall) => {
    patch({ upcoming: upcoming.filter((x) => x.id !== c.id) })
    setDetailsCall(null)
    setMenuFor(null)
    toast.show('Call cancelled', { detail: `${c.name} gets a full refund — the slot is open again.` })
  }

  const copyLink = async () => {
    const link = `creator.link/${store.username}`
    try {
      await navigator.clipboard.writeText(`https://${link}`)
    } catch {
      /* clipboard may be unavailable in some embedded browsers */
    }
    toast.show('Booking link copied', { detail: link })
  }

  const joinCall = () => {
    if (!nextCall) return
    setInCall(true)
    setMenuFor(null)
  }

  const stats = useMemo(
    () => [
      { label: 'Total live streams', icon: <Video size={15} />, value: '1,000' },
      { label: 'Total video calls', icon: <Video size={15} />, value: '1,000' },
      { label: 'Total audio calls', icon: <Mic size={15} />, value: '1,000' },
      { label: 'Total bookings', icon: <Calendar size={15} />, value: '1,000' },
    ],
    [],
  )

  const isLive = callPhase === 'live'
  const isWindow = callPhase === 'window'

  return (
    <>
      <header className="page-head">
        <div>
          <h1 className="page-title">Bookings</h1>
          <p className="page-sub">Manage 1:1 call requests from fans and brands, and your upcoming calls.</p>
        </div>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => attemptNavigate('/availability', navigate)}>
          <Calendar size={14} /> Manage availability &amp; Pricing
        </button>
      </header>

      <div className="stat-grid">
        {stats.map((s) => (
          <div className="stat-card" key={s.label}>
            <div className="stat-band">
              <div className="stat-top">
                <span className="stat-ico">{s.icon}</span>
                <span className="stat-label">{s.label}</span>
              </div>
              <div className="stat-value">{s.value}</div>
            </div>
            <div className="stat-foot">
              <Sparkline />
              <span>
                <b>+12</b> from last week
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="bookings-grid">
        {/* ------------------------------- left column ------------------------------ */}
        <div className="bookings-left">
          <div className="left-rule" />
          <div className="past-row">
            <button
              type="button"
              className="past-calls"
              onClick={() =>
                toast.show('Past calls', { detail: '3 completed calls · 90 min total · ₹4,300 earned.', kind: 'info' })
              }
            >
              Past calls <ChevronRight size={13} />
            </button>
          </div>
          <div className="section-head">
            <div className="section-title">
              Needs your response <span>{requests.length}</span>
            </div>
            <span className="section-note">Unanswered requests expire after 48h, or 2h before the call</span>
          </div>

          {requests.length === 0 ? (
            <div className="empty-card">
              <span className="empty-check">
                <Check size={16} />
              </span>
              <b>You're all caught up</b>
              <p>New call requests from fans and brands will land here. Share your booking link to get more.</p>
            </div>
          ) : (
            <div className="request-list">
              {requests.map((r) => (
                <article className="request-card" key={r.id}>
                  <div className="request-top">
                    <div className="request-person">
                      <span className="avatar" style={{ background: r.color }}>
                        {r.initials}
                      </span>
                      <div>
                        <div className="request-name">
                          <b>{r.name}</b>
                          <span className="request-kind">
                            {r.kind === 'Video' ? <Video size={12} /> : <Mic size={12} />} {r.kind} · {r.duration} min
                          </span>
                        </div>
                        <span className="request-handle">
                          {r.handle} · {r.tag}
                        </span>
                      </div>
                    </div>
                    <div className="request-price">
                      <b>{inr(r.price)}</b>
                      <span className="respond-badge">
                        <Clock size={11} /> {r.respondBy}
                      </span>
                    </div>
                  </div>

                  <div className="request-meta">
                    <span>
                      <Calendar size={13} /> {r.when}
                    </span>
                  </div>

                  {r.otherNote && (
                    <div className="request-other">
                      <Info size={13} /> {r.otherNote}
                    </div>
                  )}

                  <div className="request-foot">
                    <button type="button" className="link-btn strong" onClick={() => setPanelRequest(r)}>
                      View details <ChevronRight size={13} />
                    </button>
                    <div className="request-actions">
                      <button type="button" className="btn btn-outline btn-xs" onClick={() => setDeclineRequest(r)}>
                        Decline
                      </button>
                      <button type="button" className="btn btn-primary btn-xs" onClick={() => acceptRequest(r)}>
                        Accept
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="section-head" style={{ marginTop: 26 }}>
            <div className="section-title">
              Upcoming <span>{upcoming.length}</span>
            </div>
          </div>
          <UpcomingRows
            upcoming={upcoming}
            phase={callPhase}
            onJoin={joinCall}
            onDetails={setDetailsCall}
            menuFor={menuFor}
            setMenuFor={setMenuFor}
            onCancelCall={cancelCall}
          />
        </div>

        {/* ------------------------------- right column ----------------------------- */}
        <aside className="bookings-right">
          <div className={`next-call${isLive ? ' live' : ''}`}>
            {nextCall ? (
              <>
                <div className="next-call-top">
                  {isLive ? (
                    <span className="next-live">
                      <i /> Live now
                    </span>
                  ) : (
                    <span className="next-pill">Next call</span>
                  )}
                  <span className={isLive ? 'live-ago' : ''}>{phaseLabel(callPhase)}</span>
                </div>
                <div className="next-call-person">
                  <span className="avatar avatar-sm avatar-dark">{nextCall.initials}</span>
                  <div>
                    <b>{nextCall.name}</b>
                    <span>{nextCall.detail}</span>
                  </div>
                </div>
                {isLive ? (
                  <button type="button" className="btn btn-danger btn-block next-join" onClick={joinCall}>
                    Join now
                  </button>
                ) : isWindow ? (
                  <button type="button" className="btn btn-light btn-block next-join light" onClick={joinCall}>
                    Join call
                  </button>
                ) : (
                  <button type="button" className="next-btn-waiting" disabled>
                    Opens at 3:50 PM
                  </button>
                )}
                <p className="next-note">
                  {isLive
                    ? `${nextCall.name.split(' ')[0]} is waiting for you.`
                    : isWindow
                      ? `Check your camera and mic in the lobby before ${nextCall.name.split(' ')[0]} joins.`
                      : 'You can join 10 minutes before the call.'}
                </p>
              </>
            ) : (
              <>
                <div className="next-call-top">
                  <span>Next call</span>
                </div>
                <p className="next-note" style={{ marginTop: 10 }}>
                  Nothing scheduled. Accept a request or share your booking link to fill your calendar.
                </p>
              </>
            )}
          </div>

          <div className="ai-card">
            <span className="ai-ico">
              <Sparkle size={14} />
            </span>
            <p>
              Your AI agent spoke with <b>2 brands</b> — Zomato and Lenskart
            </p>
            <button
              type="button"
              className="link-btn strong ai-link"
              onClick={() =>
                toast.show('2 brand summaries from your AI agent', {
                  detail: 'Zomato — collab call, ₹40,000 budget, 2 week timeline. Lenskart — product launch call, ₹65,000 budget.',
                  kind: 'info',
                })
              }
            >
              View all
            </button>
          </div>

          <div className="blink-card">
            <h3>Your booking link</h3>
            <p>
              One link for everyone — bio, stories, emails, media kit. Fans and brands book from the same hours
              and tell you who they are when booking.
            </p>
            <div className="blink-row">
              <span className="blink-url">
                <Globe size={13} />
                creator.link/{store.username}
              </span>
              <button type="button" className="btn btn-outline btn-xs" onClick={copyLink}>
                <Copy size={12} /> Copy
              </button>
            </div>
            <button
              type="button"
              className="link-btn strong blink-preview"
              onClick={() =>
                toast.show('Preview booking page', {
                  detail: `creator.link/${store.username} is live — fans see your hours and pick a slot.`,
                  kind: 'info',
                })
              }
            >
              <ArrowUpRight size={13} /> Preview booking page
            </button>
          </div>
        </aside>
      </div>

      {panelRequest && (
        <RequestPanel
          request={panelRequest}
          onClose={() => setPanelRequest(null)}
          onAccept={acceptRequest}
          onDecline={(r) => setDeclineRequest(r)}
        />
      )}
      {declineRequest && (
        <DeclineModal request={declineRequest} onClose={() => setDeclineRequest(null)} onConfirm={confirmDecline} />
      )}
      {detailsCall && (
        <CallDetailsModal call={detailsCall} onClose={() => setDetailsCall(null)} onCancel={cancelCall} />
      )}
      {inCall && nextCall && (
        <CallRoom
          call={nextCall}
          onLeave={(secs) => {
            setInCall(false)
            toast.show('Call ended', {
              detail: `${nextCall.name} · ${Math.floor(secs / 60)}m ${secs % 60}s · ${inr(nextCall.price)} will be released to your wallet.`,
            })
          }}
        />
      )}
    </>
  )
}

export default function BookingsPage() {
  const { store } = useApp()
  return <DashboardLayout>{store.setupDone ? <BookingsDashboard /> : <BookingsIntro />}</DashboardLayout>
}
