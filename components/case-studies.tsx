'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const cases = [
  {
    id: 'dropshipping',
    tab: 'Dropshipping Store',
    headline: '+21k%',
    metric: 'Revenue growth',
    before: '$0',
    after: '$21K',
    unit: 'monthly revenue',
    timeframe: '90 days',
    image: '/images/case-dropshipping.png',
    alt: 'Modern tech gadgets styled on a cream surface against a pink backdrop',
    summary: 'From zero sales to a profitable gadget brand.',
    challenge: 'A brand-new store with no sales, generic listings and ad spend burning with no return.',
    actions: [
      'Rebuilt product pages with benefit-led copy & social proof',
      'Launched creative-tested Meta & TikTok funnels',
      'Added bundles and post-purchase upsells',
    ],
  },
  {
    id: 'etsy',
    tab: 'Etsy Shop',
    headline: '+650%',
    metric: 'Organic traffic',
    before: '2.5K',
    after: '18.75K',
    unit: 'monthly visits',
    timeframe: '4 months',
    image: '/images/case-etsy.png',
    alt: 'Handcrafted gold jewelry and engraved gifts on linen with kraft packaging',
    summary: 'A jewelry shop that finally got found.',
    challenge: 'Beautiful products buried on page 9 of Etsy search with low click-through thumbnails.',
    actions: [
      'Full keyword research across 140 listings',
      'Re-shot thumbnails for higher click-through',
      'Optimized Etsy Ads with tight budget controls',
    ],
  },
  {
    id: 'handmade',
    tab: 'Handmade Brand',
    headline: '+8.3k%',
    metric: 'Sales growth',
    before: '$500',
    after: '$42K',
    unit: 'monthly sales',
    timeframe: '6 months',
    image: '/images/case-handmade.png',
    alt: 'Artisan candles in amber jars and ceramic vessels on a cream plinth',
    summary: 'An artisan candle maker turned DTC brand.',
    challenge: 'Strong craft, but no brand story, no email list and sales relying on local markets.',
    actions: [
      'Built a Shopify store and brand identity',
      'Ran influencer seeding and UGC campaigns',
      'Launched Klaviyo flows driving 34% of revenue',
    ],
  },
]

export function CaseStudies() {
  const [active, setActive] = useState(0)
  const c = cases[active]

  return (
    <section id="results" className="scroll-mt-20 bg-muted py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Case studies"
            title={
              <>
                Real stores. <span className="font-serif font-normal italic text-primary">Real</span> results.
              </>
            }
            description="A look inside how we took three very different businesses from stuck to scaling."
          />

          <div role="tablist" aria-label="Case studies" className="flex flex-wrap gap-2">
            {cases.map((item, i) => (
              <button
                key={item.id}
                role="tab"
                type="button"
                id={`tab-${item.id}`}
                aria-selected={active === i}
                aria-controls={`panel-${item.id}`}
                onClick={() => setActive(i)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active === i ? 'bg-foreground text-background' : 'border border-border bg-card hover:bg-background'
                }`}
              >
                {item.tab}
              </button>
            ))}
          </div>
        </div>

        <div
          role="tabpanel"
          id={`panel-${c.id}`}
          aria-labelledby={`tab-${c.id}`}
          className="mt-12 grid overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-2"
        >
          <div className="relative aspect-[4/3] lg:aspect-auto">
            <Image src={c.image || '/placeholder.svg'} alt={c.alt} fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
            <div className="absolute left-5 top-5 rounded-full bg-background/90 px-3 py-1.5 text-sm font-medium backdrop-blur">
              {'Results in '}
              {c.timeframe}
            </div>
          </div>

          <div className="flex flex-col p-8 sm:p-10">
            <p className="text-sm font-medium text-muted-foreground">{c.tab}</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">{c.summary}</h3>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-6xl font-semibold tracking-tight text-primary sm:text-7xl">{c.headline}</span>
              <span className="text-lg text-muted-foreground">{c.metric}</span>
            </div>

            <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-4 rounded-2xl bg-muted p-5">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Before</p>
                <p className="mt-1 text-2xl font-semibold">{c.before}</p>
              </div>
              <ArrowRight className="size-5 text-primary" aria-hidden="true" />
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">After</p>
                <p className="mt-1 text-2xl font-semibold">{c.after}</p>
              </div>
              <p className="col-span-3 text-xs text-muted-foreground">{c.unit}</p>
            </div>

            <div className="mt-6">
              <h4 className="text-sm font-semibold">The challenge</h4>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.challenge}</p>
            </div>
            <div className="mt-5">
              <h4 className="text-sm font-semibold">What we did</h4>
              <ul className="mt-2 flex flex-col gap-2">
                {c.actions.map((a) => (
                  <li key={a} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
