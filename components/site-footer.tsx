import { Logo } from '@/components/logo'

const columns = [
  {
    title: 'Services',
    links: [
      { label: 'Dropshipping Growth', href: '#dropshipping' },
      { label: 'Etsy Marketing', href: '#etsy' },
      { label: 'Handmade Brands', href: '#handmade' },
      { label: 'Pricing', href: '#pricing' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Case Studies', href: '#results' },
      { label: 'Our Process', href: '#process' },
      { label: 'Past Work', href: '#work' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'hello@ecstasy.agency', href: 'mailto:hello@ecstasy.agency' },
      { label: 'Book a free audit', href: '#contact' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo inverted />
            <p className="mt-4 max-w-sm leading-relaxed text-background/70">
              The ecommerce growth agency for dropshipping stores, Etsy sellers and handmade brands that want to scale
              profitably.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="text-sm font-semibold text-background">{col.title}</h2>
                <ul className="mt-4 flex flex-col gap-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="text-sm text-background/70 transition-colors hover:text-accent">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <p
          aria-hidden="true"
          className="mt-16 select-none font-serif text-[22vw] italic leading-none tracking-tight text-background/10 lg:text-[16rem]"
        >
          Ecstasy
        </p>

        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-background/15 pt-8 text-sm text-background/60 sm:flex-row">
          <p>{`© ${new Date().getFullYear()} Ecstasy Commerce Growth. All rights reserved.`}</p>
          <p>Built for ambitious ecommerce brands.</p>
        </div>
      </div>
    </footer>
  )
}
