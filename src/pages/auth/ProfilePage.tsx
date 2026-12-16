import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import AuthShell from './AuthShell'
import { Plus, User, X } from '../../components/Icons'
import { useRouter } from '../../lib/router'
import { useApp } from '../../lib/store'

const TAKEN = ['aanya', 'admin', 'maya', 'karina', 'creators']

export default function ProfilePage() {
  const { navigate } = useRouter()
  const { store, patch } = useApp()
  const [firstName, setFirstName] = useState(store.firstName)
  const [lastName, setLastName] = useState(store.lastName)
  const [username, setUsername] = useState(store.username === 'aanya' ? '' : store.username)
  const [avatar, setAvatar] = useState<string | null>(store.avatar)
  const [error, setError] = useState<string | null>(null)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const [cropSrc, setCropSrc] = useState<string | null>(null)
  const [zoom, setZoom] = useState(1.2)
  const fileRef = useRef<HTMLInputElement | null>(null)

  const cleanUsername = username.trim().toLowerCase().replace(/^@/, '')
  const usernameFormatOk = /^[a-z0-9._]{3,20}$/.test(cleanUsername)
  const usernameTaken = TAKEN.includes(cleanUsername) || error === 'taken'

  const onPickFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setUploadError('That file isn’t an image. Upload a JPG, PNG or GIF up to 5 MB.')
      return
    }
    setUploadError(null)
    setZoom(1.2)
    setCropSrc(URL.createObjectURL(file))
  }

  const saveCrop = () => {
    setAvatar(cropSrc)
    setCropSrc(null)
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!firstName.trim() || !lastName.trim()) {
      setError('Please add your first and last name.')
      return
    }
    if (!usernameFormatOk) {
      setError('Usernames are 3–20 characters — letters, numbers, dots or underscores.')
      return
    }
    if (TAKEN.includes(cleanUsername)) {
      setError('That username is taken. Try another.')
      return
    }
    patch({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      username: cleanUsername,
      avatar,
      signedIn: true,
    })
    navigate('/website')
  }

  const canContinue = !!firstName.trim() && !!lastName.trim() && !!cleanUsername

  return (
    <AuthShell>
      <div className="auth-card profile-card">
        <h1 className="auth-title">Complete your profile</h1>
        <p className="auth-sub">This is how fans will see you.</p>

        <div className="avatar-upload-wrap">
          <button
            type="button"
            className="avatar-upload"
            onClick={() => fileRef.current?.click()}
            aria-label={avatar ? 'Change profile photo' : 'Upload profile photo'}
          >
            {avatar ? <img src={avatar} alt="Profile preview" /> : <User size={26} />}
            <span className="avatar-plus">
              <Plus size={12} strokeWidth={2.4} />
            </span>
          </button>
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={onPickFile} />
          {uploadError && (
            <p className="error-text center" role="alert">
              {uploadError}
            </p>
          )}
        </div>

        <form onSubmit={submit} noValidate>
          <div className="name-grid">
            <div>
              <label className="field-label" htmlFor="firstName">
                First Name
              </label>
              <input
                id="firstName"
                className="input"
                placeholder="First name"
                value={firstName}
                autoComplete="given-name"
                onChange={(e) => {
                  setFirstName(e.target.value)
                  if (error) setError(null)
                }}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="lastName">
                Last Name
              </label>
              <input
                id="lastName"
                className="input"
                placeholder="Last name"
                value={lastName}
                autoComplete="family-name"
                onChange={(e) => {
                  setLastName(e.target.value)
                  if (error) setError(null)
                }}
              />
            </div>
          </div>

          <div style={{ marginTop: 12 }}>
            <label className="field-label" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              className={`input${usernameTaken ? ' error' : ''}`}
              placeholder="Choose a username"
              value={username}
              autoCapitalize="none"
              autoComplete="username"
              onChange={(e) => {
                setUsername(e.target.value)
                if (error) setError(null)
              }}
            />
          </div>

          {error ? (
            <p className="error-text center" role="alert" style={{ marginTop: 10 }}>
              {error}
            </p>
          ) : (
            <p className="helper center" style={{ marginTop: 10 }}>
              creators.app/<b style={{ color: '#141414', fontWeight: 600 }}>{cleanUsername || 'username'}</b>
            </p>
          )}

          <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: 16 }} disabled={!canContinue}>
            Continue
          </button>
        </form>
      </div>

      {cropSrc && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label="Crop photo">
          <div className="modal crop-modal">
            <button className="modal-x" type="button" onClick={() => setCropSrc(null)} aria-label="Close">
              <X size={16} />
            </button>
            <h2 className="modal-title">Crop your photo</h2>
            <p className="modal-sub">Drag the slider to zoom. Your photo appears as a circle on your profile.</p>
            <div className="crop-stage">
              <div className="crop-circle">
                <img src={cropSrc} alt="Crop preview" style={{ transform: `scale(${zoom})` }} />
              </div>
            </div>
            <div className="crop-slider-row">
              <span className="helper">Zoom</span>
              <input
                type="range"
                min={1}
                max={2.4}
                step={0.02}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                aria-label="Zoom photo"
              />
            </div>
            <div className="modal-actions">
              <button type="button" className="btn btn-outline" onClick={() => setCropSrc(null)}>
                Cancel
              </button>
              <button type="button" className="btn btn-primary inline" onClick={saveCrop}>
                Save photo
              </button>
            </div>
          </div>
        </div>
      )}
    </AuthShell>
  )
}
