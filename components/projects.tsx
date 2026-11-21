import Link from 'next/link'
import { ArrowUpRight, BriefcaseBusiness } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

export function Projects() {
  return (
    <section className="border-t border-border py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Ecstasy Growth portfolio" title="Our Client Projects" description="A home for real projects completed with Ecstasy Growth." />
        <div className="mt-12 rounded-2xl border border-border bg-card p-8 sm:p-12">
          <BriefcaseBusiness className="size-6 text-primary" aria-hidden="true" />
          <h3 className="mt-5 font-display text-2xl font-semibold">Client work will be added as it is approved to share</h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">Public store references elsewhere on this page are examples for inspiration, not Ecstasy Growth client projects. This section is reserved for genuine client work.</p>
          <Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">Start a project <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  )
}
