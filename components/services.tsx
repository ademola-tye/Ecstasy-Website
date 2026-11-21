import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, BarChart3, Blocks, Clapperboard, Mail, Megaphone, MousePointerClick, Palette, ScanSearch, Search, ShoppingBag, Store, Target, Workflow } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { services } from '@/lib/services'

export function ServicesGrid({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section id="services" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="What we do"
              title={
                <>
                  Four specialist programmes. <span className="text-primary">One standard of growth.</span>
                </>
              }
              description="Each business model wins differently, so each one gets its own playbook, its own specialists and its own 30, 60 and 90 day plan."
            />
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              Compare all services
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        )}

        <ul className={`grid gap-5 sm:grid-cols-2 ${showHeading ? 'mt-14' : ''}`}>
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-xl hover:shadow-ink/10"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                  <Image
                    src={s.image || '/placeholder.svg'}
                    alt={s.imageAlt}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 flex size-10 items-center justify-center rounded-lg bg-card text-primary shadow-sm">
                    <s.icon className="size-5" aria-hidden="true" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-2xl font-semibold tracking-tight">{s.name}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{s.short}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Explore {s.name}
                    <ArrowUpRight
                      className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const capabilities = [
  { icon: Store, title: 'Shopify store design & development', text: 'Store setup, theme customization, and a considered shopping experience.' },
  { icon: ShoppingBag, title: 'eCommerce website design', text: 'Responsive storefronts designed around your brand and customer journey.' },
  { icon: Store, title: 'Etsy shop optimization & growth', text: 'Listing structure, shop presentation, and marketplace guidance.' },
  { icon: ShoppingBag, title: 'Amazon store optimization', text: 'Product detail pages and storefront content built for marketplace shoppers.' },
  { icon: Target, title: 'Digital marketing strategy', text: 'A focused marketing plan shaped around your audience and business goals.' },
  { icon: Search, title: 'Search engine optimization', text: 'Technical foundations, keyword research, and useful search-led content.' },
  { icon: Megaphone, title: 'Paid advertising', text: 'Campaign planning and iteration across relevant advertising platforms.' },
  { icon: MousePointerClick, title: 'Conversion rate optimization', text: 'Practical improvements to product pages, navigation, and checkout.' },
  { icon: Mail, title: 'Email marketing & automation', text: 'Customer communication flows that support engagement and retention.' },
  { icon: Workflow, title: 'Business automation & CRM', text: 'Connected workflows and customer systems to simplify operations.' },
  { icon: Palette, title: 'Brand development', text: 'A cohesive identity and positioning that helps customers recognize your business.' },
  { icon: ScanSearch, title: 'Product & market research', text: 'Explore customer demand, category context, and product opportunities.' },
]

export function Capabilities() {
  return (
    <section className="bg-muted py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Included across every programme"
          title="Support for every stage of your online business"
          description="From storefront design and research to marketing, optimization, and automation, explore the capabilities available to support your next step."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c) => (
            <Link key={c.title} href="/contact" className="group bg-card p-8 transition-colors hover:bg-background">
              <c.icon className="size-5 text-primary" aria-hidden="true" />
              <h3 className="mt-5 text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">Discuss this service <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
