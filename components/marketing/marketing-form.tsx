'use client'

import { useState, type FormEvent } from 'react'
import { Check, Mail } from 'lucide-react'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { contact } from '@/lib/site'
import { marketingServiceOptions } from '@/lib/marketing'
import { countryCodes, DEFAULT_COUNTRY_ISO, findCountry } from '@/lib/country-codes'
import { cn } from '@/lib/utils'

const budgets = ['Not sure yet', 'Under $500', '$500 to $1,500', '$1,500 to $5,000', '$5,000+']

const fieldClass =
  'mt-2 block w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20'

export function MarketingForm({ defaultService }: { defaultService?: string }) {
  const [channel, setChannel] = useState<'whatsapp' | 'email'>('whatsapp')
  const [whatsappIndex, setWhatsappIndex] = useState(0)
  const [selected, setSelected] = useState<string[]>(defaultService ? [defaultService] : [])
  const [serviceError, setServiceError] = useState(false)
  const [sentVia, setSentVia] = useState<string | null>(null)

  function toggle(name: string) {
    setServiceError(false)
    setSelected((prev) => (prev.includes(name) ? prev.filter((s) => s !== name) : [...prev, name]))
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (selected.length === 0) {
      setServiceError(true)
      document.getElementById('mkt-services')?.focus()
      return
    }
    const data = new FormData(e.currentTarget)
    const country = findCountry(String(data.get('countryCode') ?? ''))
    const phone = String(data.get('phone') ?? '').replace(/[^\d]/g, '')
    const text = [
      'Hi Ecstasy Growth, I would like a marketing consultation.',
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Phone: ${country?.dial ?? ''} ${phone}${country ? ` (${country.name})` : ''}`,
      `Business name: ${data.get('business')}`,
      `Website: ${data.get('website') || 'Not provided'}`,
      `Services required: ${selected.join(', ')}`,
      `Monthly marketing budget: ${data.get('budget') || 'Not provided'}`,
      `Goals: ${data.get('goals')}`,
    ].join('\n')

    if (channel === 'whatsapp') {
      const w = contact.whatsapp[whatsappIndex]
      window.open(`${w.href}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
      setSentVia('WhatsApp')
    } else {
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent('Marketing Consultation Request')}&body=${encodeURIComponent(text)}`
      setSentVia('your email app')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-6 shadow-xl shadow-ink/5 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">
          Full Name
          <input name="name" required minLength={2} autoComplete="name" className={fieldClass} placeholder="Jane Smith" />
        </label>
        <label className="text-sm font-medium">
          Email Address
          <input name="email" type="email" required autoComplete="email" className={fieldClass} placeholder="jane@business.com" />
        </label>
        <div className="text-sm font-medium sm:col-span-2">
          <label htmlFor="mkt-phone">Phone Number</label>
          <div className="flex gap-2">
            <label htmlFor="mkt-country" className="sr-only">
              Country code
            </label>
            <select id="mkt-country" name="countryCode" defaultValue={DEFAULT_COUNTRY_ISO} className={cn(fieldClass, 'w-36 shrink-0')}>
              {countryCodes.map((c) => (
                <option key={c.iso} value={c.iso}>
                  {`${c.dial} ${c.name}`}
                </option>
              ))}
            </select>
            <input
              id="mkt-phone"
              name="phone"
              type="tel"
              required
              inputMode="tel"
              autoComplete="tel-national"
              pattern="[\d\s()\-]{6,20}"
              className={fieldClass}
              placeholder="7123 456789"
            />
          </div>
        </div>
        <label className="text-sm font-medium">
          Business Name
          <input name="business" required autoComplete="organization" className={fieldClass} placeholder="Your business" />
        </label>
        <label className="text-sm font-medium">
          Website URL <span className="font-normal text-muted-foreground">(optional)</span>
          <input name="website" type="text" inputMode="url" className={fieldClass} placeholder="yourbusiness.com" />
        </label>

        <fieldset
          id="mkt-services"
          tabIndex={-1}
          aria-describedby={serviceError ? 'mkt-services-error' : undefined}
          className="sm:col-span-2 outline-none"
        >
          <legend className="text-sm font-medium">
            Marketing Service Required <span className="font-normal text-muted-foreground">(select all that apply)</span>
          </legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {marketingServiceOptions.map((name) => {
              const checked = selected.includes(name)
              return (
                <label
                  key={name}
                  className={cn(
                    'flex cursor-pointer items-start gap-3 rounded-md border px-3.5 py-3 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary/30',
                    checked ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted',
                  )}
                >
                  <input type="checkbox" checked={checked} onChange={() => toggle(name)} className="sr-only" />
                  <span
                    aria-hidden="true"
                    className={cn(
                      'mt-0.5 flex size-4 shrink-0 items-center justify-center rounded border',
                      checked ? 'border-primary bg-primary text-primary-foreground' : 'border-input bg-background',
                    )}
                  >
                    {checked && <Check className="size-3" />}
                  </span>
                  {name}
                </label>
              )
            })}
          </div>
          {serviceError && (
            <p id="mkt-services-error" className="mt-2 text-xs text-destructive">
              Please select at least one service.
            </p>
          )}
        </fieldset>

        <label className="text-sm font-medium sm:col-span-2">
          Monthly Marketing Budget <span className="font-normal text-muted-foreground">(optional)</span>
          <select name="budget" defaultValue="" className={fieldClass}>
            <option value="">Prefer not to say</option>
            {budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium sm:col-span-2">
          Tell Us About Your Goals
          <textarea
            name="goals"
            required
            rows={4}
            className={fieldClass}
            placeholder="What would you like your marketing to achieve over the next few months?"
          />
        </label>
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-medium">Send via</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {(['whatsapp', 'email'] as const).map((c) => (
            <label
              key={c}
              className={cn(
                'flex cursor-pointer items-center gap-3 rounded-md border px-4 py-3 text-sm font-medium transition-colors',
                channel === c ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted',
              )}
            >
              <input
                type="radio"
                name="channel"
                value={c}
                checked={channel === c}
                onChange={() => setChannel(c)}
                className="accent-primary"
              />
              {c === 'whatsapp' ? (
                <WhatsAppIcon className="size-4 text-primary" />
              ) : (
                <Mail className="size-4 text-primary" aria-hidden="true" />
              )}
              {c === 'whatsapp' ? 'WhatsApp' : 'Email'}
            </label>
          ))}
        </div>
      </fieldset>

      {channel === 'whatsapp' && (
        <label className="mt-5 block text-sm font-medium">
          WhatsApp line
          <select value={whatsappIndex} onChange={(e) => setWhatsappIndex(Number(e.target.value))} className={fieldClass}>
            {contact.whatsapp.map((w, i) => (
              <option key={w.number} value={i}>
                {`${w.region}: ${w.display}`}
              </option>
            ))}
          </select>
        </label>
      )}

      <button
        type="submit"
        className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-ink"
      >
        Request Marketing Consultation
      </button>
      <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground" role="status">
        {sentVia
          ? `Your enquiry has been prepared in ${sentVia}. Please press send there to deliver it to our team.`
          : `Your enquiry opens in WhatsApp or your email app, ready for you to send to ${contact.email}.`}
      </p>
    </form>
  )
}
