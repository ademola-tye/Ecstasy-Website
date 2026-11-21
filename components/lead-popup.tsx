'use client'

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import { OPEN_LEAD_POPUP_EVENT } from '@/components/lead-popup-trigger'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { contact } from '@/lib/site'
import { cn } from '@/lib/utils'

const SESSION_KEY = 'ecstasy-lead-popup-dismissed'
const AUTO_OPEN_DELAY_MS = 20000
const AUTO_OPEN_SCROLL_RATIO = 0.4

const countryCodes = [
  { code: '+44', label: 'United Kingdom' },
  { code: '+1', label: 'United States / Canada' },
  { code: '+234', label: 'Nigeria' },
  { code: '+233', label: 'Ghana' },
  { code: '+254', label: 'Kenya' },
  { code: '+27', label: 'South Africa' },
  { code: '+353', label: 'Ireland' },
  { code: '+61', label: 'Australia' },
  { code: '+64', label: 'New Zealand' },
  { code: '+91', label: 'India' },
  { code: '+971', label: 'United Arab Emirates' },
  { code: '+966', label: 'Saudi Arabia' },
  { code: '+49', label: 'Germany' },
  { code: '+33', label: 'France' },
  { code: '+34', label: 'Spain' },
  { code: '+39', label: 'Italy' },
  { code: '+31', label: 'Netherlands' },
  { code: '+46', label: 'Sweden' },
  { code: '+52', label: 'Mexico' },
  { code: '+55', label: 'Brazil' },
  { code: '+63', label: 'Philippines' },
  { code: '+65', label: 'Singapore' },
  { code: '+60', label: 'Malaysia' },
  { code: '+92', label: 'Pakistan' },
]

type Errors = Partial<Record<'name' | 'signedUp' | 'phone' | 'location', string>>

const fieldClass =
  'block w-full rounded-lg border border-input bg-white px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 aria-[invalid=true]:border-destructive'

function markDismissed() {
  try {
    sessionStorage.setItem(SESSION_KEY, '1')
  } catch {}
}

function wasDismissed() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === '1'
  } catch {
    return false
  }
}

export function LeadPopup() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null)
  const destination = contact.whatsapp[0]

  const show = useCallback(() => {
    const dialog = dialogRef.current
    if (!dialog || dialog.open) return
    dialog.showModal()
    setOpen(true)
  }, [])

  const close = useCallback(() => {
    dialogRef.current?.close()
  }, [])

  useEffect(() => {
    const onManualOpen = () => show()
    window.addEventListener(OPEN_LEAD_POPUP_EVENT, onManualOpen)
    if (wasDismissed()) {
      return () => window.removeEventListener(OPEN_LEAD_POPUP_EVENT, onManualOpen)
    }

    const autoOpen = () => {
      cleanupAuto()
      if (!wasDismissed()) show()
    }
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (max > 0 && window.scrollY / max >= AUTO_OPEN_SCROLL_RATIO) autoOpen()
    }
    const timer = window.setTimeout(autoOpen, AUTO_OPEN_DELAY_MS)
    window.addEventListener('scroll', onScroll, { passive: true })
    function cleanupAuto() {
      window.clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
    }

    return () => {
      cleanupAuto()
      window.removeEventListener(OPEN_LEAD_POPUP_EVENT, onManualOpen)
    }
  }, [show])

  function handleDialogClose() {
    setOpen(false)
    setSubmittedUrl(null)
    setErrors({})
    markDismissed()
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const signedUp = String(data.get('signedUp') ?? '')
    const countryCode = String(data.get('countryCode') ?? '')
    const phoneRaw = String(data.get('phone') ?? '').trim()
    const phoneDigits = phoneRaw.replace(/\D/g, '')
    const location = String(data.get('location') ?? '').trim()

    const nextErrors: Errors = {}
    if (name.length < 2) nextErrors.name = 'Please enter your full name.'
    if (signedUp !== 'Yes' && signedUp !== 'No') nextErrors.signedUp = 'Please choose Yes or No.'
    if (phoneDigits.length < 6 || phoneDigits.length > 15 || /[^\d\s()-]/.test(phoneRaw)) {
      nextErrors.phone = 'Please enter a valid phone number.'
    }
    if (location.length < 2) nextErrors.location = 'Please enter your city, state or country.'

    setErrors(nextErrors)
    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) {
      const el = e.currentTarget.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
      el?.focus()
      return
    }

    const message = [
      'Hi Ecstasy Growth, I would like to get started with GPRS (Global Product Research).',
      `Full name: ${name}`,
      `Signed up with Ecstasy Growth: ${signedUp}`,
      `Phone: ${countryCode} ${phoneDigits}`,
      `Location: ${location}`,
    ].join('\n')
    const url = `${destination.href}?text=${encodeURIComponent(message)}`

    window.open(url, '_blank', 'noopener,noreferrer')
    markDismissed()
    setSubmittedUrl(url)
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={handleDialogClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
      aria-labelledby="lead-popup-title"
      aria-describedby="lead-popup-description"
      className={cn(
        'm-auto w-[calc(100%-2rem)] max-w-md overflow-visible bg-transparent p-0 backdrop:bg-ink/40 backdrop:backdrop-blur-[2px]',
        open && 'animate-in fade-in zoom-in-95 duration-300',
      )}
    >
      <div className="relative max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl bg-white p-6 text-foreground shadow-2xl shadow-ink/20 sm:p-8">
        <button
          type="button"
          onClick={close}
          className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="size-5" aria-hidden="true" />
          <span className="sr-only">Close</span>
        </button>

        {submittedUrl ? (
          <div className="py-4 text-center" role="status">
            <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CheckCircle2 className="size-7" aria-hidden="true" />
            </span>
            <h2 id="lead-popup-title" className="mt-5 text-2xl font-semibold tracking-tight">
              Thank you, we have your details
            </h2>
            <p id="lead-popup-description" className="mt-3 text-sm leading-relaxed text-muted-foreground">
              WhatsApp should now be open with your enquiry ready to send. Just press send and our team will be in
              touch about your product research.
            </p>
            <a
              href={submittedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-ink"
            >
              <WhatsAppIcon className="size-4" />
              Open WhatsApp again
            </a>
            <button
              type="button"
              onClick={close}
              className="mt-3 block w-full text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              Continue browsing
            </button>
          </div>
        ) : (
          <>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">GPRS by Ecstasy Growth</p>
            <h2 id="lead-popup-title" className="mt-3 pr-8 text-2xl font-semibold leading-tight tracking-tight sm:text-[1.75rem]">
              Find Your Next Winning Product
            </h2>
            <p id="lead-popup-description" className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {
                "Discover promising products, explore market opportunities and get research tailored to your ecommerce business. Let's find the right opportunities for your store."
              }
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
              <div>
                <label htmlFor="lead-name" className="mb-1.5 block text-sm font-medium">
                  Full Name
                </label>
                <input
                  id="lead-name"
                  name="name"
                  autoComplete="name"
                  placeholder="Jane Smith"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'lead-name-error' : undefined}
                  className={fieldClass}
                />
                {errors.name && (
                  <p id="lead-name-error" className="mt-1.5 text-xs text-destructive">
                    {errors.name}
                  </p>
                )}
              </div>

              <fieldset aria-describedby={errors.signedUp ? 'lead-signed-error' : undefined}>
                <legend className="mb-1.5 text-sm font-medium">Have you signed up with Ecstasy Growth?</legend>
                <div className="grid grid-cols-2 gap-2">
                  {['Yes', 'No'].map((option) => (
                    <label
                      key={option}
                      className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-input px-3 py-2.5 text-sm font-medium transition-colors hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5 has-[:checked]:text-primary has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary/30"
                    >
                      <input type="radio" name="signedUp" value={option} className="sr-only" />
                      {option}
                    </label>
                  ))}
                </div>
                {errors.signedUp && (
                  <p id="lead-signed-error" className="mt-1.5 text-xs text-destructive">
                    {errors.signedUp}
                  </p>
                )}
              </fieldset>

              <div>
                <label htmlFor="lead-phone" className="mb-1.5 block text-sm font-medium">
                  Phone Number
                </label>
                <div className="flex gap-2">
                  <label htmlFor="lead-country" className="sr-only">
                    Country code
                  </label>
                  <select
                    id="lead-country"
                    name="countryCode"
                    defaultValue="+44"
                    className={cn(fieldClass, 'w-28 shrink-0 pr-2')}
                  >
                    {countryCodes.map((c) => (
                      <option key={`${c.code}-${c.label}`} value={c.code}>
                        {`${c.code} ${c.label}`}
                      </option>
                    ))}
                  </select>
                  <input
                    id="lead-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel-national"
                    placeholder="7123 456789"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? 'lead-phone-error' : undefined}
                    className={fieldClass}
                  />
                </div>
                {errors.phone && (
                  <p id="lead-phone-error" className="mt-1.5 text-xs text-destructive">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="lead-location" className="mb-1.5 block text-sm font-medium">
                  Location
                </label>
                <input
                  id="lead-location"
                  name="location"
                  autoComplete="address-level2"
                  placeholder="City, State or Country"
                  aria-invalid={!!errors.location}
                  aria-describedby={errors.location ? 'lead-location-error' : undefined}
                  className={fieldClass}
                />
                {errors.location && (
                  <p id="lead-location-error" className="mt-1.5 text-xs text-destructive">
                    {errors.location}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-colors hover:bg-ink"
              >
                Get Started With GPRS
                <WhatsAppIcon className="size-4.5" />
              </button>
              <p className="text-center text-xs leading-relaxed text-muted-foreground">
                Your details will be used to help our team contact you about your product research enquiry.
              </p>
            </form>
          </>
        )}
      </div>
    </dialog>
  )
}
