import Link from 'next/link'
import { ArrowUpRight, FileSearch } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

export function CaseStudies({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section id="results" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeading && <SectionHeading eyebrow="Client projects" title="Our Client Projects" description="We share project outcomes only when the work and results can be verified." />}
        <div className={`rounded-2xl border border-border bg-card p-8 sm:p-12 ${showHeading ? 'mt-12' : ''}`}>
          <FileSearch className="size-6 text-primary" aria-hidden="true" />
          <h3 className="mt-5 font-display text-2xl font-semibold">Verified case studies are in progress</h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">We don&apos;t publish invented client names, testimonials, or performance figures. This space is reserved for Ecstasy Growth projects with permission to share and evidence to support the results.</p>
          <Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">Discuss a project <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  )
}
