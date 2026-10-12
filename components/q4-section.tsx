import Link from 'next/link'
import { ArrowUpRight, Gift, ShoppingBag, Snowflake } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

export const q4Months = [
  {
    icon: ShoppingBag,
    month: 'October',
    title: 'Prepare and stockpile',
    items: [
      'Holiday keywords added to Etsy and POD listings',
      'Gift focused designs and bundles launched',
      'Creative bank of 30+ ads built and approved',
      'Email list growth campaigns switched on',
    ],
  },
  {
    icon: Gift,
    month: 'November',
    title: 'Black Friday and Cyber Monday',
    items: [
      'Early access offers for subscribers',
      'BFCM campaigns scaled hour by hour',
      'Etsy sales and coupons timed to search peaks',
      'Inventory and production partners monitored daily',
    ],
  },
  {
    icon: Snowflake,
    month: 'December',
    title: 'Gifting and shipping cut offs',
    items: [
      'Last order date countdowns on every channel',
      'Digital gift cards and instant downloads',
      'Personalised POD gifts pushed to top of funnel',
      'January retention flows ready to send',
    ],
  },
]

export function Q4Section() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Q4 Playbook"
              title={
                <>
                  Q4 is where the year is <span className="text-primary">won or lost.</span>
                </>
              }
              description="For many of our clients, October to December delivers up to 40% of annual revenue. Our Q4 playbook gives dropshipping, Etsy and print on demand brands a month by month plan for the busiest season in ecommerce."
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/q4-playbook"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 font-medium text-primary-foreground transition-colors hover:bg-ink"
              >
                Read the Q4 playbook
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center rounded-md border border-border bg-card px-6 font-medium transition-colors hover:bg-muted"
              >
                Reserve a Q4 slot
              </Link>
            </div>
          </div>

          <ol className="grid gap-4 lg:col-span-7">
            {q4Months.map((m, i) => (
              <li key={m.month} className="flex gap-5 rounded-2xl border border-border bg-card p-6 sm:p-7">
                <div className="flex flex-col items-center">
                  <span className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <m.icon className="size-5" aria-hidden="true" />
                  </span>
                  {i < q4Months.length - 1 && <span className="mt-3 w-px flex-1 bg-border" aria-hidden="true" />}
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{m.month}</p>
                  <h3 className="mt-1.5 text-lg font-semibold">{m.title}</h3>
                  <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-sm text-muted-foreground sm:grid-cols-2">
                    {m.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
