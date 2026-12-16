/**
 * Small coordination object that lets a page (Availability) intercept
 * navigation attempts made by the shared dashboard shell (sidebar, back links)
 * while there are unsaved changes.
 */
type LeaveGuard = {
  active: boolean
  requestLeave: ((to: string) => void) | null
}

export const leaveGuard: LeaveGuard = {
  active: false,
  requestLeave: null,
}

export function attemptNavigate(to: string, navigate: (to: string) => void) {
  if (leaveGuard.active && leaveGuard.requestLeave) {
    leaveGuard.requestLeave(to)
    return
  }
  navigate(to)
}
