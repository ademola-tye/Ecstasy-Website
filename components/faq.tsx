import { Plus } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import type { Faq as FaqItem } from '@/lib/services'

export const generalFaqs: FaqItem[] = [
  {
    q: 'How long before I see results?',
    a: 'Most clients see early improvements within the first 30 days. Momentum builds between day 31 and 60, and by day 90 we are scaling what works. You get a written plan for each stage, so you always know what is coming next.',
  },
  {
    q: 'Do you work with brand new stores and shops?',
    a: 'Yes. Our Launch plan is built for new stores, new Etsy shops and new print on demand brands. We start with the foundations so your ad spend is not wasted.',
  },
  {
    q: 'Which platforms do you support?',
    a: 'Shopify, Etsy, Amazon Merch, TikTok Shop and WooCommerce, plus POD partners like Printify, Printful and Gelato. We run ads on Meta, TikTok, Google and Pinterest, and email and SMS through Klaviyo.',
  },
  {
    q: 'Is there a long term contract?',
    a: 'No. Every plan is month to month with 30 days notice. We earn your business by delivering results.',
  },
  {
    q: 'Is ad spend included in the price?',
    a: 'No. Plan fees cover strategy, management and creative. Ad spend goes directly to the ad platforms so you always own your accounts and data.',
  },
  {
    q: 'How do I get in touch quickly?',
    a: 'Message us on WhatsApp at +44 7848 487473 (UK) or +1 249 209 3831 (North America), or email info@ecstasygrowth.com. We usually reply within a few hours.',
  },
]

export const homeFaqs: FaqItem[] = [
  {
    q: 'What is Ecstasy Growth?',
    a: 'Ecstasy Growth is an ecommerce research and growth company. We help aspiring and established ecommerce entrepreneurs identify promising product opportunities through research, market insights and strategic guidance, so they can make more informed decisions before investing time and money.',
  },
  {
    q: 'What does GPRS stand for?',
    a: 'GPRS stands for Global Product Research. It is our structured approach to exploring product and market opportunities for ecommerce businesses.',
  },
  {
    q: 'How does Global Product Research work?',
    a: 'You start by telling us about your business, goals and interests. We then learn about your business stage, preferred market and research needs, and help you explore areas such as product demand, emerging opportunities, niche and competitor research, positioning and sourcing considerations. You can then use those insights to decide on your next steps.',
  },
  {
    q: 'Can beginners use GPRS?',
    a: 'Yes. GPRS is designed to be beginner friendly. If you are new to ecommerce, we explain the concepts in plain language and help you understand your options before you commit to a product.',
  },
  {
    q: 'Do I need an existing Shopify store?',
    a: 'No. You can come to us before you have a store at all, while you are still exploring ideas. We also work with existing Shopify store owners and other online sellers who are looking for new product opportunities.',
  },
  {
    q: 'How do I get started?',
    a: 'Click "Get Started With GPRS" anywhere on the site and fill in the short form. Your details are sent to our team on WhatsApp so we can contact you about your enquiry. You can also email or message us directly.',
  },
  {
    q: 'Can I get product research tailored to my niche?',
    a: 'Yes. Research is shaped around your chosen niche, market and goals. Tell us what you are interested in when you get in touch and we will take it into account.',
  },
  {
    q: 'How can I contact the Ecstasy Growth team?',
    a: 'Email us at info@ecstasygrowth.com or message us on WhatsApp at +44 7848 487473 (UK) or +1 249 209 3831 (North America). You can also use the form on our contact page.',
  },
]

export function Faq({
  items = generalFaqs,
  title = 'Questions, answered',
  description = 'Still unsure? Book a free audit and ask us anything. No pressure and no hard sell.',
}: {
  items?: FaqItem[]
  title?: string
  description?: string
}) {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-border py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="FAQ" title={title} description={description} />
        </div>
        <div className="divide-y divide-border border-y border-border lg:col-span-7">
          {items.map((f) => (
            <details key={f.q} className="group py-2">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border transition-transform group-open:rotate-45 group-open:border-primary group-open:bg-primary group-open:text-primary-foreground">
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
