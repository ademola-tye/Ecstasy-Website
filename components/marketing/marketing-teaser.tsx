import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { marketingServices } from '@/lib/marketing'

export function MarketingTeaser() {
  return (
    <section className="bg-ink py-24 text-ink-foreground lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            inverted
            eyebrow="Marketing & Digital Visibility"
            title="Get Seen. Get Discovered. Grow Your Business."
            description="From Google ranking and email marketing to SEO, AEO and GEO, we help businesses reach the right audience across every way people search and discover."
          />
          <Link
            href="/marketing"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-white px-6 font-semibold text-ink transition-colors hover:bg-accent"
          >
            Explore Marketing
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {marketingServices.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/marketing/${s.slug}`}
                className="group flex h-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-accent/50 hover:bg-white/[0.08]"
              >
                <s.icon className="size-5 shrink-0 text-accent" aria-hidden="true" />
                <span className="text-sm font-semibold">{s.shortName}</span>
                <ArrowUpRight className="ml-auto size-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
