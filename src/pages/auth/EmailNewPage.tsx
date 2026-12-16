import { useState, type FormEvent } from 'react'
import AuthShell from './AuthShell'
import { ArrowLeft, Eye, EyeOff } from '../../components/Icons'
import { useRouter } from '../../lib/router'
import { useApp } from '../../lib/store'

function isStrong(pw: string) {
  return pw.length >= 8 && /[A-Za-z]/.test(pw) && /[0-9]/.test(pw) && /[^A-Za-z0-9]/.test(pw)
}

export default function EmailNewPage() {
  const { navigate } = useRouter()
  const { store, patch } = useApp()
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const email = store.email || 'new.creator@example.com'

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!isStrong(password)) {
      setError('Use 8+ characters with a mix of letters, numbers & symbols.')
      return
    }
    setError(null)
    patch({ isNewAccount: true, email })
    navigate('/verify')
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

        <h1 className="auth-title left">Create a password</h1>
        <p className="auth-sub left">You're creating a new Creators.app account.</p>

        <form onSubmit={submit} noValidate>
          <div className="password-wrap">
            <input
              className={`input input-password${error ? ' error' : ''}`}
              type={show ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                if (error) setError(null)
              }}
              aria-invalid={!!error}
              aria-describedby="pw-hint"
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
          {error ? (
            <p className="error-text" id="pw-hint" role="alert">
              {error}
            </p>
          ) : (
            <p className="helper" id="pw-hint" style={{ marginTop: 8 }}>
              Use 8+ characters with a mix of letters, numbers &amp; symbols.
            </p>
          )}

          <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: 16 }} disabled={!password}>
            Create Account
          </button>
        </form>
      </div>
    </AuthShell>
  )
}
