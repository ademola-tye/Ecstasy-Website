import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { LegalBody } from '@/components/legal-body'
import { contact } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Ecstasy Growth collects and uses the information you share with us.',
}

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Privacy Policy' }]}
        eyebrow="Legal"
        title="Privacy Policy"
        description="How we handle the information you share with Ecstasy Growth."
      />
      <LegalBody
        sections={[
          {
            heading: 'Information you share with us',
            body: 'When you use our enquiry forms or contact us, you may share details such as your name, email address, phone number, location and information about your ecommerce business.',
          },
          {
            heading: 'How we use it',
            body: 'We use this information to respond to your enquiry, contact you about our product research and guidance services, and understand how we can help your business. We do not sell your personal information.',
          },
          {
            heading: 'WhatsApp and email',
            body: 'Some forms open WhatsApp or your email app with your details pre-filled. Messages you send through those services are also subject to the privacy policies of their providers.',
          },
          {
            heading: 'Your choices',
            body: `You can ask us to access, correct or delete the information you have shared at any time by emailing ${contact.email}.`,
          },
        ]}
      />
    </>
  )
}
