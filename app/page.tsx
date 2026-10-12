import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { PlatformStrip } from '@/components/platform-strip'
import { Services } from '@/components/services'
import { CaseStudies } from '@/components/case-studies'
import { Process } from '@/components/process'
import { Projects } from '@/components/projects'
import { Testimonials } from '@/components/testimonials'
import { Pricing } from '@/components/pricing'
import { Faq } from '@/components/faq'
import { FinalCta } from '@/components/final-cta'
import { SiteFooter } from '@/components/site-footer'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <PlatformStrip />
        <Services />
        <CaseStudies />
        <Process />
        <Projects />
        <Testimonials />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  )
}
