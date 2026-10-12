import { ArrowRight, ArrowUpRight, Star, TrendingUp, MousePointerClick, Users } from 'lucide-react'

const stats = [
  { value: '500+', label: 'Stores scaled' },
  { value: '$2M+', label: 'Revenue generated' },
  { value: '95%', label: 'Client retention' },
  { value: '4.2x', label: 'Avg. ROAS' },
]

const revenueBars = [22, 30, 26, 38, 44, 41, 55, 62, 58, 71, 84, 96]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 size-[36rem] rounded-full bg-primary/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/2 size-[28rem] rounded-full bg-accent/30 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="lg:col-span-7">
          <a
            href="#results"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-1 pr-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground">New</span>
            {'Q4 growth playbooks now open'}
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </a>

          <h1 className="mt-6 text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Scale your store to{' '}
            <span className="font-serif font-normal italic text-primary">pure ecstasy</span> with data-driven
            marketing.
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            We help dropshipping stores, Etsy sellers and handmade brands attract more customers, convert more
            visitors and grow revenue through proven paid ads, SEO, CRO and retention strategies.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-base font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Book a free store audit
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#results"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card px-6 text-base font-medium transition-colors hover:bg-muted"
            >
              See case studies
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <div className="flex -space-x-2" aria-hidden="true">
              {['bg-primary', 'bg-accent', 'bg-foreground', 'bg-primary/60'].map((c, i) => (
                <span
                  key={i}
                  className={`flex size-9 items-center justify-center rounded-full text-[10px] font-semibold ring-2 ring-background ${c} ${
                    c === 'bg-accent' ? 'text-accent-foreground' : 'text-background'
                  }`}
                >
                  {['SJ', 'MC', 'ER', 'DK'][i]}
                </span>
              ))}
            </div>
            <div className="text-sm">
              <div className="flex items-center gap-0.5" aria-label="Rated 4.9 out of 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-primary text-primary" aria-hidden="true" />
                ))}
                <span className="ml-1.5 font-semibold">4.9/5</span>
              </div>
              <p className="text-muted-foreground">Trusted by 500+ ecommerce founders</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative rounded-3xl border border-border bg-card p-5 shadow-[0_30px_80px_-30px_rgba(20,10,40,0.25)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Store revenue · last 12 months</p>
                <p className="mt-1 text-3xl font-semibold tracking-tight">$184,320</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-sm font-semibold text-accent-foreground">
                <TrendingUp className="size-3.5" aria-hidden="true" />
                +320%
              </span>
            </div>

            <div className="mt-6 flex h-40 items-end gap-1.5" role="img" aria-label="Bar chart showing monthly revenue rising steadily over 12 months">
              {revenueBars.map((h, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-t-md ${i === revenueBars.length - 1 ? 'bg-primary' : 'bg-primary/20'}`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="mt-2 flex justify-between text-xs text-muted-foreground" aria-hidden="true">
              <span>Jan</span>
              <span>Jun</span>
              <span>Dec</span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-muted p-4">
                <Users className="size-4 text-muted-foreground" aria-hidden="true" />
                <p className="mt-3 text-2xl font-semibold">+250%</p>
                <p className="text-sm text-muted-foreground">Traffic increase</p>
              </div>
              <div className="rounded-2xl bg-foreground p-4 text-background">
                <MousePointerClick className="size-4 text-accent" aria-hidden="true" />
                <p className="mt-3 text-2xl font-semibold">+180%</p>
                <p className="text-sm text-background/70">Conversion rate</p>
              </div>
            </div>

            <div className="absolute -left-6 top-24 hidden rounded-2xl border border-border bg-card px-4 py-3 shadow-lg sm:block">
              <p className="text-xs text-muted-foreground">New order</p>
              <p className="text-sm font-semibold">{'+$129.00 · Handmade Candle Set'}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 divide-border overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-4 md:divide-x">
          {stats.map((s) => (
            <div key={s.label} className="border-b border-border p-6 md:border-b-0">
              <dt className="text-sm text-muted-foreground">{s.label}</dt>
              <dd className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
