import { Mail } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { MarketingForm } from '@/components/marketing/marketing-form'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { contact } from '@/lib/site'

export function MarketingEnquiry({ defaultService }: { defaultService?: string }) {
  return (
    <section id="marketing-enquiry" className="scroll-mt-20 border-t border-border bg-muted py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Marketing enquiry"
            title="Let's Build Your Marketing Strategy."
            description="Tell us about your business and the services you are interested in. Our team will review your goals and get back to you."
          />
          <ul className="mt-10 flex flex-col gap-4">
            <li>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-sm font-medium hover:text-primary">
                <span className="flex size-10 items-center justify-center rounded-lg bg-card text-primary">
                  <Mail className="size-4.5" aria-hidden="true" />
                </span>
                {contact.email}
              </a>
            </li>
            {contact.whatsapp.map((w) => (
              <li key={w.number}>
                <a
                  href={w.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm font-medium hover:text-primary"
                >
                  <span className="flex size-10 items-center justify-center rounded-lg bg-card text-primary">
                    <WhatsAppIcon className="size-4.5" />
                  </span>
                  {`${w.region}: ${w.display}`}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-7">
          <MarketingForm defaultService={defaultService} />
        </div>
      </div>
    </section>
  )
}
