export type TimeRange = { id: string; start: number; end: number }

export type DayAvail = { day: string; short: string; enabled: boolean; ranges: TimeRange[] }

export type Unavailable = {
  id: string
  /** inclusive dates in YYYY-MM-DD (October 2025 demo timeframe) */
  from: string
  to: string
  label: string
}

export type BookingRules = {
  breakMin: number
  noticeHours: number
  bookDays: number
}

export type AvailabilityState = {
  days: DayAvail[]
  rules: BookingRules
  unavailable: Unavailable[]
  barter: boolean
}

let rid = 0
export const nextId = (prefix = 'r') => `${prefix}-${Date.now().toString(36)}-${(rid++).toString(36)}`

export function fmtTime(mins: number) {
  const h24 = Math.floor(mins / 60) % 24
  const m = mins % 60
  const ampm = h24 >= 12 ? 'PM' : 'AM'
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12
  return `${h12}:${String(m).padStart(2, '0')} ${ampm}`
}

export function fmtRange(r: TimeRange) {
  return `${fmtTime(r.start)} – ${fmtTime(r.end)}`
}

export const defaultAvailability: AvailabilityState = {
  days: [
    {
      day: 'Monday',
      short: 'Mon',
      enabled: true,
      ranges: [
        { id: 'mon-1', start: 600, end: 780 },
        { id: 'mon-2', start: 900, end: 1080 },
      ],
    },
    {
      day: 'Tuesday',
      short: 'Tue',
      enabled: true,
      ranges: [
        { id: 'tue-1', start: 600, end: 780 },
        { id: 'tue-2', start: 840, end: 1080 },
      ],
    },
    {
      day: 'Wednesday',
      short: 'Wed',
      enabled: true,
      ranges: [{ id: 'wed-1', start: 600, end: 1080 }],
    },
    {
      day: 'Thursday',
      short: 'Thu',
      enabled: true,
      ranges: [
        { id: 'thu-1', start: 660, end: 780 },
        { id: 'thu-2', start: 840, end: 1080 },
      ],
    },
    {
      day: 'Friday',
      short: 'Fri',
      enabled: true,
      ranges: [{ id: 'fri-1', start: 600, end: 960 }],
    },
    {
      day: 'Saturday',
      short: 'Sat',
      enabled: true,
      ranges: [{ id: 'sat-1', start: 660, end: 840 }],
    },
    { day: 'Sunday', short: 'Sun', enabled: false, ranges: [] },
  ],
  rules: { breakMin: 15, noticeHours: 24, bookDays: 30 },
  unavailable: [{ id: 'un-1', from: '2025-10-15', to: '2025-10-18', label: 'Travelling' }],
  barter: true,
}

/* ------------------------------ Bookings data ------------------------------ */

export type FanRequest = {
  id: string
  name: string
  initials: string
  color: string
  handle: string
  tag: string
  kind: 'Video' | 'Voice'
  duration: number
  price: number
  when: string
  respondBy: string
  message: string
  otherNote?: string
  since: string
}

export const initialRequests: FanRequest[] = [
  {
    id: 'priya',
    name: 'Priya Sharma',
    initials: 'P',
    color: '#f3c969',
    handle: '@priya.wellness',
    tag: 'First-time booking',
    kind: 'Video',
    duration: 30,
    price: 1500,
    when: 'Thu, Oct 8 · 4:00 – 4:30 PM',
    respondBy: 'Respond in 22h',
    message:
      '“Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.”',
    otherNote: '1 other request for this time · the first one you accept gets the slot.',
    since: 'Fan since Aug 2025',
  },
  {
    id: 'rohan',
    name: 'Rohan Mehta',
    initials: 'R',
    color: '#9ed3b1',
    handle: '@rohan.lifts',
    tag: 'Booked 2 calls before',
    kind: 'Voice',
    duration: 15,
    price: 800,
    when: 'Fri, Oct 9 · 11:00 – 11:15 AM',
    respondBy: 'Respond in 40h',
    message:
      '“Quick fitness Q&A, following up on your last reel — would love to talk content planning too.”',
    since: 'Fan since Feb 2025',
  },
]

export type UpcomingCall = {
  id: string
  name: string
  initials: string
  color: string
  badgeTop: string
  badgeDay: string
  meta: string
  detail: string
  price: number
  kind: 'Video' | 'Voice'
  duration: number
}

export const initialUpcoming: UpcomingCall[] = [
  {
    id: 'kabir',
    name: 'Kabir Singh',
    initials: 'K',
    color: '#e7dfd2',
    badgeTop: 'TODAY',
    badgeDay: '5',
    meta: '4:00 – 4:30 PM · Video · 30 min · ₹1,500',
    detail: 'Today · 4:00 PM · Video · 30 min',
    price: 1500,
    kind: 'Video',
    duration: 30,
  },
  {
    id: 'ananya',
    name: 'Ananya Rao',
    initials: 'A',
    color: '#f1e7d8',
    badgeTop: 'WED',
    badgeDay: '7',
    meta: '6:00 – 6:15 PM · Voice · 15 min · ₹800',
    detail: 'Wed, Oct 7 · 6:00 PM · Voice · 15 min',
    price: 800,
    kind: 'Voice',
    duration: 15,
  },
  {
    id: 'meera',
    name: 'Meera Iyer',
    initials: 'M',
    color: '#ece7e0',
    badgeTop: 'SAT',
    badgeDay: '10',
    meta: '12:00 – 12:30 PM · Video · 30 min · ₹1,500',
    detail: 'Sat, Oct 10 · 12:00 PM · Video · 30 min',
    price: 1500,
    kind: 'Video',
    duration: 30,
  },
]

export const CREATOR = {
  name: 'Karina Dang',
  initials: 'KD',
  email: 'karina.dang@gmail.com',
  website: 'creators.app/aanya',
  websiteUrl: 'creators.link/aanya',
  timezone: 'Asia/Kolkata (IST)',
}

export function inr(n: number) {
  return '₹' + n.toLocaleString('en-IN')
}

/** Days in October 2025 that have booked calls on them (used by the unavailable-days modal). */
export const bookedCallsInOct: Record<number, { name: string; when: string; kind: string }[]> = {
  21: [{ name: 'Ananya Rao', when: 'Wed, Oct 21 · 6:00 PM', kind: 'Voice' }],
  22: [{ name: 'Meera Iyer', when: 'Thu, Oct 22 · 2:00 PM', kind: 'Video' }],
}
