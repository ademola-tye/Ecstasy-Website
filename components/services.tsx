import {
  Check,
  Package,
  Store,
  HandHeart,
  Megaphone,
  Search,
  MousePointerClick,
  Mail,
  Clapperboard,
  BarChart3,
} from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const coreServices = [
  {
    id: 'dropshipping',
    icon: Package,
    title: 'Dropshipping Growth',
    description:
      'Turn a generic store into a profitable brand with winning-product research, high-converting pages and scalable ad funnels.',
    points: [
      'Winning product research & validation',
      'Meta, TikTok & Google ad campaigns',
      'Product page & checkout optimization',
      'Supplier and fulfillment audits',
    ],
  },
  {
    id: 'etsy',
    icon: Store,
    title: 'Etsy Marketing',
    description:
      'Rank higher in Etsy search, win more favorites and convert browsers into buyers with optimized listings and Etsy Ads.',
    points: [
      'Keyword research & listing SEO',
      'Thumbnail and photo direction',
      'Etsy Ads budget management',
      'Review & repeat-buyer strategy',
    ],
    featured: true,
  },
  {
    id: 'handmade',
    icon: HandHeart,
    title: 'Handmade Brands',
    description:
      'Build a brand people fall in love with. We craft the story, the audience and the acquisition engine behind your craft.',
    points: [
      'Brand positioning & storytelling',
      'Shopify store design & launch',
      'Influencer & UGC partnerships',
      'Customer acquisition strategy',
    ],
  },
]

const capabilities = [
  { icon: Megaphone, title: 'Paid Social & Search', text: 'Full-funnel campaigns on Meta, TikTok, Google & Pinterest.' },
  { icon: Search, title: 'Ecommerce SEO', text: 'Technical, on-page and content SEO that compounds every month.' },
  { icon: MousePointerClick, title: 'Conversion Optimization', text: 'A/B testing, UX audits and landing pages that sell.' },
  { icon: Mail, title: 'Email & SMS', text: 'Klaviyo flows and campaigns that drive 30%+ of revenue.' },
  { icon: Clapperboard, title: 'Creative Studio', text: 'Scroll-stopping ad creative, UGC and product photography.' },
  { icon: BarChart3, title: 'Analytics & Reporting', text: 'Clear dashboards, attribution and monthly growth reports.' },
]

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Growth built for the way <span className="font-serif font-normal italic text-primary">you</span> sell
            </>
          }
          description="Three specialised programs, one obsession: profitable, repeatable revenue growth for your store."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {coreServices.map((s) => (
            <article
              key={s.id}
              id={s.id}
              className={`flex flex-col rounded-3xl border p-8 ${
                s.featured ? 'border-foreground bg-foreground text-background' : 'border-border bg-card'
              }`}
            >
              <span
                className={`flex size-12 items-center justify-center rounded-2xl ${
                  s.featured ? 'bg-accent text-accent-foreground' : 'bg-primary/10 text-primary'
                }`}
              >
                <s.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">{s.title}</h3>
              <p className={`mt-3 leading-relaxed ${s.featured ? 'text-background/70' : 'text-muted-foreground'}`}>
                {s.description}
              </p>
              <ul className="mt-6 flex flex-col gap-3 border-t border-current/10 pt-6">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm">
                    <Check
                      className={`mt-0.5 size-4 shrink-0 ${s.featured ? 'text-accent' : 'text-primary'}`}
                      aria-hidden="true"
                    />
                    {p}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`mt-8 inline-flex h-11 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                  s.featured
                    ? 'bg-background text-foreground hover:bg-accent'
                    : 'border border-border hover:bg-muted'
                }`}
              >
                Get a {s.title.split(' ')[0]} plan
              </a>
            </article>
          ))}
        </div>

        <div className="mt-5 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c) => (
            <div key={c.title} className="bg-card p-7">
              <c.icon className="size-5 text-primary" aria-hidden="true" />
              <h3 className="mt-4 font-semibold">{c.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
