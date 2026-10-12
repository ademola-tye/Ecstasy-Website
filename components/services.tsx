import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, BarChart3, Clapperboard, Mail, Megaphone, MousePointerClick, Search } from 'lucide-react'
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
                  <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-border pt-5">
                    {s.stats.map((st) => (
                      <div key={st.label}>
                        <dd className="font-display text-lg font-semibold">{st.value}</dd>
                        <dt className="text-xs leading-snug text-muted-foreground">{st.label}</dt>
                      </div>
                    ))}
                  </dl>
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
  { icon: Megaphone, title: 'Paid social and search', text: 'Full funnel campaigns on Meta, TikTok, Google and Pinterest.' },
  { icon: Search, title: 'Marketplace and store SEO', text: 'Etsy, Amazon and Shopify SEO that compounds every month.' },
  { icon: MousePointerClick, title: 'Conversion optimisation', text: 'A/B testing, UX audits and product pages that sell.' },
  { icon: Mail, title: 'Email and SMS', text: 'Klaviyo flows and campaigns that drive 30% or more of revenue.' },
  { icon: Clapperboard, title: 'Creative studio', text: 'Ad creative, UGC, POD designs, mockups and product photography.' },
  { icon: BarChart3, title: 'Analytics and reporting', text: 'Clean tracking, profit dashboards and monthly reviews.' },
]

export function Capabilities() {
  return (
    <section className="bg-muted py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Included across every programme"
          title="The full growth stack, under one roof"
          description="No juggling freelancers. Strategy, creative, media buying and retention work together on one shared plan."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c) => (
            <div key={c.title} className="bg-card p-8">
              <c.icon className="size-5 text-primary" aria-hidden="true" />
              <h3 className="mt-5 text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
