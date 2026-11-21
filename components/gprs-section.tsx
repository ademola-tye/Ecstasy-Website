import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

export const gprsAreas = [
  'Product demand and market interest',
  'Emerging product opportunities',
  'Niche and market research',
  'Competitor research',
  'Product positioning opportunities',
  'Potential supplier and sourcing considerations',
  'Product selection and business direction',
]

export function GprsSection({ showCta = true }: { showCta?: boolean }) {
  return (
    <section id="gprs" className="scroll-mt-20 bg-ink py-24 text-ink-foreground lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
        <div className="lg:col-span-6">
          <SectionHeading
            inverted
            eyebrow="GPRS: Global Product Research"
            title={
              <>
                Introducing GPRS: <span className="text-accent">A Smarter Approach to Product Research</span>
              </>
            }
            description="Choosing the right product is one of the most important decisions in building an ecommerce business. GPRS gives you a structured way to explore opportunities before you commit."
          />

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {gprsAreas.map((area) => (
              <li
                key={area}
                className="flex items-start gap-3 rounded-xl border border-ink-foreground/10 bg-ink-foreground/5 p-4 text-sm leading-relaxed transition-colors hover:border-accent/40"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                {area}
              </li>
            ))}
          </ul>

          <p className="mt-8 max-w-xl leading-relaxed text-ink-foreground/70">
            Researching before you spend on products, inventory or advertising helps you understand the market, spot
            potential risks early and make decisions based on insight rather than guesswork. Research does not guarantee
            any product will succeed, but it gives you a much clearer picture before you invest.
          </p>

          {showCta && (
            <Link
              href="/gprs"
              className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 font-medium text-ink transition-colors hover:bg-accent"
            >
              Discover GPRS
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-ink-foreground/10">
            <Image
              src="/images/gprs-research.png"
              alt="Product samples arranged across a world map alongside research charts on a tablet"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
