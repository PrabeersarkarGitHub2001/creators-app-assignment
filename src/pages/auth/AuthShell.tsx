import type { ReactNode } from 'react'

export function Backdrop() {
  return (
    <div className="auth-bg" aria-hidden="true">
      <div className="bg-nav">
        <span className="bg-logo" />
        <span>Home 1</span>
        <span>Home 2</span>
        <span>Home 3</span>
        <span>Home 4</span>
      </div>
      <div className="bg-headline">
        Lo-Fi Booking Headline Demo
        <span className="bg-subline">for creators</span>
      </div>
      <div className="bg-shot">
        <div className="bg-shot-bar">
          <i />
          <i />
          <i />
        </div>
        <div className="bg-shot-body">
          <div className="bg-block b1" />
          <div className="bg-block b2" />
          <div className="bg-block b3" />
          <div className="bg-block b4" />
        </div>
      </div>
    </div>
  )
}

export default function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="auth">
      <Backdrop />
      {children}
    </div>
  )
}
