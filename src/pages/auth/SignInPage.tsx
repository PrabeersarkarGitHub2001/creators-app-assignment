import { useState, type FormEvent } from 'react'
import AuthShell from './AuthShell'
import { AppleIcon, ChevronDown, GoogleIcon, Smartphone, Mail } from '../../components/Icons'
import { useRouter } from '../../lib/router'
import { useApp } from '../../lib/store'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function SignInPage() {
  const { navigate } = useRouter()
  const { patch } = useApp()
  const [mode, setMode] = useState<'email' | 'phone'>('email')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState<string | null>(null)

  const submitEmail = (e: FormEvent) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) {
      setError('Enter a valid email address.')
      return
    }
    setError(null)
    const normalized = email.trim().toLowerCase()
    const existing = /aanya|existing|priya|rohan|@wellness/.test(normalized)
    patch({ email: normalized, isNewAccount: !existing })
    navigate(existing ? '/email/existing' : '/email/new')
  }

  const submitPhone = (e: FormEvent) => {
    e.preventDefault()
    const digits = phone.replace(/\D/g, '')
    if (digits.length !== 10) {
      setError('Enter a valid 10-digit mobile number.')
      return
    }
    setError(null)
    patch({ email: `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`, isNewAccount: true })
    navigate('/verify')
  }

  return (
    <AuthShell>
      <div className="auth-card">
        <div className="auth-avatar" aria-hidden="true" />
        <h1 className="auth-title">Welcome to Creators.app</h1>
        <p className="auth-sub">Please sign in or sign up below.</p>

        {mode === 'email' ? (
          <form onSubmit={submitEmail} noValidate>
            <div className="field-label-row">
              <label htmlFor="signin-email" className="field-label">
                Email
              </label>
              <button
                type="button"
                className="link-btn"
                onClick={() => {
                  setMode('phone')
                  setError(null)
                }}
              >
                <Smartphone size={13} /> Use Mobile Number
              </button>
            </div>
            <input
              id="signin-email"
              className={`input${error ? ' error' : ''}`}
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (error) setError(null)
              }}
              aria-invalid={!!error}
              aria-describedby={error ? 'signin-error' : undefined}
            />
            {error && (
              <p className="error-text" id="signin-error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: 14 }}>
              Continue with Email
            </button>
          </form>
        ) : (
          <form onSubmit={submitPhone} noValidate>
            <div className="field-label-row">
              <label htmlFor="signin-phone" className="field-label">
                Mobile Number
              </label>
              <button
                type="button"
                className="link-btn"
                onClick={() => {
                  setMode('email')
                  setError(null)
                }}
              >
                <Mail size={13} /> Use Email
              </button>
            </div>
            <div className={`phone-field${error ? ' error' : ''}`}>
              <span className="phone-prefix">
                +91 <ChevronDown size={12} />
              </span>
              <input
                id="signin-phone"
                className="phone-input"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="98765 43210"
                maxLength={11}
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value)
                  if (error) setError(null)
                }}
                aria-invalid={!!error}
                aria-describedby={error ? 'signin-error' : undefined}
              />
            </div>
            {error && (
              <p className="error-text" id="signin-error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: 14 }}>
              Continue with Mobile Number
            </button>
          </form>
        )}

        <div className="auth-divider" />

        <div className="auth-social">
          <button
            type="button"
            className="btn btn-social"
            onClick={() => {
              patch({
                signedIn: true,
                isNewAccount: false,
                email: 'aanya@example.com',
                username: 'aanya',
                setupDone: true,
              })
              navigate('/bookings')
            }}
          >
            <GoogleIcon size={17} /> Sign in with Google
          </button>
          <button
            type="button"
            className="btn btn-social"
            onClick={() => {
              patch({
                signedIn: true,
                isNewAccount: false,
                email: 'aanya@example.com',
                username: 'aanya',
                setupDone: true,
              })
              navigate('/bookings')
            }}
          >
            <AppleIcon size={17} /> Sign in with Apple
          </button>
        </div>
      </div>
    </AuthShell>
  )
}
