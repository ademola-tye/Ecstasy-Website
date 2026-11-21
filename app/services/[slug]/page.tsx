import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, ArrowUpRight, Check, CircleAlert } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { SectionHeading } from '@/components/section-heading'
import { Roadmap } from '@/components/roadmap'
import { Faq } from '@/components/faq'
import { FinalCta } from '@/components/final-cta'
import { getService, services } from '@/lib/services'
import { cases } from '@/lib/cases'

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = getService(slug)
  if (!service) return {}
  return { title: service.name, description: service.short }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getService(slug)
  if (!service) notFound()

  const caseStudy = cases.find((c) => c.id === service.caseId)
  const others = services.filter((s) => s.slug !== service.slug)

  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Services', href: '/services' }, { label: service.name }]}
        eyebrow={service.name}
        title={service.headline}
        description={service.intro}
      >
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 font-medium text-primary-foreground transition-colors hover:bg-ink"
          >
            Get a free {service.name.split(' ')[0]} audit
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="#plan"
            className="inline-flex h-12 items-center justify-center rounded-md border border-border bg-card px-6 font-medium transition-colors hover:bg-background"
          >
            See the 30, 60 and 90 day plan
          </Link>
        </div>
      </PageHeader>

      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted lg:col-span-7">
            <Image src={service.image || '/placeholder.svg'} alt={service.imageAlt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" priority />
          </div>
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">A considered approach</p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight">Built around your business</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">Every store has its own goals, customers, and constraints. We start by understanding your context, then shape practical recommendations around the opportunities that matter to you.</p>
            <Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">Discuss your goals <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="bg-muted py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Sound familiar?"
              title="The problems we solve every week"
              description={`If any of these describe your ${service.name.toLowerCase()} business right now, you are exactly who we built this programme for.`}
            />
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {service.challenges.map((c) => (
              <li key={c} className="flex items-start gap-3 rounded-xl border border-border bg-card p-5 text-sm leading-relaxed">
                <CircleAlert className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What we handle"
            title={`Everything inside ${service.name}`}
            description="One team owns the whole growth system, so research, creative, ads and retention all pull in the same direction."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {service.pillars.map((p, i) => (
              <article key={p.title} className="rounded-2xl border border-border bg-card p-8">
                <p className="font-display text-sm font-semibold text-primary">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 text-xl font-semibold">{p.title}</h3>
                <ul className="mt-5 flex flex-col gap-3">
                  {p.items.map((it) => (
                    <li key={it} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      {it}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-border bg-muted p-6">
            <p className="text-sm font-semibold">Platforms and tools we use</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {service.platforms.map((p) => (
                <li key={p} className="rounded-md border border-border bg-card px-3 py-1.5 text-sm">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div id="plan" className="scroll-mt-20">
        <Roadmap
          phases={service.plan}
          eyebrow={`${service.name} roadmap`}
          title={
            <>
              Your first <span className="text-accent">30, 60 and 90 days</span> with us
            </>
          }
          description="Every phase has clear deliverables and KPIs, reviewed with you at the end of each stage."
        />
      </div>

      {caseStudy && (
        <section className="py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid overflow-hidden rounded-2xl border border-border bg-card lg:grid-cols-2">
              <div className="relative aspect-[4/3] bg-muted lg:aspect-auto">
                <Image src={caseStudy.image || '/placeholder.svg'} alt={caseStudy.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-8 sm:p-12">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Client result</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight">{caseStudy.summary}</h2>
                <p className="mt-6 flex items-baseline gap-3">
                  <span className="font-display text-6xl font-semibold tracking-tight text-primary">{caseStudy.headline}</span>
                  <span className="text-muted-foreground">{`${caseStudy.metric} in ${caseStudy.timeframe}`}</span>
                </p>
                <p className="mt-6 leading-relaxed text-muted-foreground">{caseStudy.challenge}</p>
                <ul className="mt-6 flex flex-col gap-2.5">
                  {caseStudy.actions.map((a) => (
                    <li key={a} className="flex items-start gap-3 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      {a}
                    </li>
                  ))}
                </ul>
                <Link href="/case-studies" className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                  View all case studies
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <Faq items={service.faqs} title={`${service.name} questions`} />

      <section className="border-t border-border py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight">Explore other programmes</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <s.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="flex items-center gap-1.5 font-semibold">
                      {s.name}
                      <ArrowUpRight className="size-4 text-primary opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                    </span>
                    <span className="mt-1 line-clamp-2 block text-sm text-muted-foreground">{s.short}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta />
    </>
  )
}
