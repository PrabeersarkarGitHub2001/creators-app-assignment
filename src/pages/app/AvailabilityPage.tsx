import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import DashboardLayout from './DashboardLayout'
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  Globe,
  Info,
  Plus,
  X,
} from '../../components/Icons'
import {
  bookedCallsInOct,
  fmtRange,
  fmtTime,
  nextId,
  type AvailabilityState,
  type DayAvail,
  type Unavailable,
} from '../../lib/data'
import { useApp } from '../../lib/store'
import { useRouter } from '../../lib/router'
import { useToast } from '../../lib/toast'
import { attemptNavigate, leaveGuard } from '../../lib/guard'

const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v)) as T

/* ------------------------------ time helpers ------------------------------ */

const pad = (n: number) => String(n).padStart(2, '0')
const isoOf = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`
const parseIso = (s: string) => {
  const [y, m, d] = s.split('-').map(Number)
  return { y, m: m - 1, d }
}
const cmpIso = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0)
const daysBetween = (a: string, b: string) => {
  const A = parseIso(a)
  const B = parseIso(b)
  return Math.round((new Date(B.y, B.m, B.d).getTime() - new Date(A.y, A.m, A.d).getTime()) / 86400000)
}
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const fmtDayLong = (s: string) => {
  const { y, m, d } = parseIso(s)
  return `${WEEKDAYS[new Date(y, m, d).getDay()]}, ${MONTHS_SHORT[m]} ${d}`
}
const fmtDayShort = (s: string) => {
  const { m, d } = parseIso(s)
  return `${MONTHS_SHORT[m]} ${d}`
}

const TIME_OPTIONS: number[] = []
for (let t = 360; t <= 1440; t += 30) TIME_OPTIONS.push(t)

/* ---------------------------- time range editor ---------------------------- */

type EditorState = { dayIdx: number; rangeId: string | null; start: number; end: number }

function TimeEditor({
  editor,
  day,
  onClose,
  onApply,
  onRemove,
}: {
  editor: EditorState
  day: DayAvail
  onClose: () => void
  onApply: (start: number, end: number) => void
  onRemove: () => void
}) {
  const [start, setStart] = useState(editor.start)
  const [end, setEnd] = useState(editor.end)
  const [err, setErr] = useState<string | null>(null)

  const apply = () => {
    if (end <= start) {
      setErr('The end time must be after the start time.')
      return
    }
    const clash = day.ranges.some(
      (r) => r.id !== editor.rangeId && start < r.end && end > r.start,
    )
    if (clash) {
      setErr('That overlaps another time range on this day.')
      return
    }
    onApply(start, end)
  }

  return (
    <div className="pop editor-pop" role="dialog" aria-label={editor.rangeId ? 'Edit hours' : 'Add hours'}>
      <div className="pop-head">
        <b>{editor.rangeId ? 'Edit hours' : 'Add hours'}</b>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
          <X size={13} />
        </button>
      </div>
      <p className="pop-sub">{day.day} · your timezone (IST)</p>
      <div className="editor-row">
        <label>
          <span className="form-label">From</span>
          <select
            className="select"
            value={start}
            onChange={(e) => {
              setStart(Number(e.target.value))
              setErr(null)
            }}
            aria-label="Start time"
          >
            {TIME_OPTIONS.slice(0, -1).map((t) => (
              <option key={t} value={t}>
                {fmtTime(t)}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="form-label">To</span>
          <select
            className="select"
            value={end}
            onChange={(e) => {
              setEnd(Number(e.target.value))
              setErr(null)
            }}
            aria-label="End time"
          >
            {TIME_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {fmtTime(t)}
              </option>
            ))}
          </select>
        </label>
      </div>
      {err && (
        <p className="error-text" role="alert" style={{ marginTop: 8 }}>
          {err}
        </p>
      )}
      <div className="pop-actions">
        {editor.rangeId ? (
          <button type="button" className="link-btn danger" onClick={onRemove}>
            Remove
          </button>
        ) : (
          <span />
        )}
        <div className="pop-actions-right">
          <button type="button" className="btn btn-ghost btn-xs" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="btn btn-primary btn-xs" onClick={apply}>
            Apply
          </button>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------ copy hours pop ----------------------------- */

function CopyHoursPopover({
  sourceIdx,
  days,
  onClose,
  onApply,
}: {
  sourceIdx: number
  days: DayAvail[]
  onClose: () => void
  onApply: (targets: number[]) => void
}) {
  const source = days[sourceIdx]
  const [picked, setPicked] = useState<Set<number>>(
    () =>
      new Set(
        days
          .map((d, i) => ({ d, i }))
          .filter(({ d, i }) => i !== sourceIdx && i >= 1 && i <= 4 && d.enabled)
          .map(({ i }) => i),
      ),
  )

  const toggle = (i: number) => {
    setPicked((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  }

  return (
    <div className="pop copy-pop" role="dialog" aria-label={`Copy ${source.day}'s hours`} onClick={(e) => e.stopPropagation()}>
      <div className="copy-title">Copy {source.day}'s hours to</div>
      <div className="copy-preview">
        {source.ranges.length ? source.ranges.map((r) => fmtRange(r)).join(', ') : 'Unavailable'}
      </div>
      <div className="copy-list">
        {days.map((d, i) => {
          const isSource = i === sourceIdx
          const disabled = isSource || i === 6
          return (
            <label key={d.day} className={`check-row compact${disabled ? ' disabled' : ''}`}>
              <input
                type="checkbox"
                checked={isSource || picked.has(i)}
                disabled={disabled}
                onChange={() => toggle(i)}
                className="checkbox-input"
              />
              <span className="checkbox-box" aria-hidden="true" />
              <span>
                {d.day}
                {isSource ? ' (this day)' : ''}
              </span>
            </label>
          )
        })}
      </div>
      <p className="pop-sub" style={{ marginTop: 8 }}>
        Replaces the hours on the days you pick.
      </p>
      <div className="pop-actions">
        <button type="button" className="link-btn" onClick={onClose}>
          Cancel
        </button>
        <button
          type="button"
          className="btn btn-primary btn-xs"
          disabled={picked.size === 0}
          onClick={() => onApply([...picked].sort())}
        >
          Copy to {picked.size} day{picked.size === 1 ? '' : 's'}
        </button>
      </div>
    </div>
  )
}

/* ------------------------ unavailable days modal -------------------------- */

function UnavailableModal({
  existing,
  onClose,
  onAdd,
}: {
  existing: Unavailable[]
  onClose: () => void
  onAdd: (u: { from: string; to: string; label: string }) => void
}) {
  const [cursor, setCursor] = useState({ y: 2025, m: 9 })
  const [start, setStart] = useState<string | null>(null)
  const [end, setEnd] = useState<string | null>(null)
  const [hover, setHover] = useState<string | null>(null)
  const [note, setNote] = useState('')

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  /** dates already marked unavailable (cannot be picked again) */
  const taken = useMemo(() => {
    const set = new Set<string>()
    for (const u of existing) {
      const span = Math.min(daysBetween(u.from, u.to), 90)
      for (let i = 0; i <= span; i++) {
        const p = parseIso(u.from)
        const dt = new Date(p.y, p.m, p.d + i)
        set.add(isoOf(dt.getFullYear(), dt.getMonth(), dt.getDate()))
      }
    }
    return set
  }, [existing])

  const { y, m } = cursor
  const firstDow = (new Date(y, m, 1).getDay() + 6) % 7 // Monday first
  const total = new Date(y, m + 1, 0).getDate()
  const cells: Array<{ iso: string; d: number; dow: number } | null> = []
  for (let i = 0; i < firstDow; i++) cells.push(null)
  for (let d = 1; d <= total; d++) {
    cells.push({ iso: isoOf(y, m, d), d, dow: new Date(y, m, d).getDay() })
  }

  // effective range (with hover preview while picking the second date)
  let lo: string | null = null
  let hi: string | null = null
  if (start) {
    if (end) {
      lo = cmpIso(start, end) <= 0 ? start : end
      hi = cmpIso(start, end) <= 0 ? end : start
    } else {
      lo = start
      hi = hover ? (cmpIso(start, hover) <= 0 ? hover : start) : null
      if (hover && cmpIso(start, hover) > 0) lo = hover
    }
  }

  const clickDay = (iso: string) => {
    if (taken.has(iso)) return
    if (start && end) {
      setStart(iso)
      setEnd(null)
      return
    }
    if (!start) {
      setStart(iso)
      setHover(null)
      return
    }
    if (cmpIso(iso, start) < 0) {
      setEnd(start)
      setStart(iso)
    } else {
      setEnd(iso)
    }
  }

  const finalLo = start && end ? (cmpIso(start, end) <= 0 ? start : end) : start
  const finalHi = start && end ? (cmpIso(start, end) <= 0 ? end : start) : start
  const dayCount = finalLo && finalHi ? daysBetween(finalLo, finalHi) + 1 : 0

  const conflicts = useMemo(() => {
    if (!finalLo || !finalHi) return []
    const list: Array<{ name: string; when: string; kind: string }> = []
    for (const key of Object.keys(bookedCallsInOct)) {
      const iso = isoOf(2025, 9, Number(key))
      if (cmpIso(iso, finalLo) >= 0 && cmpIso(iso, finalHi) <= 0) list.push(...bookedCallsInOct[Number(key)])
    }
    return list
  }, [finalLo, finalHi])

  const monthPrefix = `${y}-${pad(m + 1)}`
  const takenNote = existing.find((u) => u.from.startsWith(monthPrefix) || u.to.startsWith(monthPrefix))

  const canPrev = !(y === 2025 && m <= 9)
  const canNext = !(y === 2025 && m >= 11)

  const submit = () => {
    if (!finalLo || !finalHi) return
    onAdd({ from: finalLo, to: finalHi, label: note.trim() || 'Unavailable' })
  }

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Add unavailable days">
      <div className="modal unavail-modal">
        <button type="button" className="modal-x" onClick={onClose} aria-label="Close">
          <X size={16} />
        </button>
        <h2 className="modal-title left">Add unavailable days</h2>
        <p className="modal-sub left">Pick the days you're not available. No one can book you on these days.</p>

        <div className="cal">
          <div className="cal-head">
            <button
              type="button"
              className="cal-nav"
              disabled={!canPrev}
              onClick={() => setCursor((c) => (c.m === 0 ? { y: c.y - 1, m: 11 } : { y: c.y, m: c.m - 1 }))}
              aria-label="Previous month"
            >
              <ChevronLeft size={15} />
            </button>
            <b>
              {MONTHS[m]} {y}
            </b>
            <button
              type="button"
              className="cal-nav"
              disabled={!canNext}
              onClick={() => setCursor((c) => (c.m === 11 ? { y: c.y + 1, m: 0 } : { y: c.y, m: c.m + 1 }))}
              aria-label="Next month"
            >
              <ChevronRight size={15} />
            </button>
          </div>
          <div className="cal-grid cal-dow" aria-hidden="true">
            {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
          <div className="cal-grid" role="grid" aria-label={`${MONTHS[m]} ${y}`}>
            {cells.map((c, i) => {
              if (!c) return <span key={`e${i}`} />
              const isTaken = taken.has(c.iso)
              const inRange = !!(lo && hi && cmpIso(c.iso, lo) >= 0 && cmpIso(c.iso, hi) <= 0)
              const isEdge = c.iso === lo || c.iso === hi
              const weekend = c.dow === 0 || c.dow === 6
              const cls = [
                'cal-day',
                weekend ? 'weekend' : '',
                isTaken ? 'taken' : '',
                inRange ? 'in-range' : '',
                inRange && isEdge ? 'edge' : '',
                lo && hi && c.iso === lo ? 'range-start' : '',
                lo && hi && c.iso === hi ? 'range-end' : '',
              ]
                .filter(Boolean)
                .join(' ')
              return (
                <button
                  key={c.iso}
                  type="button"
                  className={cls}
                  disabled={isTaken}
                  aria-label={fmtDayLong(c.iso)}
                  aria-pressed={!!(start && c.iso === start) || !!(end && c.iso === end)}
                  onClick={() => clickDay(c.iso)}
                  onMouseEnter={() => {
                    if (start && !end) setHover(c.iso)
                  }}
                  onMouseLeave={() => {
                    if (start && !end) setHover(null)
                  }}
                >
                  {c.d}
                </button>
              )
            })}
          </div>
          {takenNote && (
            <p className="cal-note">
              {fmtDayShort(takenNote.from)}
              {takenNote.from !== takenNote.to ? `–${parseIso(takenNote.to).d}` : ''} is already unavailable (
              {takenNote.label}).
            </p>
          )}
        </div>

        {finalLo && (
          <div className="range-summary">
            <Calendar size={14} />
            <span>
              {fmtDayLong(finalLo)}
              {finalHi && finalHi !== finalLo ? ` – ${fmtDayLong(finalHi)}` : ''} · {dayCount} day
              {dayCount === 1 ? '' : 's'} unavailable
            </span>
          </div>
        )}

        <label className="form-label" htmlFor="unavail-note">
          Note for yourself (optional)
        </label>
        <input
          id="unavail-note"
          className="input input-sm"
          placeholder="Goal shoot"
          value={note}
          maxLength={40}
          onChange={(e) => setNote(e.target.value)}
        />

        {conflicts.length > 0 && (
          <div className="warn-box">
            <div className="warn-title">
              <Info size={14} /> {conflicts.length} booked call{conflicts.length === 1 ? '' : 's'} fall
              {conflicts.length === 1 ? 's' : ''} on these days
            </div>
            <ul className="warn-list">
              {conflicts.map((c) => (
                <li key={c.name}>
                  <b>{c.name}</b> · {c.when} · {c.kind}
                </li>
              ))}
            </ul>
            <p>
              These calls stay booked. If you can't make one, cancel it from Upcoming — they'll get your booking
              link to pick another time.
            </p>
          </div>
        )}

        <div className="modal-actions">
          <button type="button" className="btn btn-outline btn-sm" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="btn btn-primary btn-sm" disabled={!finalLo} onClick={submit}>
            Add unavailable days
          </button>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------ availability ------------------------------ */

export default function AvailabilityPage() {
  const { navigate } = useRouter()
  const { store, patch } = useApp()
  const toast = useToast()

  const [draft, setDraft] = useState<AvailabilityState>(() => clone(store.availability))
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle')
  const [editor, setEditor] = useState<EditorState | null>(null)
  const [copyFor, setCopyFor] = useState<number | null>(null)
  const [unavailOpen, setUnavailOpen] = useState(false)
  const [leaveTo, setLeaveTo] = useState<string | null>(null)
  const saveTimer = useRef<number | null>(null)

  const dirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(store.availability), [draft, store.availability])

  /* leave guard wiring */
  useEffect(() => {
    leaveGuard.requestLeave = (to: string) => setLeaveTo(to)
    return () => {
      leaveGuard.active = false
      leaveGuard.requestLeave = null
    }
  }, [])

  useEffect(() => {
    leaveGuard.active = dirty
  }, [dirty])

  useEffect(
    () => () => {
      if (saveTimer.current) window.clearTimeout(saveTimer.current)
    },
    [],
  )

  /* close any open popover on outside click / Escape */
  useEffect(() => {
    if (editor === null && copyFor === null) return
    const onDown = (e: MouseEvent) => {
      const el = e.target as HTMLElement
      if (el.closest('.pop') || el.closest('[data-pop-trigger]')) return
      setEditor(null)
      setCopyFor(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setEditor(null)
        setCopyFor(null)
      }
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [editor, copyFor])

  const updateDay = (idx: number, fn: (d: DayAvail) => DayAvail) => {
    setDraft((prev) => ({ ...prev, days: prev.days.map((d, i) => (i === idx ? fn(clone(d)) : d)) }))
  }

  const toggleDay = (idx: number) => {
    updateDay(idx, (d) => {
      if (d.enabled) return { ...d, enabled: false }
      return {
        ...d,
        enabled: true,
        ranges: d.ranges.length ? d.ranges : [{ id: nextId('rg'), start: 540, end: 1020 }],
      }
    })
  }

  const openAdd = (idx: number) => {
    const day = draft.days[idx]
    const lastEnd = day.ranges.reduce((mx, r) => Math.max(mx, r.end), 0)
    const start = Math.min(Math.max(lastEnd || 540, 360), 1320)
    setCopyFor(null)
    setEditor({ dayIdx: idx, rangeId: null, start, end: Math.min(start + 60, 1440) })
  }

  const openEdit = (idx: number, rangeId: string, start: number, end: number) => {
    setCopyFor(null)
    setEditor({ dayIdx: idx, rangeId, start, end })
  }

  const applyEditor = (start: number, end: number) => {
    if (!editor) return
    const idx = editor.dayIdx
    const rangeId = editor.rangeId
    updateDay(idx, (d) => {
      if (rangeId) {
        return { ...d, ranges: d.ranges.map((r) => (r.id === rangeId ? { ...r, start, end } : r)) }
      }
      return { ...d, ranges: [...d.ranges, { id: nextId('rg'), start, end }].sort((a, b) => a.start - b.start) }
    })
    setEditor(null)
  }

  const removeRange = () => {
    if (!editor?.rangeId) return
    const idx = editor.dayIdx
    const rangeId = editor.rangeId
    updateDay(idx, (d) => ({ ...d, ranges: d.ranges.filter((r) => r.id !== rangeId) }))
    setEditor(null)
  }

  const applyCopy = (targets: number[]) => {
    if (copyFor === null) return
    const src = draft.days[copyFor]
    setDraft((prev) => ({
      ...prev,
      days: prev.days.map((d, i) => {
        if (!targets.includes(i)) return d
        return {
          ...d,
          enabled: true,
          ranges: src.ranges.map((r) => ({ ...r, id: nextId('rg') })),
        }
      }),
    }))
    setCopyFor(null)
  }

  const addUnavailable = (u: { from: string; to: string; label: string }) => {
    setDraft((prev) => ({
      ...prev,
      unavailable: [...prev.unavailable, { id: nextId('un'), ...u }].sort((a, b) => cmpIso(a.from, b.from)),
    }))
    setUnavailOpen(false)
  }

  const removeUnavailable = (id: string) => {
    setDraft((prev) => ({ ...prev, unavailable: prev.unavailable.filter((u) => u.id !== id) }))
  }

  const save = useCallback(
    (thenTo?: string) => {
      if (saveState === 'saving') return
      setSaveState('saving')
      const snapshot = clone(draft)
      if (thenTo) leaveGuard.active = false
      saveTimer.current = window.setTimeout(() => {
        patch({ availability: snapshot, setupDone: true })
        setSaveState('saved')
        leaveGuard.active = false
        toast.show('Availability saved', { detail: 'Changes saved — your booking page is up to date.' })
        if (thenTo) {
          navigate(thenTo)
        } else {
          window.setTimeout(() => setSaveState('idle'), 1400)
        }
      }, 900)
    },
    [draft, navigate, patch, saveState, toast],
  )

  const saving = saveState === 'saving'
  const canSave = dirty && !saving

  const day = editor ? draft.days[editor.dayIdx] : null

  return (
    <DashboardLayout>
      <button type="button" className="back-link" onClick={() => attemptNavigate('/bookings', navigate)}>
        <ArrowLeft size={13} /> Bookings
      </button>

      <header className="page-head avail-head">
        <div>
          <h1 className="page-title">Availability</h1>
          <p className="page-sub">Set when people can book you, and what your calls cost.</p>
        </div>
        <div className="avail-head-actions">
          <span className="tz-pill" title="Your booking timezone">
            <Globe size={13} /> Asia/Kolkata (IST)
          </span>
          <button
            type="button"
            className={`btn btn-sm save-btn${dirty ? ' is-dirty' : ''}`}
            disabled={!canSave}
            onClick={() => save()}
            aria-live="polite"
          >
            {saving ? (
              <>
                <span className="spinner" aria-hidden="true" /> Saving…
              </>
            ) : saveState === 'saved' && !dirty ? (
              <>
                <Check size={14} /> Saved
              </>
            ) : (
              'Save availability'
            )}
          </button>
        </div>
      </header>

      <div className="avail-grid">
        {/* --------------------------- weekly hours card -------------------------- */}
        <div className="avail-left">
          <section className="card weekly-card">
            <h2 className="card-title">Weekly hours</h2>
            <p className="card-sub">
              Set when you're free. Fans and brands book from these hours — you approve every request. Brand
              calls follow your AI agent's hours while it's on.
            </p>

            <div className="week-list">
              {draft.days.map((d, idx) => (
                <div className={`week-row${d.enabled ? '' : ' off'}`} key={d.day}>
                  <label className="day-check">
                    <input type="checkbox" checked={d.enabled} onChange={() => toggleDay(idx)} />
                    <span className="checkbox-box" aria-hidden="true" />
                    <span className="day-name">{d.day}</span>
                  </label>

                  {d.enabled ? (
                    <>
                      <div className="ranges">
                        {d.ranges.map((r) => (
                          <span className="range-chip" key={r.id}>
                            <button
                              type="button"
                              className="range-chip-label"
                              data-pop-trigger
                              onClick={() => openEdit(idx, r.id, r.start, r.end)}
                              title="Edit hours"
                            >
                              {fmtRange(r)}
                            </button>
                            <button
                              type="button"
                              className="range-chip-x"
                              aria-label={`Remove ${fmtRange(r)} on ${d.day}`}
                              onClick={() =>
                                updateDay(idx, (dd) => ({ ...dd, ranges: dd.ranges.filter((x) => x.id !== r.id) }))
                              }
                            >
                              <X size={11} />
                            </button>
                          </span>
                        ))}
                        <button
                          type="button"
                          className="add-range"
                          data-pop-trigger
                          onClick={() => openAdd(idx)}
                          aria-label={`Add hours on ${d.day}`}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <button
                        type="button"
                        className="copy-btn"
                        data-pop-trigger
                        onClick={() => {
                          setEditor(null)
                          setCopyFor(copyFor === idx ? null : idx)
                        }}
                        aria-haspopup="dialog"
                        aria-expanded={copyFor === idx}
                      >
                        Copy
                      </button>
                    </>
                  ) : (
                    <div className="ranges">
                      <span className="unavail-chip">Unavailable</span>
                    </div>
                  )}

                  {copyFor === idx && (
                    <CopyHoursPopover
                      sourceIdx={idx}
                      days={draft.days}
                      onClose={() => setCopyFor(null)}
                      onApply={applyCopy}
                    />
                  )}

                  {editor && editor.dayIdx === idx && day && (
                    <TimeEditor
                      key={`${editor.rangeId ?? 'new'}-${editor.start}-${editor.end}`}
                      editor={editor}
                      day={day}
                      onClose={() => setEditor(null)}
                      onApply={applyEditor}
                      onRemove={removeRange}
                    />
                  )}
                </div>
              ))}
            </div>
          </section>

          <div className="note-strip">
            <Info size={14} />
            <p>
              Changes to your hours only apply to new bookings — calls already booked won't change. Every
              request needs your approval, and unanswered requests expire after 48h or 2h before the call.
            </p>
          </div>
        </div>

        {/* ------------------------------ right column ---------------------------- */}
        <div className="avail-right">
          <section className="card">
            <h2 className="card-title">Unavailable days</h2>
            <p className="card-sub">
              No one can book you on these days. If your AI agent is on, it still takes brand calls.
            </p>
            <div className="unavail-list">
              {draft.unavailable.length === 0 && (
                <p className="helper">No days blocked yet. Add holidays, travel or days off here.</p>
              )}
              {draft.unavailable.map((u) => {
                const a = parseIso(u.from)
                const b = parseIso(u.to)
                const sameMonth = a.m === b.m && a.y === b.y
                const top = sameMonth ? MONTHS_SHORT[a.m].toUpperCase() : `${MONTHS_SHORT[a.m].toUpperCase()}–${MONTHS_SHORT[b.m].toUpperCase()}`
                const bottom = a.d === b.d && sameMonth ? String(a.d) : sameMonth ? `${a.d}–${b.d}` : `${a.d}–${b.d}`
                return (
                  <div className="unavail-item" key={u.id}>
                    <span className="date-badge">
                      <i>{top}</i>
                      <b>{bottom}</b>
                    </span>
                    <div className="unavail-meta">
                      <b>{u.label}</b>
                      <span>Unavailable all day</span>
                    </div>
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label={`Remove ${u.label} (${fmtDayShort(u.from)}–${fmtDayShort(u.to)})`}
                      onClick={() => removeUnavailable(u.id)}
                    >
                      <X size={14} />
                    </button>
                  </div>
                )
              })}
            </div>
            <button type="button" className="btn btn-outline btn-sm btn-block" onClick={() => setUnavailOpen(true)}>
              Add unavailable days
            </button>
          </section>

          <section className="card">
            <h2 className="card-title">Booking rules</h2>
            <p className="card-sub">Recommended settings — most creators keep these.</p>
            <div className="rule-row">
              <label htmlFor="rule-break">Break between calls</label>
              <select
                id="rule-break"
                className="select select-sm"
                value={draft.rules.breakMin}
                onChange={(e) => setDraft((p) => ({ ...p, rules: { ...p.rules, breakMin: Number(e.target.value) } }))}
              >
                <option value={0}>No break</option>
                <option value={10}>10 min</option>
                <option value={15}>15 min</option>
                <option value={30}>30 min</option>
              </select>
            </div>
            <div className="rule-row">
              <label htmlFor="rule-notice">Notice before a booking</label>
              <select
                id="rule-notice"
                className="select select-sm"
                value={draft.rules.noticeHours}
                onChange={(e) => setDraft((p) => ({ ...p, rules: { ...p.rules, noticeHours: Number(e.target.value) } }))}
              >
                <option value={6}>6 hours</option>
                <option value={12}>12 hours</option>
                <option value={24}>24 hours</option>
                <option value={48}>48 hours</option>
              </select>
            </div>
            <div className="rule-row">
              <label htmlFor="rule-days">Book up to</label>
              <select
                id="rule-days"
                className="select select-sm"
                value={draft.rules.bookDays}
                onChange={(e) => setDraft((p) => ({ ...p, rules: { ...p.rules, bookDays: Number(e.target.value) } }))}
              >
                <option value={14}>14 days ahead</option>
                <option value={30}>30 days ahead</option>
                <option value={60}>60 days ahead</option>
              </select>
            </div>
            <button
              type="button"
              className="link-btn strong rules-reset"
              onClick={() => setDraft((p) => ({ ...p, rules: { breakMin: 15, noticeHours: 24, bookDays: 30 } }))}
            >
              Reset to recommended
            </button>
          </section>

          <section className="card">
            <h2 className="card-title">Barter collaborations</h2>
            <p className="card-sub">
              Whether brands can offer you a product-exchange deal instead of a paid one — based on your
              Instagram follower count.
            </p>
            <div className="barter-row">
              <button
                type="button"
                role="switch"
                aria-checked={draft.barter}
                aria-label="Accept barter collaborations"
                className={`switch${draft.barter ? ' on' : ''}`}
                onClick={() => setDraft((p) => ({ ...p, barter: !p.barter }))}
              >
                <span className="switch-knob" />
              </button>
              <div className={draft.barter ? '' : 'muted'}>
                <b>{draft.barter ? 'Available to you' : 'Turned off'}</b> —{' '}
                {draft.barter ? 'under 10,000 Instagram followers' : 'no barter calls will be offered'}
              </div>
            </div>
            <p className="card-sub tight">
              All three types of barter calls will show in your AI agent to review. You'll handle those yourself.
            </p>
          </section>
        </div>
      </div>

      {/* --------------------------- floating booking bar ------------------------- */}
      <div className="booking-bar">
        <Globe size={15} />
        <div className="booking-bar-text">
          <span>Your booking page</span>
          <b>creator.link/{store.username}</b>
        </div>
        <button
          type="button"
          className="link-btn strong"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(`https://creator.link/${store.username}`)
            } catch {
              /* ignore */
            }
            toast.show('Booking link copied', { detail: `creator.link/${store.username}` })
          }}
        >
          Copy
        </button>
        <button
          type="button"
          className="btn btn-primary btn-xs open-link"
          onClick={() =>
            toast.show('Booking page preview', {
              detail: `creator.link/${store.username} — fans see your weekly hours and pick a slot.`,
              kind: 'info',
            })
          }
        >
          Open <ExternalLink size={12} />
        </button>
      </div>

      {unavailOpen && (
        <UnavailableModal existing={draft.unavailable} onClose={() => setUnavailOpen(false)} onAdd={addUnavailable} />
      )}

      {leaveTo && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label="Save changes to availability">
          <div className="modal leave-modal">
            <h2 className="modal-title left">Save changes to availability?</h2>
            <p className="modal-sub left">
              You changed your weekly hours. If you leave now, those changes won't be saved.
            </p>
            <div className="leave-actions">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setDraft(clone(store.availability))
                  leaveGuard.active = false
                  const to = leaveTo
                  setLeaveTo(null)
                  navigate(to)
                }}
              >
                Discard
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  const to = leaveTo
                  setLeaveTo(null)
                  save(to)
                }}
              >
                Save and leave
              </button>
            </div>
            <button type="button" className="link-btn keep-editing" onClick={() => setLeaveTo(null)}>
              Keep editing
            </button>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
