import Link from 'next/link'
import { Check } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const plans = [
  {
    name: 'Launch',
    price: '$799',
    period: 'per month',
    description: 'For new stores, Etsy shops and POD brands building their foundation.',
    features: [
      'Full store or shop audit',
      '30 day foundation plan',
      'One core channel managed',
      'Listing or product page optimisation',
      'Up to 10 ad creatives or POD designs per month',
      'Monthly report and strategy call',
    ],
  },
  {
    name: 'Growth',
    price: '$1,799',
    period: 'per month',
    description: 'For established sellers ready to scale across channels.',
    features: [
      'Everything in Launch',
      'Complete 30, 60 and 90 day roadmap',
      'Up to three channels managed',
      'Up to 30 ad creatives or POD designs per month',
      'Klaviyo email and SMS flows',
      'Q4 and seasonal campaign planning',
      'Weekly reporting and fortnightly calls',
    ],
    featured: true,
  },
  {
    name: 'Scale',
    price: 'Custom',
    period: 'tailored pricing',
    description: 'For brands doing $50K or more per month that need a full growth team.',
    features: [
      'Everything in Growth',
      'Dedicated senior strategist',
      'Unlimited channels and marketplaces',
      'Private label and wholesale strategy',
      'Custom profit dashboards',
      'Priority WhatsApp support',
    ],
  },
]

export function Pricing({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section id="pricing" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <SectionHeading
            eyebrow="Pricing"
            title="Simple plans. No long contracts."
            description="Month to month, cancel with 30 days notice. Ad spend is paid directly to the platforms, so you always own your accounts."
          />
        )}

        <ul className={`grid gap-5 lg:grid-cols-3 ${showHeading ? 'mt-14' : ''}`}>
          {plans.map((p) => (
            <li
              key={p.name}
              className={`relative flex flex-col rounded-2xl border p-8 ${
                p.featured ? 'border-ink bg-ink text-ink-foreground' : 'border-border bg-card'
              }`}
            >
              {p.featured && (
                <span className="absolute right-6 top-6 rounded-md bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
                  Most popular
                </span>
              )}
              <h3 className="text-xl font-semibold">{p.name}</h3>
              <p className={`mt-2 text-sm leading-relaxed ${p.featured ? 'text-ink-foreground/70' : 'text-muted-foreground'}`}>
                {p.description}
              </p>
              <p className="mt-8 flex items-baseline gap-2">
                <span className="font-display text-5xl font-semibold tracking-tight">{p.price}</span>
                <span className={`text-sm ${p.featured ? 'text-ink-foreground/60' : 'text-muted-foreground'}`}>{p.period}</span>
              </p>
              <ul className={`mt-8 flex flex-1 flex-col gap-3 border-t pt-8 ${p.featured ? 'border-ink-foreground/15' : 'border-border'}`}>
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check className={`mt-0.5 size-4 shrink-0 ${p.featured ? 'text-accent' : 'text-primary'}`} aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={`mt-10 inline-flex h-12 items-center justify-center rounded-md font-medium transition-colors ${
                  p.featured ? 'bg-primary text-primary-foreground hover:bg-white hover:text-ink' : 'border border-border hover:bg-muted'
                }`}
              >
                {p.price === 'Custom' ? 'Talk to us' : `Start with ${p.name}`}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
