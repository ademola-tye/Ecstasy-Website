import type { Metadata } from 'next'
import { Clock, Mail, MessageCircle } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { ContactForm } from '@/components/contact-form'
import { contact } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Book a free store audit with Ecstasy. Email ecstasy.outreach@gmail.com or WhatsApp +44 7848 487473 or +1 249 209 3831.',
}

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Contact' }]}
        eyebrow="Contact"
        title="Let us look at your store."
        description="Tell us a little about your business and we will come back with a free audit and a 30, 60 and 90 day plan. Prefer to talk now? Message us on WhatsApp."
      />
      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <aside className="flex flex-col gap-4 lg:col-span-5">
            <a
              href={`mailto:${contact.email}`}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Mail className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-muted-foreground">Email</span>
                <span className="block break-all font-semibold">{contact.email}</span>
              </span>
            </a>
            {contact.whatsapp.map((w) => (
              <a
                key={w.number}
                href={w.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <MessageCircle className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-muted-foreground">{`WhatsApp, ${w.region}`}</span>
                  <span className="block font-semibold">{w.display}</span>
                </span>
              </a>
            ))}
            <div className="flex items-start gap-4 rounded-2xl bg-ink p-6 text-ink-foreground">
              <Clock className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-ink-foreground/80">
                <span className="block font-semibold text-ink-foreground">Fast replies</span>
                We cover UK and North American hours and usually reply within a few hours, seven days a week.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
