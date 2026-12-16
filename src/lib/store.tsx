import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import {
  defaultAvailability,
  initialRequests,
  initialUpcoming,
  type AvailabilityState,
  type FanRequest,
  type UpcomingCall,
} from './data'

export type CallPhase = 'upcoming' | 'window' | 'live'
export type SiteColor = 'purple' | 'charcoal' | 'orange' | 'red'
export type SiteFont = 'Geist' | 'Figtree' | 'DM Sans' | 'Urbanist'

export type AppStore = {
  signedIn: boolean
  isNewAccount: boolean
  email: string
  firstName: string
  lastName: string
  username: string
  avatar: string | null
  siteColor: SiteColor
  siteFont: SiteFont
  availability: AvailabilityState
  /** false = creator has not set up bookings yet, so the intro screen is shown */
  setupDone: boolean
  requests: FanRequest[]
  upcoming: UpcomingCall[]
  callPhase: CallPhase
}

export const defaultStore: AppStore = {
  signedIn: false,
  isNewAccount: false,
  email: '',
  firstName: '',
  lastName: '',
  username: 'aanya',
  avatar: null,
  siteColor: 'purple',
  siteFont: 'Geist',
  availability: defaultAvailability,
  setupDone: false,
  requests: initialRequests,
  upcoming: initialUpcoming,
  callPhase: 'upcoming',
}

const STORAGE_KEY = 'creators-app-assignment-v2'

function loadStore(): AppStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultStore
    const parsed = JSON.parse(raw) as Partial<AppStore>
    return {
      ...defaultStore,
      ...parsed,
      availability: { ...defaultAvailability, ...(parsed.availability ?? {}) },
    }
  } catch {
    return defaultStore
  }
}

type Ctx = {
  store: AppStore
  patch: (p: Partial<AppStore>) => void
  reset: () => void
}

const StoreCtx = createContext<Ctx>({ store: defaultStore, patch: () => {}, reset: () => {} })

export function StoreProvider({ children }: { children: ReactNode }) {
  const [store, setStore] = useState<AppStore>(loadStore)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
    } catch {
      /* ignore quota errors (large avatar images) */
    }
  }, [store])

  const patch = (p: Partial<AppStore>) => setStore((s) => ({ ...s, ...p }))
  const reset = () => {
    localStorage.removeItem(STORAGE_KEY)
    setStore(defaultStore)
  }

  return <StoreCtx.Provider value={{ store, patch, reset }}>{children}</StoreCtx.Provider>
}

export function useApp() {
  return useContext(StoreCtx)
}
