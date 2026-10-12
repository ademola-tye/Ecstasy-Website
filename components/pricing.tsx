import { Check } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const plans = [
  {
    name: 'Launch',
    price: '$799',
    description: 'For new stores ready to get their first consistent sales.',
    features: [
      'Full store & listing audit',
      'SEO for up to 25 products',
      '1 paid ad channel',
      'Monthly performance report',
      'Email support',
    ],
  },
  {
    name: 'Growth',
    price: '$1,799',
    description: 'For stores ready to scale revenue across multiple channels.',
    features: [
      'Everything in Launch',
      'Up to 3 paid ad channels',
      'Conversion rate optimization',
      'Klaviyo email & SMS flows',
      '8 ad creatives per month',
      'Bi-weekly strategy calls',
    ],
    featured: true,
  },
  {
    name: 'Scale',
    price: 'Custom',
    description: 'For established brands that want a full growth team.',
    features: [
      'Everything in Growth',
      'Dedicated growth strategist',
      'Unlimited creative production',
      'Influencer & UGC program',
      'Custom analytics dashboard',
      'Priority Slack support',
    ],
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Pricing"
          title="Simple plans. No long-term contracts."
          description="Pick the plan that fits your stage. Upgrade, downgrade or cancel any month."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {plans.map((p) => (
            <article
              key={p.name}
              className={`relative flex flex-col rounded-3xl border p-8 ${
                p.featured ? 'border-primary bg-card shadow-[0_30px_80px_-40px] shadow-primary/60' : 'border-border bg-card'
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
              <p className="mt-6 flex items-baseline gap-1">
                <span className="text-5xl font-semibold tracking-tight">{p.price}</span>
                {p.price !== 'Custom' && <span className="text-muted-foreground">/month</span>}
              </p>
              <ul className="mt-8 flex flex-1 flex-col gap-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`mt-8 inline-flex h-12 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                  p.featured
                    ? 'bg-primary text-primary-foreground hover:bg-foreground'
                    : 'bg-foreground text-background hover:bg-primary'
                }`}
              >
                {p.price === 'Custom' ? 'Talk to us' : `Start with ${p.name}`}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
