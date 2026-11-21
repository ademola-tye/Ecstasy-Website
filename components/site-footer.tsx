import Link from 'next/link'
import { Mail } from 'lucide-react'
import { Logo } from '@/components/logo'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { coreServices, contact } from '@/lib/site'

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'GPRS', href: '/gprs' },
  { label: 'Marketing', href: '/marketing' },
  { label: 'SEO, AEO & GEO', href: '/marketing#search-evolution' },
  { label: 'All Services', href: '/services' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Q4 Playbook', href: '/q4-playbook' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

const legal = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms and Conditions', href: '/terms' },
]

const linkClass = 'text-sm text-ink-foreground/70 transition-colors hover:text-white'

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo inverted />
            <p className="mt-6 max-w-sm leading-relaxed text-ink-foreground/70">
              Ecstasy Growth helps aspiring and established ecommerce entrepreneurs find better product opportunities
              through research, market insights and practical guidance.
            </p>
          </div>

          <nav aria-label="Footer" className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="text-sm font-semibold">Quick Links</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {quickLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold">Our Services</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {coreServices.map((s) => (
                  <li key={s.id}>
                    <Link href={s.href} className={linkClass}>
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold">Contact</h2>
              <ul className="mt-4 flex flex-col gap-3">
                <li>
                  <a href={`mailto:${contact.email}`} className={`inline-flex items-center gap-2 break-all ${linkClass}`}>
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
                      className={`inline-flex items-start gap-2 ${linkClass}`}
                    >
                      <WhatsAppIcon className="mt-0.5 size-4 shrink-0" />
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

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-ink-foreground/15 pt-8 text-sm text-ink-foreground/60 md:flex-row md:items-center">
          <p>{`Copyright ${new Date().getFullYear()} Ecstasy Growth. All rights reserved.`}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
