import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Compass, LineChart, Search, Target } from 'lucide-react'
import { LeadPopupTrigger } from '@/components/lead-popup-trigger'
import { WhatsAppIcon } from '@/components/whatsapp-icon'

const pillars = [
  { icon: Search, title: 'Research first', text: 'Explore demand before you invest' },
  { icon: Target, title: 'Tailored', text: 'Built around your niche and goals' },
  { icon: Compass, title: 'Beginner friendly', text: 'Clear, practical direction' },
]

const signals = ['Product demand', 'Competition', 'Positioning', 'Sourcing']

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 size-[36rem] rounded-full bg-primary/10 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8 lg:pb-28 lg:pt-20">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 lg:col-span-6">
          <Link
            href="/gprs"
            className="group inline-flex items-center gap-2.5 rounded-full border border-primary/20 bg-primary/5 py-1.5 pl-1.5 pr-4 text-sm"
          >
            <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">New</span>
            <span className="text-foreground">Introducing GPRS: Global Product Research</span>
            <ArrowRight className="size-3.5 text-primary transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>

          <h1 className="mt-8 text-balance text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
            Build Smarter. <span className="text-primary">Find Better Products.</span> Grow Your Ecommerce Business.
          </h1>
          <p className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            At Ecstasy Growth, we help aspiring and established ecommerce entrepreneurs identify promising product
            opportunities through research, market insights and strategic guidance. Make more informed decisions before
            investing your time and money.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#our-services"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-border bg-card px-6 font-medium transition-colors hover:border-primary/40 hover:bg-muted"
            >
              Explore Our Services
            </Link>
            <LeadPopupTrigger className="inline-flex h-12 items-center justify-center gap-2.5 rounded-lg bg-primary px-6 font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-colors hover:bg-ink">
              Get Started With GPRS
              <WhatsAppIcon className="size-4" />
            </LeadPopupTrigger>
          </div>

          <ul className="mt-12 grid max-w-xl gap-5 border-t border-border pt-8 sm:grid-cols-3">
            {pillars.map((p) => (
              <li key={p.title} className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <p.icon className="size-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-semibold">{p.title}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">{p.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-6 duration-1000 lg:col-span-6">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-muted shadow-2xl shadow-ink/15">
              <Image
                src="/images/hero-product-research.png"
                alt="Ecommerce entrepreneur's desk with a laptop showing product research charts beside sample products"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-4 right-4 rounded-2xl border border-border bg-card/95 p-5 shadow-xl shadow-ink/10 backdrop-blur sm:left-auto sm:right-6 sm:w-72">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <LineChart className="size-4" aria-hidden="true" />
                </span>
                <p className="text-sm font-semibold">What GPRS helps you explore</p>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {signals.map((s) => (
                  <li key={s} className="rounded-full bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
