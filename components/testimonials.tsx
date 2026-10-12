import { Star } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Dropshipping store owner',
    initials: 'SJ',
    result: '+320% revenue',
    quote:
      'Ecstasy took us from struggling to scaling. The weekly creative testing and the profit reporting changed how I run the whole business.',
  },
  {
    name: 'Marcus Chen',
    role: 'Etsy shop owner',
    initials: 'MC',
    result: 'Page one rankings',
    quote:
      'I was buried in Etsy search for two years. Within 60 days my best listings were on page one and orders became a daily thing.',
  },
  {
    name: 'Priya Nair',
    role: 'Print on demand founder',
    initials: 'PN',
    result: '+271% in 30 days',
    quote:
      'They cut my catalogue in half and sales tripled. Their designers understand what actually sells, not just what looks nice.',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Handmade brand founder',
    initials: 'ER',
    result: '$9.4K per month',
    quote:
      'They understood my craft and turned it into a real brand. The email flows now bring in a third of my revenue.',
  },
]

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="bg-muted py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="testimonials-title">
          <SectionHeading
            eyebrow="Testimonials"
            title="Trusted by founders across every model"
            description="From first time dropshippers to established Etsy sellers, here is what our clients say."
          />
        </div>
        <ul className="mt-14 grid gap-5 md:grid-cols-2">
          {testimonials.map((t) => (
            <li key={t.name}>
              <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-8">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-4 fill-primary text-primary" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">{t.result}</span>
                </div>
                <blockquote className="mt-6 flex-1 text-pretty text-lg leading-relaxed">{`"${t.quote}"`}</blockquote>
                <figcaption className="mt-8 flex items-center gap-3 border-t border-border pt-6">
                  <span className="flex size-11 items-center justify-center rounded-full bg-ink text-sm font-semibold text-ink-foreground">
                    {t.initials}
                  </span>
                  <span>
                    <span className="block font-semibold">{t.name}</span>
                    <span className="block text-sm text-muted-foreground">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
