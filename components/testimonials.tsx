import { Quote } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="bg-muted py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="testimonials-title"><SectionHeading eyebrow="Client feedback" title="Testimonials" description="We only publish feedback from real clients with their permission." /></div>
        <div className="mt-12 rounded-2xl border border-border bg-card p-8 sm:p-12">
          <Quote className="size-6 text-primary" aria-hidden="true" />
          <h3 className="mt-5 font-display text-xl font-semibold">A space for genuine client voices</h3>
          <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">Client testimonials will appear here once approved for publication. We don&apos;t use fabricated names, quotes, ratings, or results.</p>
        </div>
      </div>
    </section>
  )
}
