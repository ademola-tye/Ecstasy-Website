import Link from 'next/link'
import { getMarketingService } from '@/lib/marketing'
import { SectionHeading } from '@/components/section-heading'

const roles = [
  { slug: 'google-ranking', text: 'Helps customers discover businesses through local and relevant searches.' },
  { slug: 'seo', text: 'Strengthens organic website visibility.' },
  { slug: 'aeo', text: 'Improves the structure and usefulness of answers within search experiences.' },
  { slug: 'geo', text: 'Develops visibility opportunities across AI-powered discovery.' },
  { slug: 'email-marketing', text: 'Helps businesses nurture interested audiences.' },
  { slug: 'social-media-marketing', text: 'Builds brand awareness and engagement.' },
  { slug: 'paid-advertising', text: 'Helps businesses reach selected audiences.' },
  { slug: 'promotional-campaigns', text: 'Encourages customer action through relevant offers.' },
]

export function IntegratedApproach() {
  return (
    <section className="bg-muted py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our integrated approach"
          title={
            <>
              One Business. <span className="text-primary">Multiple Growth Opportunities.</span>
            </>
          }
          description="Marketing strategies are strongest when they support each other. The right combination depends on each business’s objectives, audience and budget, and we help you choose it."
        />

        <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {roles.map((r) => {
            const s = getMarketingService(r.slug)
            if (!s) return null
            return (
              <li key={r.slug} className="bg-card">
                <Link href={`/marketing/${s.slug}`} className="group flex h-full flex-col p-6 transition-colors hover:bg-background">
                  <s.icon className="size-5 text-primary" aria-hidden="true" />
                  <span className="mt-4 font-semibold group-hover:text-primary">{s.shortName}</span>
                  <span className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.text}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
