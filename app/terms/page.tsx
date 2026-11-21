import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { LegalBody } from '@/components/legal-body'
import { contact } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'Terms for using the Ecstasy Growth website and information.',
}

export default function TermsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Terms and Conditions' }]}
        eyebrow="Legal"
        title="Terms and Conditions"
        description="The general terms for using the Ecstasy Growth website."
      />
      <LegalBody
        sections={[
          {
            heading: 'Use of this website',
            body: 'The content on this website is provided for general information about Ecstasy Growth and our services. By using the website you agree to use it lawfully and not to misuse its forms or content.',
          },
          {
            heading: 'No guaranteed results',
            body: 'Product research and market insights help you make more informed decisions, but they cannot guarantee that any product, niche or store will succeed or reach a particular level of sales or revenue. Business decisions remain your responsibility.',
          },
          {
            heading: 'Services',
            body: 'The specific scope of any engagement is agreed directly between you and Ecstasy Growth before work begins.',
          },
          {
            heading: 'Contact',
            body: `Questions about these terms can be sent to ${contact.email}.`,
          },
        ]}
      />
    </>
  )
}
