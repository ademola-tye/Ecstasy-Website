import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { ServicesGrid, Capabilities } from '@/components/services'
import { Roadmap } from '@/components/roadmap'
import { FinalCta } from '@/components/final-cta'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Dropshipping growth, Etsy marketing, print on demand and handmade brand programmes, each with a 30, 60 and 90 day plan.',
}

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Services' }]}
        eyebrow="Services"
        title={
          <>
            Specialist growth for the way <span className="text-primary">you sell online.</span>
          </>
        }
        description="Dropshipping, Etsy, print on demand and handmade businesses grow in very different ways. Choose the programme built for your model, or combine them as you expand."
      />
      <ServicesGrid showHeading={false} />
      <Capabilities />
      <Roadmap />
      <FinalCta />
    </>
  )
}
