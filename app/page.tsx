import { Hero } from '@/components/hero'
import { PlatformStrip } from '@/components/platform-strip'
import { GprsSection } from '@/components/gprs-section'
import { CoreServices } from '@/components/core-services'
import { HowItWorks } from '@/components/how-it-works'
import { MarketingTeaser } from '@/components/marketing/marketing-teaser'
import { WhyChoose } from '@/components/why-choose'
import { WhoWeHelp } from '@/components/who-we-help'
import { ServicesGrid } from '@/components/services'
import { Faq, homeFaqs } from '@/components/faq'
import { FinalCta } from '@/components/final-cta'
import { StoreReferences } from '@/components/store-references'
import { FounderProfile } from '@/components/founder-profile'
import { Projects } from '@/components/projects'

export default function Home() {
  return (
    <>
      <Hero />
      <PlatformStrip />
      <CoreServices />
      <GprsSection />
      <MarketingTeaser />
      <HowItWorks />
      <WhyChoose />
      <WhoWeHelp />
      <ServicesGrid />
      <StoreReferences />
      <Projects />
      <FounderProfile />
      <Faq
        items={homeFaqs}
        title="Frequently asked questions"
        description="Everything you need to know about Ecstasy Growth and GPRS. Cannot find your answer? Get in touch with our team."
      />
      <FinalCta />
    </>
  )
}
