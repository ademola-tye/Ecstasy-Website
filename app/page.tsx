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
      <Faq
        items={homeFaqs}
        title="Frequently asked questions"
        description="Everything you need to know about Ecstasy Growth and GPRS. Cannot find your answer? Get in touch with our team."
      />
      <FinalCta />
    </>
  )
}
