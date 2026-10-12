import { Plus } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const faqs = [
  {
    q: 'How long before I see results?',
    a: 'Most clients see initial improvements within 30 days. Significant growth typically happens over 3–6 months as we optimize campaigns and build momentum. You get detailed monthly reports so you can track progress every step of the way.',
  },
  {
    q: 'Do you work with brand-new stores?',
    a: 'Yes. Our Launch plan is designed for new stores. We start with an audit and foundational fixes so your ad spend is not wasted on a store that is not ready to convert.',
  },
  {
    q: 'Which platforms do you support?',
    a: 'We specialise in Shopify, Etsy and WooCommerce, and run ads across Meta, TikTok, Google and Pinterest. We also handle email and SMS through Klaviyo.',
  },
  {
    q: 'Is there a long-term contract?',
    a: 'No. All plans are month-to-month. We earn your business every month by delivering results, and you can cancel with 30 days notice.',
  },
  {
    q: 'Is ad spend included in the price?',
    a: 'No. Plan fees cover strategy, management and creative. Ad spend is paid directly to the ad platforms so you always own your accounts and data.',
  },
  {
    q: 'What happens on the free store audit call?',
    a: 'We review your store, listings, traffic and ads live, highlight the biggest revenue opportunities and share a short action plan you can use whether or not you work with us.',
  },
]

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-border py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions, answered"
            description="Still unsure? Book a free audit and ask us anything — no pressure, no hard sell."
          />
        </div>
        <div className="divide-y divide-border border-y border-border lg:col-span-7">
          {faqs.map((f) => (
            <details key={f.q} className="group py-2">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border transition-transform group-open:rotate-45 group-open:border-primary group-open:bg-primary group-open:text-primary-foreground">
                  <Plus className="size-4" aria-hidden="true" />
                </span>
              </summary>
              <p className="pb-5 pr-14 leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
