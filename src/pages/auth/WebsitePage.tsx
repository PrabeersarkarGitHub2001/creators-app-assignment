import { useMemo, useState } from 'react'
import { ArrowUpRight, Check, LogoMark, Sparkle } from '../../components/Icons'
import { useRouter } from '../../lib/router'
import { useApp, type SiteColor, type SiteFont } from '../../lib/store'
import { useToast } from '../../lib/toast'

const COLORS: Array<{ id: SiteColor; label: string; hex: string; soft: string; ink: string }> = [
  { id: 'purple', label: 'Purple', hex: '#6d4df2', soft: '#efeafd', ink: '#2a1a8a' },
  { id: 'charcoal', label: 'Charcoal', hex: '#222222', soft: '#ececec', ink: '#222222' },
  { id: 'orange', label: 'Orange', hex: '#f26b2e', soft: '#fdeee5', ink: '#8a3410' },
  { id: 'red', label: 'Red', hex: '#e0453a', soft: '#fbe9e7', ink: '#8c1f18' },
]

const FONTS: Array<{ id: SiteFont; stack: string; note: string }> = [
  { id: 'Geist', stack: "'Geist', system-ui, sans-serif", note: 'Clean & modern' },
  { id: 'Figtree', stack: "'Figtree', system-ui, sans-serif", note: 'Friendly & round' },
  { id: 'DM Sans', stack: "'DM Sans', system-ui, sans-serif", note: 'Geometric & warm' },
  { id: 'Urbanist', stack: "'Urbanist', system-ui, sans-serif", note: 'Editorial & bold' },
]

const CHECKLIST = [
  'Post exclusive content for your subscribers',
  'Sell memberships & one-off unlocks',
  'Replace every other bio link with this one',
]

const PREVIEW_PHOTOS = [
  { title: 'Slow morning ritual', tag: 'Vlog · 8 min', grad: 'linear-gradient(135deg,#f6d9c9 0%,#e9b99f 45%,#b98267 100%)' },
  { title: 'My skincare shelf', tag: 'Guide · 12 products', grad: 'linear-gradient(135deg,#d9e4d5 0%,#a9c3a3 50%,#5f8260 100%)' },
  { title: 'Sunday reset', tag: 'Vlog · 11 min', grad: 'linear-gradient(135deg,#e6dcf3 0%,#c1a8e6 50%,#7f67b8 100%)' },
]

export default function WebsitePage() {
  const { navigate } = useRouter()
  const { store, patch } = useApp()
  const toast = useToast()
  const [color, setColor] = useState<SiteColor>(store.siteColor)
  const [font, setFont] = useState<SiteFont>(store.siteFont)

  const palette = useMemo(() => COLORS.find((c) => c.id === color) ?? COLORS[0], [color])
  const fontStack = useMemo(() => FONTS.find((f) => f.id === font)?.stack ?? FONTS[0].stack, [font])
  const siteHandle = `creators.app/${store.username || 'aanya'}`
  const displayName =
    store.firstName || store.lastName ? `${store.firstName} ${store.lastName}`.trim() : 'Maya Chen'

  const finish = (toDashboard: boolean) => {
    patch({ siteColor: color, siteFont: font })
    toast.show(toDashboard ? 'Website preview saved' : 'Your website is live', {
      detail: toDashboard
        ? 'You can keep customising it anytime from your dashboard.'
        : 'Share your link — fans can subscribe and book calls from it.',
    })
    navigate('/bookings')
  }

  return (
    <div className="web-page">
      <div className="web-topbar">
        <span className="web-brand">
          <LogoMark size={22} /> Creators.app
        </span>
        <span className="web-steps">
          <i className="done" /> Profile <i className="done" /> Password <i className="done" /> Verify{' '}
          <i className="now" /> Website
        </span>
      </div>

      <header className="web-head">
        <h1>Here's your website</h1>
        <p>Preview and customize the look — you can always change this later.</p>
      </header>

      <div className="web-grid">
        {/* ------------------------------ site preview ----------------------------- */}
        <section
          className="site-preview"
          aria-label="Website preview"
          style={{
            ['--accent' as string]: palette.hex,
            ['--accent-soft' as string]: palette.soft,
            ['--accent-ink' as string]: palette.ink,
            ['--site-font' as string]: fontStack,
          }}
        >
          <div className="browser-bar">
            <span className="browser-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="browser-url">
              <span className="browser-lock" /> {siteHandle}
            </span>
            <span className="browser-live">
              <span className="live-dot" /> Preview
            </span>
          </div>

          <div className="site">
            <nav className="site-nav">
              <b className="site-logo">{displayName}</b>
              <div className="site-links">
                <span className="active">Home</span>
                <span>Exclusive</span>
                <span className="site-nav-cta">Subscribe</span>
              </div>
            </nav>

            <div className="site-hero">
              <div className="site-hero-copy">
                <span className="site-eyebrow">
                  <Sparkle size={12} /> Creator · Wellness &amp; everyday life
                </span>
                <h2>
                  Hi, I'm <em>{displayName.split(' ')[0]}</em>
                  <br />
                  welcome to my little corner.
                </h2>
                <p>
                  Honest routines, slow mornings and the small habits that make life feel good — new videos
                  every week, just for my subscribers.
                </p>
                <div className="site-hero-actions">
                  <span className="site-sub-btn">Subscribe</span>
                  <span className="site-ghost-btn">Browse exclusives</span>
                </div>
                <div className="site-social-proof">
                  <span className="site-avatars">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  Joined by 2,400+ subscribers
                </div>
              </div>
              <div className="site-portrait">
                <div className="site-portrait-inner">
                  <span className="site-portrait-ring" />
                  <span className="site-portrait-label">Your photo</span>
                </div>
                <div className="site-float-card">
                  <span className="site-float-dot" />
                  <div>
                    <b>Membership</b>
                    <span>₹299 / month</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="site-section-head">
              <b>Latest drops</b>
              <span>See all →</span>
            </div>
            <div className="site-cards">
              {PREVIEW_PHOTOS.map((p) => (
                <div className="site-photo-card" key={p.title}>
                  <div className="site-photo" style={{ background: p.grad }}>
                    <span className="site-photo-play">▶</span>
                  </div>
                  <b>{p.title}</b>
                  <span>{p.tag}</span>
                </div>
              ))}
            </div>

            <div className="site-bottom">
              <div className="site-promo">
                <span className="site-promo-badge">
                  <Check size={11} /> Your new website is live
                </span>
                <b>One link for everything you create.</b>
                <p>Share it in your bio — new fans land here, subscribe and book calls with you.</p>
              </div>
              <div className="site-subscribe">
                <span className="site-sub-eyebrow">Weekly letter</span>
                <b>Subscribe to my notes</b>
                <p>Behind-the-scenes, recipes and what I'm loving lately.</p>
                <div className="site-sub-input">
                  <span>you@email.com</span>
                  <i>Join</i>
                </div>
              </div>
            </div>

            <div className="site-highlights">
              <b>Highlights</b>
              <div className="site-hl-row">
                <span>Morning routines</span>
                <span>Skincare</span>
                <span>Q&amp;A</span>
                <span>Trader Joe's</span>
                <span>Travel</span>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------- customiser ------------------------------- */}
        <aside className="make-yours" aria-label="Customize your website">
          <div className="my-head">
            <h2>Make it yours</h2>
            <p>Pick a look for your site. You can change this anytime.</p>
          </div>

          <div className="my-block">
            <span className="my-label">Color</span>
            <div className="swatch-row">
              {COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`swatch${color === c.id ? ' selected' : ''}`}
                  onClick={() => setColor(c.id)}
                  aria-pressed={color === c.id}
                  aria-label={`${c.label} theme`}
                >
                  <span className="swatch-dot" style={{ background: c.hex }}>
                    {color === c.id && <Check size={14} strokeWidth={2.6} />}
                  </span>
                  <span className="swatch-name">{c.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="my-block">
            <span className="my-label">Font</span>
            <div className="font-list">
              {FONTS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`font-row${font === f.id ? ' selected' : ''}`}
                  onClick={() => setFont(f.id)}
                  aria-pressed={font === f.id}
                >
                  <span className="font-aa" style={{ fontFamily: f.stack }}>
                    Aa
                  </span>
                  <span className="font-meta">
                    <b style={{ fontFamily: f.stack }}>{f.id}</b>
                    <i>{f.note}</i>
                  </span>
                  <span className={`radio-dot${font === f.id ? ' on' : ''}`} aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>

          <ul className="my-checklist">
            {CHECKLIST.map((item) => (
              <li key={item}>
                <span className="tick">
                  <Check size={12} strokeWidth={2.8} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="my-actions">
            <button type="button" className="btn btn-purple btn-block" onClick={() => finish(false)}>
              Complete Building the Website
            </button>
            <button type="button" className="link-btn my-skip" onClick={() => finish(true)}>
              Skip to Dashboard <ArrowUpRight size={13} />
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}
