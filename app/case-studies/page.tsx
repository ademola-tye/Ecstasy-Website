import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { CaseStudies } from '@/components/case-studies'
import { Projects } from '@/components/projects'
import { Testimonials } from '@/components/testimonials'
import { FinalCta } from '@/components/final-cta'

export const metadata: Metadata = {
  title: 'Case Studies',
  description: 'Explore public eCommerce store references and learn how Ecstasy Growth approaches client work.',
}

export default function CaseStudiesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Case Studies' }]}
        eyebrow="Case studies"
        title={
          <>
            eCommerce references and <span className="text-primary">client projects.</span>
          </>
        }
        description="Browse public storefront references and a dedicated space for verified Ecstasy Growth client projects."
      />
      <CaseStudies showHeading={false} />
      <Projects />
      <Testimonials />
      <FinalCta />
    </>
  )
}
