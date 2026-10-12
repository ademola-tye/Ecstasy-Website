'use client'

import { useState, type FormEvent } from 'react'
import { Mail, MessageCircle } from 'lucide-react'
import { contact } from '@/lib/site'

const platforms = ['Dropshipping store', 'Etsy shop', 'Print on demand', 'Handmade brand', 'Other']
const revenues = ['Just starting', 'Under $5K per month', '$5K to $20K per month', '$20K to $50K per month', '$50K+ per month']

const fieldClass =
  'mt-2 block w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20'

export function ContactForm() {
  const [channel, setChannel] = useState<'whatsapp' | 'email'>('whatsapp')
  const [whatsappIndex, setWhatsappIndex] = useState(0)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const lines = [
      `Hi Ecstasy, I would like a free store audit.`,
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Store or shop link: ${data.get('store') || 'Not provided'}`,
      `Business type: ${data.get('platform')}`,
      `Monthly revenue: ${data.get('revenue')}`,
      `Goals: ${data.get('message') || 'Not provided'}`,
    ]
    const text = lines.join('\n')

    if (channel === 'whatsapp') {
      const w = contact.whatsapp[whatsappIndex]
      window.open(`${w.href}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
    } else {
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent('Free Store Audit Request')}&body=${encodeURIComponent(text)}`
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-6 sm:p-8">
      <h2 className="text-2xl font-semibold tracking-tight">Request your free audit</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Fill this in and send it straight to us on WhatsApp or email. We reply within a few hours.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">
          Full name
          <input name="name" required autoComplete="name" className={fieldClass} placeholder="Jane Smith" />
        </label>
        <label className="text-sm font-medium">
          Email
          <input name="email" type="email" required autoComplete="email" className={fieldClass} placeholder="jane@yourstore.com" />
        </label>
        <label className="text-sm font-medium sm:col-span-2">
          Store or shop link
          <input name="store" type="text" className={fieldClass} placeholder="etsy.com/shop/yourshop" />
        </label>
        <label className="text-sm font-medium">
          Business type
          <select name="platform" required defaultValue="" className={fieldClass}>
            <option value="" disabled>
              Select one
            </option>
            {platforms.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium">
          Monthly revenue
          <select name="revenue" required defaultValue="" className={fieldClass}>
            <option value="" disabled>
              Select one
            </option>
            {revenues.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium sm:col-span-2">
          What would you like to achieve?
          <textarea name="message" rows={4} className={fieldClass} placeholder="Tell us about your goals for the next 90 days" />
        </label>
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-medium">Send via</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {(['whatsapp', 'email'] as const).map((c) => (
            <label
              key={c}
              className={`flex cursor-pointer items-center gap-3 rounded-md border px-4 py-3 text-sm font-medium transition-colors ${
                channel === c ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted'
              }`}
            >
              <input
                type="radio"
                name="channel"
                value={c}
                checked={channel === c}
                onChange={() => setChannel(c)}
                className="accent-primary"
              />
              {c === 'whatsapp' ? <MessageCircle className="size-4 text-primary" aria-hidden="true" /> : <Mail className="size-4 text-primary" aria-hidden="true" />}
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
        className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-6 font-medium text-primary-foreground transition-colors hover:bg-ink"
      >
        {channel === 'whatsapp' ? 'Send on WhatsApp' : 'Send by email'}
      </button>
    </form>
  )
}
