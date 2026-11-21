import Link from 'next/link'
import { ArrowUpRight, Globe2, GraduationCap, Microscope, TrendingUp, type LucideIcon } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { coreServices } from '@/lib/site'

const icons: Record<(typeof coreServices)[number]['id'], LucideIcon> = {
  gprs: Globe2,
  guidance: GraduationCap,
  niche: Microscope,
  growth: TrendingUp,
}

export function CoreServices() {
  return (
    <section id="our-services" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title={
            <>
              Research and guidance for <span className="text-primary">every stage of your store.</span>
            </>
          }
          description="Whether you are choosing your first product or looking for your next opportunity, our services are designed to help you make clearer, better informed decisions."
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {coreServices.map((s) => {
            const Icon = icons[s.id]
            return (
              <li
                key={s.id}
                className="group flex flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-ink/10"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{s.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                <Link
                  href={s.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  {s.id === 'guidance' ? 'Get Started' : 'Learn More'}
                  <span className="sr-only">{` about ${s.name}`}</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
