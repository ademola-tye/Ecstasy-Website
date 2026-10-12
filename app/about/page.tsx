import type { Metadata } from 'next'
import { Eye, Handshake, LineChart, ShieldCheck } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { SectionHeading } from '@/components/section-heading'
import { Roadmap } from '@/components/roadmap'
import { FinalCta } from '@/components/final-cta'

export const metadata: Metadata = {
  title: 'About',
  description: 'Ecstasy is an ecommerce growth agency built by sellers, for sellers, serving clients in the UK, US and Canada.',
}

const values = [
  { icon: LineChart, title: 'Profit over vanity', text: 'We report on margin and cash, not just revenue and clicks.' },
  { icon: Eye, title: 'Total transparency', text: 'You own every account, see every number and know every next step.' },
  { icon: Handshake, title: 'Senior attention', text: 'We cap our client list each quarter so you are never handed to a junior.' },
  { icon: ShieldCheck, title: 'Protect the brand', text: 'Growth that damages your reputation or shop health is not growth.' },
]

const numbers = [
  { value: '500+', label: 'Stores and shops grown' },
  { value: '$2M+', label: 'Client revenue generated' },
  { value: '12', label: 'Countries served' },
  { value: '95%', label: 'Client satisfaction' },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'About' }]}
        eyebrow="About Ecstasy"
        title={
          <>
            Built by sellers, <span className="text-primary">for sellers.</span>
          </>
        }
        description="Ecstasy started inside our own stores. We ran dropshipping brands, grew Etsy shops and launched print on demand lines before we ever took on a client. Every playbook we use was tested with our own money first."
      />

      <section className="py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Our story" title="Why we do this" />
          </div>
          <div className="flex flex-col gap-5 text-lg leading-relaxed text-muted-foreground lg:col-span-7">
            <p>
              Too many good sellers give up because the agencies they hire sell activity instead of outcomes. Monthly
              reports full of impressions, no clear plan and no idea what happens next.
            </p>
            <p>
              We built Ecstasy to be the opposite. Every client gets a staged 30, 60 and 90 day plan, a senior strategist
              who knows their numbers, and honest advice even when that means spending less.
            </p>
            <p>
              Today we work with dropshipping stores, Etsy shops, print on demand brands and handmade makers across the
              UK, the US, Canada and beyond.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card py-14">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {numbers.map((n) => (
            <div key={n.label}>
              <dd className="font-display text-4xl font-semibold tracking-tight text-primary">{n.value}</dd>
              <dt className="mt-1 text-sm text-muted-foreground">{n.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our values" title="How we work with every client" />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <li key={v.title} className="rounded-2xl border border-border bg-card p-7">
                <v.icon className="size-5 text-primary" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Roadmap />
      <FinalCta />
    </>
  )
}
