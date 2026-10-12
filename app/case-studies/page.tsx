import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { CaseStudies } from '@/components/case-studies'
import { Projects } from '@/components/projects'
import { Testimonials } from '@/components/testimonials'
import { FinalCta } from '@/components/final-cta'

export const metadata: Metadata = {
  title: 'Case Studies',
  description: 'Real results from dropshipping, Etsy, print on demand and handmade clients in 30, 60 and 90 days.',
}

export default function CaseStudiesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Case Studies' }]}
        eyebrow="Case studies"
        title={
          <>
            Results measured in <span className="text-primary">30, 60 and 90 days.</span>
          </>
        }
        description="Every client starts with an audit and a staged plan. These are the numbers that came out the other side."
      />
      <CaseStudies showHeading={false} />
      <Projects />
      <Testimonials />
      <FinalCta />
    </>
  )
}
