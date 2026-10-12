import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const projects = [
  { name: 'The Style Lab Store', category: 'Fashion and lifestyle', url: 'thestylelabstore.org', initials: 'SL' },
  { name: 'Savvy Curated Finds', category: 'Curated products', url: 'savvycuratedfinds.myshopify.com', initials: 'SC' },
  { name: 'Mijnwinkel0', category: 'Shopify store', url: 'mijnwinkel0.myshopify.com', initials: 'MW' },
  { name: 'Pride American Electronics', category: 'Electronics brand', url: 'prideamericanelectronics.store', initials: 'PA' },
  { name: 'Joma Watch', category: 'Watch brand', url: 'jomawatch.myshopify.com', initials: 'JW' },
]

export function Projects() {
  return (
    <section className="border-t border-border py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Past projects"
          title="Storefronts we have helped grow"
          description="From fashion boutiques to electronics brands, a few of the stores we have worked on."
        />

        <ul className="mt-14 divide-y divide-border border-y border-border">
          {projects.map((p, i) => (
            <li key={p.name}>
              <a
                href={`https://${p.url}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 py-6 transition-colors hover:bg-muted sm:grid-cols-[4rem_auto_1fr_1fr_auto] sm:gap-6 sm:px-4"
              >
                <span className="hidden text-sm text-muted-foreground sm:block">{String(i + 1).padStart(2, '0')}</span>
                <span
                  aria-hidden="true"
                  className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-sm font-semibold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
                >
                  {p.initials}
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-display text-lg font-semibold tracking-tight sm:text-xl">{p.name}</span>
                  <span className="block text-sm text-muted-foreground sm:hidden">{p.category}</span>
                </span>
                <span className="hidden truncate text-sm text-muted-foreground sm:block">
                  {p.category}
                  <span className="block truncate text-primary">{p.url}</span>
                </span>
                <span className="flex size-10 items-center justify-center rounded-md border border-border transition-all group-hover:border-ink group-hover:bg-ink group-hover:text-ink-foreground">
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                  <span className="sr-only">Open {p.name} (opens in new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
