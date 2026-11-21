import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { GprsSection } from '@/components/gprs-section'
import { HowItWorks } from '@/components/how-it-works'
import { WhoWeHelp } from '@/components/who-we-help'
import { Faq, homeFaqs } from '@/components/faq'
import { FinalCta } from '@/components/final-cta'
import { LeadPopupTrigger } from '@/components/lead-popup-trigger'
import { WhatsAppIcon } from '@/components/whatsapp-icon'

export const metadata: Metadata = {
  title: 'GPRS: Global Product Research',
  description:
    'GPRS (Global Product Research) by Ecstasy Growth helps ecommerce entrepreneurs explore product demand, niches, competitors, positioning and sourcing before investing.',
}

const gprsFaqs = homeFaqs.filter((f) =>
  ['What does GPRS stand for?', 'How does Global Product Research work?', 'Can beginners use GPRS?', 'Do I need an existing Shopify store?', 'Can I get product research tailored to my niche?', 'How do I get started?'].includes(f.q),
)

export default function GprsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'GPRS' }]}
        eyebrow="Global Product Research"
        title={
          <>
            Research your next product <span className="text-primary">before you invest in it.</span>
          </>
        }
        description="GPRS is a structured approach to exploring product and market opportunities, designed for beginners and established ecommerce sellers alike."
      />
      <div className="mx-auto -mt-6 max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <LeadPopupTrigger className="inline-flex h-12 items-center justify-center gap-2.5 rounded-lg bg-primary px-6 font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-colors hover:bg-ink">
          Get Started With GPRS
          <WhatsAppIcon className="size-4" />
        </LeadPopupTrigger>
      </div>
      <GprsSection showCta={false} />
      <HowItWorks />
      <WhoWeHelp />
      <Faq items={gprsFaqs} title="GPRS questions" description="Common questions about Global Product Research." />
      <FinalCta />
    </>
  )
}
