import { useEffect, useMemo, useRef, useState, type FormEvent, type ClipboardEvent, type KeyboardEvent } from 'react'
import AuthShell from './AuthShell'
import { ArrowLeft } from '../../components/Icons'
import { useRouter } from '../../lib/router'
import { useApp } from '../../lib/store'

const CODE = '123456'

export default function OtpPage() {
  const { navigate } = useRouter()
  const { store, patch } = useApp()
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', ''])
  const [error, setError] = useState<string | null>(null)
  const [seconds, setSeconds] = useState(30)
  const [resentAt, setResentAt] = useState<number | null>(null)
  const refs = useRef<Array<HTMLInputElement | null>>([])

  useEffect(() => {
    if (seconds <= 0) return
    const t = window.setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 0)), 1000)
    return () => window.clearInterval(t)
  }, [seconds])

  const destination = useMemo(() => {
    if (store.isNewAccount && store.email) return store.email
    return store.email || 'your email'
  }, [store.email, store.isNewAccount])

  const code = digits.join('')

  const setDigit = (i: number, v: string) => {
    const c = v.replace(/\D/g, '').slice(-1)
    if (!c) return
    setDigits((d) => d.map((x, idx) => (idx === i ? c : x)))
    setError(null)
    if (i < 5) refs.current[i + 1]?.focus()
  }

  const onKeyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      e.preventDefault()
      if (digits[i]) {
        setDigits((d) => d.map((x, idx) => (idx === i ? '' : x)))
      } else if (i > 0) {
        refs.current[i - 1]?.focus()
        setDigits((d) => d.map((x, idx) => (idx === i - 1 ? '' : x)))
      }
      setError(null)
    }
    if (e.key === 'ArrowLeft' && i > 0) refs.current[i - 1]?.focus()
    if (e.key === 'ArrowRight' && i < 5) refs.current[i + 1]?.focus()
  }

  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (!text) return
    e.preventDefault()
    const next = ['', '', '', '', '', '']
    text.split('').forEach((c, i) => (next[i] = c))
    setDigits(next)
    setError(null)
    refs.current[Math.min(text.length, 5)]?.focus()
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (code.length < 6) return
    if (code !== CODE) {
      setError('Incorrect code. Check it and try again.')
      return
    }
    setError(null)
    if (store.isNewAccount) {
      navigate('/profile')
    } else {
      patch({ signedIn: true, setupDone: true })
      navigate('/bookings')
    }
  }

  const resend = () => {
    if (seconds > 0) return
    setSeconds(30)
    setResentAt(Date.now())
    setDigits(['', '', '', '', '', ''])
    setError(null)
    refs.current[0]?.focus()
  }

  return (
    <AuthShell>
      <div className="auth-card has-back">
        <button className="auth-back" type="button" onClick={() => navigate(store.isNewAccount ? '/email/new' : '/email/existing')} aria-label="Back">
          <ArrowLeft size={16} />
        </button>

        <h1 className="auth-title left sm">Enter verification code</h1>
        <p className="auth-sub left">
          We sent a 6-digit code to {destination}.
        </p>
        {resentAt && <p className="helper" style={{ marginTop: -10, marginBottom: 12, color: '#1e9e56' }}>A new code is on its way.</p>}

        <form onSubmit={submit} noValidate>
          <div className={`otp-row${error ? ' error' : ''}`}>
            {digits.map((d, i) => (
              <input
                key={i}
                ref={(el) => {
                  refs.current[i] = el
                }}
                className={`otp-box${error ? ' error' : ''}`}
                inputMode="numeric"
                autoComplete={i === 0 ? 'one-time-code' : 'off'}
                maxLength={1}
                value={d}
                aria-label={`Digit ${i + 1}`}
                onChange={(e) => setDigit(i, e.target.value)}
                onKeyDown={(e) => onKeyDown(i, e)}
                onPaste={onPaste}
                aria-invalid={!!error}
              />
            ))}
          </div>
          {error && (
            <p className="error-text" role="alert">
              {error}
            </p>
          )}

          <p className="otp-resend">
            Didn't get a code?{' '}
            {seconds > 0 ? (
              <span>Resend in 00:{String(seconds).padStart(2, '0')}</span>
            ) : (
              <button type="button" className="link-inline" onClick={resend}>
                Resend code
              </button>
            )}
          </p>

          <button type="submit" className="btn btn-primary btn-block" disabled={code.length < 6}>
            Verify
          </button>
          <p className="helper center" style={{ marginTop: 10, opacity: 0.7 }}>
            Demo hint: the code is 123456
          </p>
        </form>
      </div>
    </AuthShell>
  )
}
