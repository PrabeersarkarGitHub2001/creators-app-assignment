import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'
import { Check, Info, X } from '../components/Icons'

type ToastKind = 'success' | 'info' | 'error'
type ToastItem = { id: number; message: string; detail?: string; kind: ToastKind }

const ToastCtx = createContext<{ show: (message: string, opts?: { detail?: string; kind?: ToastKind }) => void }>({
  show: () => {},
})

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastItem | null>(null)
  const timer = useRef<number | null>(null)
  const seq = useRef(0)

  const show = useCallback((message: string, opts?: { detail?: string; kind?: ToastKind }) => {
    if (timer.current) window.clearTimeout(timer.current)
    const id = ++seq.current
    setToast({ id, message, detail: opts?.detail, kind: opts?.kind ?? 'success' })
    timer.current = window.setTimeout(() => {
      setToast((t) => (t && t.id === id ? null : t))
    }, 3200)
  }, [])

  return (
    <ToastCtx.Provider value={{ show }}>
      {children}
      <div className="toast-region" role="status" aria-live="polite">
        {toast && (
          <div className={`toast toast-${toast.kind}`} key={toast.id}>
            <span className="toast-icon">
              {toast.kind === 'success' ? <Check size={13} strokeWidth={2.6} /> : toast.kind === 'error' ? <X size={13} strokeWidth={2.6} /> : <Info size={13} />}
            </span>
            <span className="toast-text">
              <b>{toast.message}</b>
              {toast.detail && <span>{toast.detail}</span>}
            </span>
          </div>
        )}
      </div>
    </ToastCtx.Provider>
  )
}

export function useToast() {
  return useContext(ToastCtx)
}
