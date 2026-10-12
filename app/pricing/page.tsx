import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { Pricing } from '@/components/pricing'
import { Faq } from '@/components/faq'
import { FinalCta } from '@/components/final-cta'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Simple month to month plans for dropshipping, Etsy, print on demand and handmade brands.',
}

const addOns = [
  { name: 'Etsy SEO sprint', price: '$349', text: 'Keyword research and rewrites for up to 25 listings, delivered in 14 days.' },
  { name: 'POD design pack', price: '$299', text: '20 trademark screened designs with lifestyle mockups for your niche.' },
  { name: 'Q4 campaign build', price: '$599', text: 'Holiday offers, BFCM ads, email calendar and seasonal listings set up.' },
]

export default function PricingPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Pricing' }]}
        eyebrow="Pricing"
        title="Simple plans. No long contracts."
        description="Month to month, cancel with 30 days notice. Ad spend is paid directly to the platforms, so you always own your accounts and data."
      />
      <Pricing showHeading={false} />

      <section className="bg-muted py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight">One off add ons</h2>
          <p className="mt-2 text-muted-foreground">Need something specific? Add it to any plan, or buy it on its own.</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {addOns.map((a) => (
              <li key={a.name} className="rounded-2xl border border-border bg-card p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-semibold">{a.name}</h3>
                  <span className="font-display text-xl font-semibold text-primary">{a.price}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Faq />
      <FinalCta />
    </>
  )
}
