import Link from 'next/link'
import { Mail, MessageCircle } from 'lucide-react'
import { Logo } from '@/components/logo'
import { services } from '@/lib/services'
import { contact } from '@/lib/site'

const company = [
  { label: 'About', href: '/about' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Q4 Playbook', href: '/q4-playbook' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Contact', href: '/contact' },
]

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo inverted />
            <p className="mt-6 max-w-sm leading-relaxed text-ink-foreground/70">
              The ecommerce growth agency for dropshipping stores, Etsy shops, print on demand brands and handmade
              businesses that want to scale with confidence.
            </p>
          </div>

          <nav aria-label="Footer" className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="text-sm font-semibold">Services</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="text-sm text-ink-foreground/70 transition-colors hover:text-white">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold">Company</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {company.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-ink-foreground/70 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold">Get in touch</h2>
              <ul className="mt-4 flex flex-col gap-3">
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-2 break-all text-sm text-ink-foreground/70 transition-colors hover:text-white"
                  >
                    <Mail className="size-4 shrink-0" aria-hidden="true" />
                    {contact.email}
                  </a>
                </li>
                {contact.whatsapp.map((w) => (
                  <li key={w.number}>
                    <a
                      href={w.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-ink-foreground/70 transition-colors hover:text-white"
                    >
                      <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
                      <span>
                        {w.display}
                        <span className="block text-xs text-ink-foreground/50">WhatsApp, {w.region}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-ink-foreground/15 pt-8 text-sm text-ink-foreground/60 sm:flex-row">
          <p>{`Copyright ${new Date().getFullYear()} Ecstasy Commerce Growth. All rights reserved.`}</p>
          <p>Serving clients in the UK, US, Canada and worldwide.</p>
        </div>
      </div>
    </footer>
  )
}
