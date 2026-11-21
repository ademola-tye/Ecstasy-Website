import type { Metadata } from 'next'
import { MarketingHero } from '@/components/marketing/marketing-hero'
import { StrategyCards } from '@/components/marketing/strategy-cards'
import { CampaignPreviews } from '@/components/marketing/campaign-previews'
import { SearchDeepDive } from '@/components/marketing/search-deep-dive'
import { SearchEvolution } from '@/components/marketing/search-evolution'
import { IntegratedApproach } from '@/components/marketing/integrated-approach'
import { MarketingEnquiry } from '@/components/marketing/marketing-enquiry'
import { Faq } from '@/components/faq'

export const metadata: Metadata = {
  title: 'Marketing & Digital Visibility',
  description:
    'Google ranking, promotional campaigns, email, social media, paid advertising, SEO, AEO and GEO from Ecstasy Growth. Get seen, get discovered and grow your business.',
}

const faqs = [
  {
    q: 'Which marketing service should I start with?',
    a: 'It depends on your objectives, audience and budget. Many businesses start with SEO and Google Business Profile optimisation as a foundation, then add email, social or paid campaigns. We recommend a combination during your consultation.',
  },
  {
    q: 'Do you guarantee rankings, AI citations or sales?',
    a: 'No. Search engines and AI systems control their own results, and sales depend on many factors. We focus on proven practices, transparent reporting and continuous improvement.',
  },
  {
    q: 'What is the difference between SEO, AEO and GEO?',
    a: 'SEO improves visibility in traditional search results. AEO structures useful answers to specific questions. GEO strengthens how your brand is understood and potentially referenced in generative AI search. SEO remains the foundation for both.',
  },
  {
    q: 'Can I combine several services?',
    a: 'Yes. The enquiry form lets you select multiple services, and we will suggest how they can complement each other.',
  },
]

export default function MarketingPage() {
  return (
    <>
      <MarketingHero />
      <StrategyCards />
      <CampaignPreviews />
      <SearchEvolution />
      <SearchDeepDive />
      <IntegratedApproach />
      <Faq items={faqs} title="Marketing questions" description="Straight answers about how our marketing and search services work." />
      <MarketingEnquiry />
    </>
  )
}
