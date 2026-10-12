import Link from 'next/link'
import { ArrowRight, ArrowUpRight, CalendarClock, TrendingUp } from 'lucide-react'

const stats = [
  { value: '500+', label: 'Stores and shops grown' },
  { value: '$2M+', label: 'Client revenue generated' },
  { value: '95%', label: 'Client satisfaction' },
]

const channels = [
  { name: 'Etsy', value: '$18.4K', share: 82 },
  { name: 'Shopify', value: '$12.9K', share: 64 },
  { name: 'Print on Demand', value: '$9.6K', share: 48 },
  { name: 'TikTok Shop', value: '$5.2K', share: 30 },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pb-28 lg:pt-20">
        <div className="lg:col-span-7">
          <Link
            href="/q4-playbook"
            className="group inline-flex items-center gap-2.5 rounded-full border border-primary/20 bg-primary/5 py-1.5 pl-1.5 pr-4 text-sm"
          >
            <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">Q4</span>
            <span className="text-foreground">Holiday season playbooks are now open</span>
            <ArrowRight className="size-3.5 text-primary transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>

          <h1 className="mt-8 text-balance text-5xl font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
            We scale ecommerce brands <span className="text-primary">with intent.</span>
          </h1>
          <p className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Ecstasy is the growth partner for dropshipping stores, Etsy shops, print on demand brands and handmade
            businesses. Every client gets a clear 30, 60 and 90 day plan, a dedicated strategist and reporting you can
            actually understand.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 font-medium text-primary-foreground transition-colors hover:bg-ink"
            >
              Get my free store audit
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex h-12 items-center justify-center rounded-md border border-border bg-card px-6 font-medium transition-colors hover:bg-muted"
            >
              See client results
            </Link>
          </div>

          <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-8">
            {stats.map((s) => (
              <div key={s.label}>
                <dd className="font-display text-3xl font-semibold tracking-tight">{s.value}</dd>
                <dt className="mt-1 text-sm text-muted-foreground">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl bg-ink p-6 text-ink-foreground shadow-2xl shadow-ink/25 sm:p-8">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-ink-foreground/60">Client revenue, last 30 days</p>
                <p className="mt-2 font-display text-4xl font-semibold tracking-tight">$46,120</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-md bg-accent/15 px-2.5 py-1 text-sm font-medium text-accent">
                <TrendingUp className="size-4" aria-hidden="true" />
                +312%
              </span>
            </div>

            <ul className="mt-8 flex flex-col gap-5">
              {channels.map((c) => (
                <li key={c.name}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-ink-foreground/80">{c.name}</span>
                    <span className="font-medium">{c.value}</span>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-ink-foreground/10">
                    <div className="h-full rounded-full bg-accent" style={{ width: `${c.share}%` }} />
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid grid-cols-3 gap-2 border-t border-ink-foreground/10 pt-6 text-center">
              {[
                { d: '30', l: 'Foundation' },
                { d: '60', l: 'Momentum' },
                { d: '90', l: 'Scale' },
              ].map((p, i) => (
                <div key={p.d} className={`rounded-lg p-3 ${i === 2 ? 'bg-primary' : 'bg-ink-foreground/5'}`}>
                  <p className="font-display text-xl font-semibold">{`${p.d} days`}</p>
                  <p className="mt-0.5 text-xs text-ink-foreground/70">{p.l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <CalendarClock className="size-5" aria-hidden="true" />
            </span>
            <p className="text-sm leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">Limited Q4 onboarding.</span> We take on a small number of
              new clients each quarter so every account gets senior attention.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
