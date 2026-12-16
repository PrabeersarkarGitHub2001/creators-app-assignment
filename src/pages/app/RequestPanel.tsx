import { useEffect } from 'react'
import { Calendar, Clock, CreditCard, Video, X } from '../../components/Icons'
import { inr, type FanRequest } from '../../lib/data'

type Props = {
  request: FanRequest
  onClose: () => void
  onAccept: (r: FanRequest) => void
  onDecline: (r: FanRequest) => void
}

export default function RequestPanel({ request: r, onClose, onAccept, onDecline }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const firstName = r.name.split(' ')[0]

  return (
    <div className="panel-layer">
      <button type="button" className="panel-scrim" aria-label="Close details" onClick={onClose} />
      <aside className="side-panel" role="dialog" aria-modal="true" aria-label={`${r.name} call request details`}>
        <div className="side-panel-head">
          <div className="sp-top">
            <span className="avatar avatar-lg avatar-neutral">{r.initials}</span>
            <div className="sp-name">
              <b>{r.name}</b>
              <span>
                {r.handle} · {r.since}
              </span>
            </div>
            <button type="button" className="icon-btn sp-close" onClick={onClose} aria-label="Close panel">
              <X size={16} />
            </button>
          </div>
          <div className="sp-badges">
            <span className="tag-chip">{r.tag}</span>
            <span className="respond-badge">
              <Clock size={11} /> {r.respondBy}
            </span>
          </div>
        </div>

        <div className="side-panel-body">
          <div className="sp-section">
            <span className="sp-ico">
              <Video size={15} />
            </span>
            <div>
              <span className="sp-label">Call</span>
              <b className="sp-value">
                {r.kind === 'Video' ? 'Video call' : 'Voice call'} · {r.duration} min
              </b>
            </div>
          </div>

          <div className="sp-section">
            <span className="sp-ico">
              <Calendar size={15} />
            </span>
            <div>
              <span className="sp-label">When</span>
              <b className="sp-value">{r.when} IST</b>
              <p className="sp-note">
                {r.otherNote ?? 'Fans pick a time from your weekly hours — you approve every request.'}
              </p>
            </div>
          </div>

          <div className="sp-section">
            <span className="sp-ico">
              <CreditCard size={15} />
            </span>
            <div>
              <span className="sp-label">Payment</span>
              <b className="sp-value">{inr(r.price)} paid</b>
              <p className="sp-note">
                Held by Creators.app — you get paid after the call. Refunded to {firstName} automatically if
                you decline.
              </p>
            </div>
          </div>

          <div className="sp-message">
            <span className="sp-label">Message from {firstName}</span>
            <p>{r.message}</p>
          </div>
        </div>

        <div className="side-panel-foot">
          <button type="button" className="btn btn-outline btn-sm btn-danger-outline" onClick={() => onDecline(r)}>
            Decline
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => onAccept(r)}>
            Accept
          </button>
        </div>
      </aside>
    </div>
  )
}
