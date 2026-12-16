import { useEffect, useRef, useState } from 'react'
import { Calendar, X } from '../../components/Icons'
import { inr, type FanRequest } from '../../lib/data'

const REASONS = ["I'm not available then", 'Not something I offer', 'Fully booked this week'] as const

function defaultMessage(reason: string, firstName: string) {
  if (reason === "I'm not available then") {
    return `Hi, so sorry ${firstName}, I'm travelling that day — would love to chat another time!`
  }
  if (reason === 'Not something I offer') {
    return `Hi ${firstName}, thanks so much for reaching out — this isn't something I offer right now, but I'd love to point you to something that helps!`
  }
  return `Hi ${firstName}, my week is fully booked — let's find another time that works for you!`
}

type Props = {
  request: FanRequest
  onClose: () => void
  onConfirm: (r: FanRequest, info: { reason: string; message: string; sendLink: boolean }) => void
}

export default function DeclineModal({ request: r, onClose, onConfirm }: Props) {
  const firstName = r.name.split(' ')[0]
  const [reason, setReason] = useState<string>(REASONS[0])
  const [message, setMessage] = useState(() => defaultMessage(REASONS[0], firstName))
  const [edited, setEdited] = useState(false)
  const [sendLink, setSendLink] = useState(true)
  const areaRef = useRef<HTMLTextAreaElement | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const pickReason = (next: string) => {
    setReason(next)
    if (!edited) setMessage(defaultMessage(next, firstName))
  }

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={`Decline ${r.name}'s request`}>
      <div className="modal decline-modal">
        <button type="button" className="modal-x" onClick={onClose} aria-label="Close">
          <X size={16} />
        </button>
        <h2 className="modal-title">Decline {firstName}'s request?</h2>
        <p className="modal-sub">
          {r.when} · {r.kind} · {r.duration} min · {inr(r.price)}
        </p>

        <div className="form-label">Reason</div>
        <div className="reason-row">
          {REASONS.map((rs) => (
            <button
              key={rs}
              type="button"
              className={`reason-chip${reason === rs ? ' selected' : ''}`}
              onClick={() => pickReason(rs)}
              aria-pressed={reason === rs}
            >
              {rs}
            </button>
          ))}
        </div>

        <label className="form-label" htmlFor="decline-message">
          Message for {firstName} (optional)
        </label>
        <p className="field-hint">{firstName} will see this. A short note on why helps.</p>
        <div className="textarea-wrap">
          <textarea
            id="decline-message"
            ref={areaRef}
            className="textarea"
            maxLength={300}
            rows={3}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value)
              setEdited(true)
            }}
          />
          <span className="char-count">{message.length}/300</span>
        </div>

        <label className="check-row">
          <input
            type="checkbox"
            checked={sendLink}
            onChange={(e) => setSendLink(e.target.checked)}
            className="checkbox-input"
          />
          <span className="checkbox-box" aria-hidden="true" />
          <span>
            Send my booking link so {firstName} can pick another time
          </span>
        </label>

        <div className="info-strip">
          <Calendar size={14} />
          <span>
            {firstName} gets her {inr(r.price)} back automatically. The slot opens up for others.
          </span>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => onConfirm(r, { reason, message: message.trim(), sendLink })}
          >
            Decline request
          </button>
        </div>
      </div>
    </div>
  )
}
