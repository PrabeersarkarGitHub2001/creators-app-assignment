# Creators.app — Booking flows

A pixel-faithful React + TypeScript implementation of the **sign-in and booking flows** from the Creators.app Figma design.

Built with **Vite**, **React 18**, **TypeScript** and hand-written CSS (no UI kit), with a small hand-rolled router and localStorage-persisted store.

## Live demo

- **Deployed app:** https://creators-app-assignment-ecru.vercel.app
- **Repository:** https://github.com/prabeersarkar/creators-app-assignment

## Flows implemented

### 1. Authentication
| Screen | Details |
| --- | --- |
| **Sign in** | Email / mobile number toggle, inline validation, Google & Apple social sign-in, blurred landing backdrop |
| **Password (existing account)** | Email chip with Edit, show/hide password, forgot-password inline note, back navigation |
| **Create a password (new account)** | Strength checklist validation (length, upper/lower, number, symbol) |
| **Verify OTP** | 6-digit code boxes with auto-advance, paste, backspace and arrow-key support, 30s resend countdown, inline error state |
| **Complete your profile** | Avatar upload with crop/zoom modal, first/last name, username availability check (`creators.app/username` preview) |
| **Build your website** | Live building checklist, browser preview of the creator site, theme customiser (accent colour + font) with real-time preview |

### 2. Bookings dashboard
- **First-time intro** (new accounts): dark hero with floating mock request/collaboration cards and a two-step getting-started guide.
- **Live dashboard** (existing accounts / after setup): stat cards with sparklines, *Needs your response* request cards with Accept / Decline / View details, *Upcoming* list with live timing states and `⋯` menu (reschedule, message, cancel) and an *Ended* tab.
- **Request side panel**: full request details, quote/message, respond actions.
- **Decline modal**: reason chips, 300-character message, send-a-booking-link checkbox, refund note.
- **Next call card**: three phases — *Upcoming* (disabled "Opens at 3:50 PM"), *Join window* ("Join now"), and *Live now* (pulsing live dot + "Join now"), plus the AI agent and booking-link cards.
- **Call room**: live timer, mute/camera toggles, end call.

### 3. Availability & pricing
- Weekly hours with per-day enable checkboxes, editable time-range chips, add-hours popover, remove range.
- **Copy hours** popover to copy a day's hours to other enabled days.
- Unavailable days list and a range calendar picker modal with booked-call warnings (e.g. calls with Ananya on 21 Oct and Meera on 22 Oct must be rescheduled).
- Booking rules (buffers, notice, limits), barter collaborations switch.
- **Save flow**: dirty → Saving… → Saved toast, and a **leave guard** modal (Discard / Save and leave / Keep editing) when navigating away with unsaved changes.
- Persisted booking link bar (`creator.link/{username}`).

## Demo guide

| Step | What to do |
| --- | --- |
| Sign in (new account) | Any email that is *not* an existing account (e.g. `new.creator@example.com`) → Set a password → OTP |
| Sign in (existing account) | Use an email containing `aanya`, `existing`, `priya`, `rohan` or `@wellness` (e.g. `aanya@example.com`) → any password → OTP → lands on the live dashboard |
| Sign in with mobile | Toggle **Use Mobile Number**, enter any 10-digit number |
| OTP code | `123456` (any other 6 digits shows the error state) |
| Taken usernames | `aanya`, `admin`, `maya`, `karina`, `creators` show the unavailable state |
| **Demo helper** | Floating **Demo** pill (bottom-left) jumps between designed screens and the three call phases (Upcoming / Join window / Live now), and resets state |

State is stored in `localStorage` (`creators-app-assignment-v2`); use **Demo → Reset demo** to start fresh.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
```

## Stack

- **React 18 + TypeScript + Vite 5**
- **Plain CSS** split into modules under `src/styles/` (`base`, `auth`, `dashboard`, `bookings`, `availability`, `website`)
- **Fonts**: Geist (UI) plus Figtree, DM Sans, Urbanist for website themes
- **Icons**: hand-drawn inline SVGs (`src/components/Icons.tsx`)
- **Routing**: lightweight History API router (`src/lib/router.tsx`) with auth guards; `vercel.json` SPA rewrite for deep links
- **State**: typed store with `localStorage` persistence (`src/lib/store.tsx`), toast system (`src/lib/toast.tsx`), unsaved-changes guard (`src/lib/guard.ts`)

## Structure

```
src/
  App.tsx                  routes + auth guards
  components/Icons.tsx     inline SVG icon set
  lib/
    router.tsx             pathname router
    store.tsx              persisted app state
    data.ts                seeded data, types, formatters
    toast.tsx              toast provider
    guard.ts               leave guard state
  pages/
    auth/                  SignIn, EmailExisting, EmailNew, Otp, Profile, Website, AuthShell
    app/                   DashboardLayout, BookingsPage, RequestPanel, DeclineModal,
                           AvailabilityPage, DemoBar
  styles/                  base, auth, dashboard, bookings, availability, website
```
