import Link from 'next/link'
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react'
import { contact } from '@/lib/site'

export function FinalCta() {
  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-ink px-6 py-16 text-ink-foreground sm:px-12 lg:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 size-[28rem] rounded-full bg-primary/40 blur-3xl" />
        <div className="relative grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Free store audit</p>
            <h2 className="mt-4 text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Ready to see what the next 90 days could look like?
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-foreground/70">
              Book a free audit. We will review your store or shop, show you the biggest opportunities and hand you a 30,
              60 and 90 day plan. It is yours to keep either way.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-md bg-white px-6 font-medium text-ink transition-colors hover:bg-accent"
            >
              Book my free audit
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <ul className="flex flex-col gap-3 lg:col-span-5">
            <li>
              <a
                href={`mailto:${contact.email}?subject=Free%20Store%20Audit`}
                className="flex items-center gap-4 rounded-xl border border-ink-foreground/15 bg-ink-foreground/5 p-5 transition-colors hover:bg-ink-foreground/10"
              >
                <Mail className="size-5 shrink-0 text-accent" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-xs text-ink-foreground/60">Email us</span>
                  <span className="block truncate font-medium">{contact.email}</span>
                </span>
              </a>
            </li>
            {contact.whatsapp.map((w) => (
              <li key={w.number}>
                <a
                  href={w.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-xl border border-ink-foreground/15 bg-ink-foreground/5 p-5 transition-colors hover:bg-ink-foreground/10"
                >
                  <MessageCircle className="size-5 shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    <span className="block text-xs text-ink-foreground/60">{`WhatsApp, ${w.region}`}</span>
                    <span className="block font-medium">{w.display}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
