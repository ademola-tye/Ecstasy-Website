import { ArrowUpRight, Mail } from 'lucide-react'

const proof = [
  { value: '95%', label: 'Satisfaction rate' },
  { value: '$2M+', label: 'Revenue created' },
  { value: '5+', label: 'Years experience' },
]

export function FinalCta() {
  return (
    <section id="contact" className="scroll-mt-20 px-4 pb-24 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-primary px-6 py-16 text-primary-foreground sm:px-12 lg:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-accent/40 blur-3xl" />
        <div className="relative grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 className="text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
              Ready to scale your ecommerce business into{' '}
              <span className="font-serif font-normal italic">ecstasy?</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/85">
              Book a free strategy call. We will analyze your store and build a personalized growth plan — yours to
              keep, either way.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="mailto:hello@ecstasy.agency?subject=Free%20Store%20Audit"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-6 text-base font-medium text-background transition-transform hover:-translate-y-0.5"
              >
                Book my free store audit
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="mailto:hello@ecstasy.agency"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-primary-foreground/40 px-6 text-base font-medium transition-colors hover:bg-primary-foreground/10"
              >
                <Mail className="size-4" aria-hidden="true" />
                hello@ecstasy.agency
              </a>
            </div>
            <p className="mt-6 text-sm text-primary-foreground/75">Join 500+ successful ecommerce businesses.</p>
          </div>
          <dl className="grid grid-cols-3 gap-4 lg:col-span-4 lg:grid-cols-1">
            {proof.map((p) => (
              <div key={p.label} className="border-t border-primary-foreground/30 pt-4">
                <dd className="text-3xl font-semibold tracking-tight sm:text-4xl">{p.value}</dd>
                <dt className="mt-1 text-sm text-primary-foreground/80">{p.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
