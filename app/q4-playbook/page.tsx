import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { SectionHeading } from '@/components/section-heading'
import { q4Months } from '@/components/q4-section'
import { FinalCta } from '@/components/final-cta'

export const metadata: Metadata = {
  title: 'Q4 Playbook',
  description: 'The Ecstasy Q4 playbook for Black Friday, Cyber Monday and holiday gifting across dropshipping, Etsy and print on demand.',
}

const byModel = [
  {
    model: 'Dropshipping',
    points: [
      'Lock supplier stock and shipping times before November',
      'Gift bundles and tiered BFCM discounts that protect margin',
      'Scale Meta and TikTok budgets on proven creative only',
    ],
  },
  {
    model: 'Etsy',
    points: [
      'Holiday and gift keywords added from early October',
      'Etsy sales events timed to search demand peaks',
      'Personalisation and processing times set realistically',
    ],
  },
  {
    model: 'Print on Demand',
    points: [
      'Gift ready designs for family, pets, hobbies and careers',
      'Production cut off dates checked with every partner',
      'Mugs, ornaments and blankets added to top niches',
    ],
  },
]

const stats = [
  { value: '40%', label: 'Share of yearly revenue many clients earn in Q4' },
  { value: '3x', label: 'Typical lift in Etsy gift searches by December' },
  { value: '6 weeks', label: 'How early we start building Q4 creative' },
]

export default function Q4Page() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Q4 Playbook' }]}
        eyebrow="Q4 Playbook"
        title={
          <>
            Win the holiday season, <span className="text-primary">month by month.</span>
          </>
        }
        description="October, November and December decide the year for most ecommerce brands. This is the exact framework we run for dropshipping, Etsy and print on demand clients every Q4."
      >
        <Link
          href="/contact"
          className="mt-10 inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 font-medium text-primary-foreground transition-colors hover:bg-ink"
        >
          Reserve a Q4 slot
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </PageHeader>

      <section className="border-b border-border bg-card py-14">
        <dl className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {stats.map((s) => (
            <div key={s.label}>
              <dd className="font-display text-4xl font-semibold tracking-tight text-primary">{s.value}</dd>
              <dt className="mt-1 text-sm text-muted-foreground">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="The timeline" title="Three months, three missions" />
          <ol className="mt-14 grid gap-5 lg:grid-cols-3">
            {q4Months.map((m) => (
              <li key={m.month} className="rounded-2xl border border-border bg-card p-8">
                <span className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <m.icon className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-primary">{m.month}</p>
                <h3 className="mt-2 text-xl font-semibold">{m.title}</h3>
                <ul className="mt-5 flex flex-col gap-3">
                  {m.items.map((it) => (
                    <li key={it} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      {it}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ink py-24 text-ink-foreground lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading inverted eyebrow="By business model" title="Q4 looks different for every seller" />
          <ul className="mt-14 grid gap-5 lg:grid-cols-3">
            {byModel.map((b) => (
              <li key={b.model} className="rounded-2xl border border-ink-foreground/10 bg-ink-foreground/[0.03] p-8">
                <h3 className="text-xl font-semibold">{b.model}</h3>
                <ul className="mt-5 flex flex-col gap-3">
                  {b.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-sm leading-relaxed text-ink-foreground/80">
                      <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta />
    </>
  )
}
