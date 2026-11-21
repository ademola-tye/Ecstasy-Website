import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { marketingStrategies } from '@/lib/marketing'

export function StrategyCards() {
  return (
    <section id="strategies" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Marketing strategies"
          title={
            <>
              Five ways to reach <span className="text-primary">the right audience.</span>
            </>
          }
          description="Each strategy plays a different role in attracting, converting and retaining customers. Choose one, or combine several into a single plan."
        />

        <ul className="mt-14 grid gap-5 lg:grid-cols-6">
          {marketingStrategies.map((s, i) => (
            <li
              key={s.slug}
              className={
                i < 2
                  ? 'lg:col-span-3'
                  : 'lg:col-span-2'
              }
            >
              <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-ink/10 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <s.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm font-semibold text-muted-foreground">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{s.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.short}</p>
                <ul className="mt-6 flex flex-1 flex-col gap-2.5">
                  {s.includes.slice(0, i < 2 ? 6 : 4).map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/marketing/${s.slug}`}
                  className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  {s.cta}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
