'use client'

import { useState } from 'react'
import { Star, Quote } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Dropshipping Store Owner',
    company: 'TechDrops Co.',
    initials: 'SJ',
    result: '+320% revenue',
    quote:
      'Ecstasy transformed our business from struggling to scaling fast. Their data-driven approach and continuous optimization resulted in 320% revenue growth in just 6 months.',
  },
  {
    name: 'Marcus Chen',
    role: 'Etsy Shop Owner',
    company: 'Artisan Creations',
    initials: 'MC',
    result: '+650% traffic',
    quote:
      'I was buried in Etsy search for two years. Within four months of working with Ecstasy, my listings hit page one and orders became a daily thing instead of a weekly surprise.',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Handmade Brand Founder',
    company: 'Craft & Co.',
    initials: 'ER',
    result: '$42K / month',
    quote:
      'They understood my craft and turned it into a real brand. The email flows alone now bring in a third of my revenue, and I finally have time to actually make things.',
  },
]

export function Testimonials() {
  const [active, setActive] = useState(0)
  const t = testimonials[active]

  return (
    <section aria-labelledby="testimonials-heading" className="bg-muted py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="testimonials-heading">
          <SectionHeading
            align="center"
            eyebrow="Testimonials"
            title={
              <>
                Founders in a state of <span className="font-serif font-normal italic text-primary">ecstasy</span>
              </>
            }
          />
        </div>

        <figure className="relative mx-auto mt-14 max-w-4xl rounded-3xl border border-border bg-card p-8 sm:p-12">
          <Quote className="size-10 text-primary/20" aria-hidden="true" />
          <div className="mt-4 flex gap-0.5" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-4 fill-primary text-primary" aria-hidden="true" />
            ))}
          </div>
          <blockquote aria-live="polite" className="mt-5 text-pretty text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
            {`"${t.quote}"`}
          </blockquote>
          <figcaption className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background">
                {t.initials}
              </span>
              <div>
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-muted-foreground">
                  {t.role} · {t.company}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-accent px-3 py-1.5 text-sm font-semibold text-accent-foreground">{t.result}</span>
          </figcaption>
        </figure>

        <div className="mx-auto mt-5 grid max-w-4xl gap-3 sm:grid-cols-3">
          {testimonials.map((item, i) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              className={`rounded-2xl border p-4 text-left transition-colors ${
                active === i ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card hover:bg-background'
              }`}
            >
              <p className="font-semibold">{item.name}</p>
              <p className={`text-sm ${active === i ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                {item.company}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
