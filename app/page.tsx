import { Hero } from '@/components/hero'
import { PlatformStrip } from '@/components/platform-strip'
import { ServicesGrid } from '@/components/services'
import { Roadmap } from '@/components/roadmap'
import { Q4Section } from '@/components/q4-section'
import { CaseStudies } from '@/components/case-studies'
import { Testimonials } from '@/components/testimonials'
import { FinalCta } from '@/components/final-cta'

export default function Home() {
  return (
    <>
      <Hero />
      <PlatformStrip />
      <ServicesGrid />
      <Roadmap />
      <Q4Section />
      <CaseStudies />
      <Testimonials />
      <FinalCta />
    </>
  )
}
