import Link from 'next/link'
import { ArrowUpRight, BriefcaseBusiness, Globe2, Store } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const portfolioFocus = [
  {
    icon: BriefcaseBusiness,
    value: '75+',
    title: 'Projects Successfully Completed',
    description: 'Ecommerce websites, digital marketing, and growth strategy engagements.',
  },
  {
    icon: Store,
    value: '50+',
    title: 'Businesses & Brands Supported',
    description: 'Support for startups, independent store owners, and growing businesses.',
  },
  {
    icon: Globe2,
    value: '15+',
    title: 'Countries & Markets Served',
    description: 'Based in Nigeria, with remote support available to businesses internationally.',
  },
]

export function Projects() {
  return (
    <section className="border-t border-border py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Ecstasy Growth portfolio"
          title="Projects, brands & businesses"
          description="A growing portfolio of ecommerce, marketing, and business-growth work. We share client names and results only with permission."
        />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {portfolioFocus.map((item) => (
            <li key={item.title} className="rounded-2xl border border-border bg-card p-7 sm:p-8">
              <item.icon className="size-6 text-primary" aria-hidden="true" />
              <p className="mt-5 font-display text-4xl font-semibold tracking-tight">{item.value}</p>
              <h3 className="mt-2 text-sm font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-border bg-muted/50 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h3 className="font-display text-xl font-semibold">Have a project in mind?</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Let&apos;s build a stronger online presence for your business.</p>
          </div>
          <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary hover:underline">
            Start a project <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
