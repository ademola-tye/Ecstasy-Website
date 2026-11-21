import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { searchServices } from '@/lib/marketing'
import { cn } from '@/lib/utils'

const labels = ['A', 'B', 'C']

export function SearchDeepDive() {
  return (
    <section id="search-optimization" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Search is evolving. Is your business ready?"
              title={
                <>
                  The Future of Search Visibility: <span className="text-primary">Beyond Traditional SEO.</span>
                </>
              }
            />
            <div className="mt-6 flex max-w-2xl flex-col gap-4 text-pretty leading-relaxed text-muted-foreground">
              <p>
                The way people discover businesses online is changing. Traditional search engines remain important, but
                customers are increasingly using AI-powered search experiences and answer engines to research products,
                compare services and find recommendations.
              </p>
              <p>
                At Ecstasy Growth, we recognise that digital visibility requires an approach that considers traditional
                search optimisation alongside Answer Engine Optimization (AEO) and Generative Engine Optimization
                (GEO). Our approach is designed to help businesses build a stronger presence across the different ways
                people search for information.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted lg:col-span-5">
            <Image
              src="/images/ai-search.png"
              alt="Illustration of a search bar connected to layered answer and AI result panels"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6">
          {searchServices.map((s, i) => (
            <article
              key={s.slug}
              className="grid gap-8 rounded-2xl border border-border bg-card p-7 sm:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <s.icon className="size-5" aria-hidden="true" />
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    {`${labels[i]}. ${s.name}`}
                  </p>
                </div>
                <h3 className="mt-6 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">{s.headline}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{s.intro}</p>
                {s.note && (
                  <p className="mt-4 rounded-lg border border-primary/20 bg-primary/5 p-3 text-sm leading-relaxed">
                    {s.note}
                  </p>
                )}
                <Link
                  href={`/marketing/${s.slug}`}
                  className="mt-6 inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-ink"
                >
                  {s.cta}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
                <div>
                  <p className="text-sm font-semibold">What it includes</p>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {s.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-semibold">{s.stepsTitle}</p>
                  <ol className="mt-4 flex flex-col">
                    {s.steps.map((step, n) => (
                      <li key={step} className="relative flex gap-3 pb-4 last:pb-0">
                        <span
                          aria-hidden="true"
                          className={cn(
                            'absolute left-3 top-7 h-[calc(100%-1.5rem)] w-px bg-border',
                            n === s.steps.length - 1 && 'hidden',
                          )}
                        />
                        <span className="relative flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                          {n + 1}
                        </span>
                        <span className="text-sm leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
