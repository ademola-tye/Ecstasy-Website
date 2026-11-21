import type { Metadata } from 'next'
import { Eye, Handshake, LineChart, ShieldCheck } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { SectionHeading } from '@/components/section-heading'
import { FounderProfile } from '@/components/founder-profile'
import { Roadmap } from '@/components/roadmap'
import { FinalCta } from '@/components/final-cta'

export const metadata: Metadata = {
  title: 'About',
  description: 'Meet AJIBADE ISRAEL OLUWADAMILARE, founder of Ecstasy Growth, and learn about his approach to ecommerce strategy and digital business.',
}

const values = [
  { icon: LineChart, title: 'Profit over vanity', text: 'Focus on useful business outcomes, not just activity and clicks.' },
  { icon: Eye, title: 'Total transparency', text: 'Clear communication and practical guidance at every stage.' },
  { icon: Handshake, title: 'Thoughtful partnership', text: 'A collaborative approach shaped around each business and its goals.' },
  { icon: ShieldCheck, title: 'Protect the brand', text: 'Sustainable growth that respects the brand and customer experience.' },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'About' }]}
        eyebrow="About Ecstasy Growth"
        title={<>Meet the <span className="text-primary">Founder.</span></>}
        description="Learn about the person and principles behind Ecstasy Growth's ecommerce strategy, design, and digital marketing work."
      />
      <FounderProfile />
      <section className="py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our values" title="How we approach the work" />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <li key={value.title} className="rounded-2xl border border-border bg-card p-7">
                <value.icon className="size-5 text-primary" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.text}</p>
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
