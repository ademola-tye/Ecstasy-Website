import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, Check, Info, UserRound } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { SectionHeading } from '@/components/section-heading'
import { Faq } from '@/components/faq'
import { MarketingEnquiry } from '@/components/marketing/marketing-enquiry'
import { getMarketingService, marketingServices } from '@/lib/marketing'

export function generateStaticParams() {
  return marketingServices.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = getMarketingService(slug)
  if (!service) return {}
  return { title: service.name, description: service.short }
}

export default async function MarketingServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getMarketingService(slug)
  if (!service) notFound()

  const others = marketingServices.filter((s) => s.slug !== service.slug)

  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Marketing', href: '/marketing' }, { label: service.shortName }]}
        eyebrow={service.name}
        title={service.headline}
        description={service.intro}
      >
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="#marketing-enquiry"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 font-medium text-primary-foreground transition-colors hover:bg-ink"
          >
            {service.cta}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="#how-it-works"
            className="inline-flex h-12 items-center justify-center rounded-md border border-border bg-card px-6 font-medium transition-colors hover:bg-background"
          >
            {service.stepsTitle}
          </Link>
        </div>
      </PageHeader>

      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted lg:col-span-6">
            <Image src={service.image} alt={service.imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" priority />
          </div>
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="The service" title="What this service involves" description={service.explanation} />
            {service.note && (
              <p className="mt-6 flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm leading-relaxed">
                <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                {service.note}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="bg-muted py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Key benefits" title={`Why ${service.shortName} matters`} />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {service.benefits.map((b) => (
              <article key={b.title} className="rounded-2xl border border-border bg-card p-7">
                <service.icon className="size-5 text-primary" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
              </article>
            ))}
          </div>

          <div className="mt-16">
            <p className="text-sm font-semibold">Everything included</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {service.includes.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-20 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Step by step" title={service.stepsTitle} />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.steps.map((step, i) => (
              <li key={step} className="relative rounded-2xl border border-border bg-card p-7">
                <span className="font-display text-4xl font-semibold text-primary/20">{String(i + 1).padStart(2, '0')}</span>
                <p className="mt-3 font-medium leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-border bg-ink py-24 text-ink-foreground lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading inverted eyebrow="Who needs it" title="Is this right for your business?" />
            <ul className="mt-8 flex flex-col gap-3">
              {service.audience.map((a) => (
                <li key={a} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-sm">
                  <UserRound className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-center">
            <SectionHeading inverted eyebrow="Our approach" title="How we work" description={service.approach} />
          </div>
        </div>
      </section>

      <Faq items={service.faqs} title={`${service.shortName} questions`} description="Clear answers, with no inflated promises." />

      <MarketingEnquiry defaultService={service.name} />

      <section className="border-t border-border py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight">Explore other marketing services</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/marketing/${s.slug}`}
                  className="group flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <s.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-semibold leading-snug">{s.shortName}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
