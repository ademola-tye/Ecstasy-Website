import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight, Heart, MessageCircle, Search, TicketPercent } from 'lucide-react'

export function MarketingHero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-muted">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:pb-28 lg:pt-20">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Marketing & Digital Visibility</p>
          <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Get Seen. Get Discovered. <span className="text-primary">Grow Your Business.</span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Having a great product or service is only part of building a successful business. Reaching the right
            audience is what creates opportunities. At Ecstasy Growth, we explore strategic marketing solutions that
            help businesses improve their visibility, connect with potential customers and build a stronger digital
            presence.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#marketing-enquiry"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 font-medium text-primary-foreground transition-colors hover:bg-ink"
            >
              Request Marketing Consultation
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="#strategies"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-border bg-card px-6 font-medium transition-colors hover:bg-background"
            >
              Explore Strategies
              <ArrowDown className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-card shadow-2xl shadow-ink/15">
            <Image
              src="/images/marketing-hero.png"
              alt="Laptop showing a marketing analytics dashboard beside a phone with a social media post"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="absolute -left-4 top-6 hidden w-60 rounded-xl border border-border bg-card p-4 shadow-xl shadow-ink/10 sm:block lg:-left-10">
            <div className="flex items-center gap-2 rounded-full border border-border bg-background px-3 py-2 text-xs text-muted-foreground">
              <Search className="size-3.5 text-primary" aria-hidden="true" />
              ecommerce growth near me
            </div>
            <div className="mt-3 flex flex-col gap-1.5" aria-hidden="true">
              <span className="h-2 w-4/5 rounded bg-primary/70" />
              <span className="h-2 w-full rounded bg-muted" />
              <span className="h-2 w-3/5 rounded bg-muted" />
            </div>
            <p className="mt-3 text-[11px] font-medium text-muted-foreground">Search visibility preview</p>
          </div>

          <div className="absolute -bottom-6 right-4 hidden w-56 rounded-xl border border-border bg-card p-4 shadow-xl shadow-ink/10 sm:block lg:-right-6">
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <TicketPercent className="size-4.5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs text-muted-foreground">Campaign code</p>
                <p className="font-mono text-sm font-semibold tracking-wider">WELCOME10</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-4 border-t border-border pt-3 text-xs text-muted-foreground" aria-hidden="true">
              <span className="flex items-center gap-1">
                <Heart className="size-3.5" /> Social
              </span>
              <span className="flex items-center gap-1">
                <MessageCircle className="size-3.5" /> Email
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
