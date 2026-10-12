import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const projects = [
  { name: 'The Style Lab Store', category: 'Fashion & lifestyle', url: 'thestylelabstore.org', initials: 'SL' },
  { name: 'Savvy Curated Finds', category: 'Curated products', url: 'savvycuratedfinds.myshopify.com', initials: 'SC' },
  { name: 'Mijnwinkel0', category: 'Shopify store', url: 'mijnwinkel0.myshopify.com', initials: 'MW' },
  { name: 'Pride American Electronics', category: 'Electronics brand', url: 'prideamericanelectronics.store', initials: 'PA' },
  { name: 'Joma Watch', category: 'Watch brand', url: 'jomawatch.myshopify.com', initials: 'JW' },
]

export function Projects() {
  return (
    <section id="work" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Past projects"
          title="Storefronts and brands we have helped grow"
          description="From fashion boutiques to electronics brands, here are a few of the stores we have worked on."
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
                  className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-sm font-semibold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
                >
                  {p.initials}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-lg font-semibold tracking-tight sm:text-xl">{p.name}</span>
                  <span className="block text-sm text-muted-foreground sm:hidden">{p.category}</span>
                </span>
                <span className="hidden truncate text-sm text-muted-foreground sm:block">
                  {p.category}
                  <span className="block truncate text-primary">{p.url}</span>
                </span>
                <span className="flex size-10 items-center justify-center rounded-full border border-border transition-all group-hover:rotate-45 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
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
