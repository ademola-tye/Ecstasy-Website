import type { ReactNode } from 'react'
import { Check } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { defaultPlan, type Phase } from '@/lib/services'

export function Roadmap({
  phases = defaultPlan,
  eyebrow = 'Your first 90 days',
  title = (
    <>
      A growth plan in three clear stages: <span className="text-accent">30, 60 and 90 days.</span>
    </>
  ),
  description = 'You always know what we are working on, why it matters and what results to expect next. No vague promises, just milestones.',
}: {
  phases?: Phase[]
  eyebrow?: string
  title?: ReactNode
  description?: string
}) {
  return (
    <section id="roadmap" className="scroll-mt-20 bg-ink py-24 text-ink-foreground lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading inverted eyebrow={eyebrow} title={title} description={description} />

        <ol className="mt-16 grid gap-5 lg:grid-cols-3">
          {phases.map((p, i) => (
            <li
              key={p.day}
              className={`flex flex-col rounded-2xl border p-8 ${
                i === 2 ? 'border-primary bg-primary' : 'border-ink-foreground/10 bg-ink-foreground/[0.03]'
              }`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-display text-6xl font-semibold tracking-tight">
                  {p.day}
                  <span className="ml-2 text-lg font-medium text-ink-foreground/60">days</span>
                </p>
                <span className="rounded-md border border-ink-foreground/20 px-2.5 py-1 text-xs text-ink-foreground/75">
                  {p.range}
                </span>
              </div>
              <h3 className="mt-8 text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-foreground/70">{p.summary}</p>
              <ul className="mt-6 flex flex-col gap-3 border-t border-ink-foreground/15 pt-6">
                {p.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <Check className={`mt-0.5 size-4 shrink-0 ${i === 2 ? 'text-white' : 'text-accent'}`} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
