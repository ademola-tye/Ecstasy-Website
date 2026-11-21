'use client'

import type { ReactNode } from 'react'

export const OPEN_LEAD_POPUP_EVENT = 'ecstasy:open-lead-popup'

export function openLeadPopup() {
  window.dispatchEvent(new Event(OPEN_LEAD_POPUP_EVENT))
}

export function LeadPopupTrigger({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <button type="button" onClick={openLeadPopup} className={className}>
      {children}
    </button>
  )
}
