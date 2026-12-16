import { useState, type FormEvent } from 'react'
import AuthShell from './AuthShell'
import { ArrowLeft, Eye, EyeOff } from '../../components/Icons'
import { useRouter } from '../../lib/router'
import { useApp } from '../../lib/store'

export default function EmailExistingPage() {
  const { navigate } = useRouter()
  const { store, patch } = useApp()
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [resetNote, setResetNote] = useState<string | null>(null)
  const email = store.email || 'aanya@example.com'

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (password.trim().length < 8) {
      setError('Incorrect password. Try again, or reset it below.')
      return
    }
    setError(null)
    patch({ signedIn: true, isNewAccount: false, email, username: 'aanya', setupDone: true })
    navigate('/bookings')
  }

  return (
    <AuthShell>
      <div className="auth-card has-back">
        <button className="auth-back" type="button" onClick={() => navigate('/')} aria-label="Back">
          <ArrowLeft size={16} />
        </button>

        <div className="email-chip">
          <span className="email-chip-value">{email}</span>
          <button type="button" className="email-chip-edit" onClick={() => navigate('/')}>
            Edit
          </button>
        </div>

        <h1 className="auth-title left">Enter your password</h1>
        <p className="auth-sub left">Welcome back! Enter your password to continue.</p>

        <form onSubmit={submit} noValidate>
          <div className="password-wrap">
            <input
              className={`input input-password${error ? ' error' : ''}`}
              type={show ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                if (error) setError(null)
                if (resetNote) setResetNote(null)
              }}
              aria-invalid={!!error}
              aria-describedby={error ? 'pw-error' : undefined}
            />
            <button
              type="button"
              className="eye-btn"
              onClick={() => setShow((s) => !s)}
              aria-label={show ? 'Hide password' : 'Show password'}
            >
              {show ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
          {error && (
            <p className="error-text" id="pw-error" role="alert">
              {error}
            </p>
          )}
          {resetNote && (
            <p className="helper" role="status" style={{ marginTop: 8, color: '#1e9e56' }}>
              {resetNote}
            </p>
          )}

          <div className="forgot-row">
            <button
              type="button"
              className="forgot-link"
              onClick={() => {
                setError(null)
                setResetNote(`Password reset link sent to ${email}.`)
              }}
            >
              Forgot password
            </button>
          </div>

          <button type="submit" className="btn btn-primary btn-block" disabled={!password}>
            Log In
          </button>
        </form>
      </div>
    </AuthShell>
  )
}
