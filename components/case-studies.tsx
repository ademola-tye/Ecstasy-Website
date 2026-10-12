'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowRight, Check } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { cases } from '@/lib/cases'

export function CaseStudies({ showHeading = true }: { showHeading?: boolean }) {
  const [activeId, setActiveId] = useState(cases[0].id)
  const c = cases.find((x) => x.id === activeId) ?? cases[0]

  return (
    <section id="results" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <SectionHeading
            eyebrow="Client results"
            title={
              <>
                Real stores. Real numbers. <span className="text-primary">Measured in days.</span>
              </>
            }
            description="Every engagement runs on a 30, 60 or 90 day plan. Here is what that looked like for four of our clients."
          />
        )}

        <div role="tablist" aria-label="Case studies" className={`flex flex-wrap gap-2 ${showHeading ? 'mt-12' : ''}`}>
          {cases.map((item) => (
            <button
              key={item.id}
              role="tab"
              type="button"
              id={`tab-${item.id}`}
              aria-selected={activeId === item.id}
              aria-controls={`panel-${item.id}`}
              onClick={() => setActiveId(item.id)}
              className={`rounded-md border px-4 py-2.5 text-sm font-medium transition-colors ${
                activeId === item.id
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-muted-foreground hover:text-foreground'
              }`}
            >
              {item.tab}
              <span className={`ml-2 text-xs ${activeId === item.id ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                {item.timeframe}
              </span>
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`panel-${c.id}`}
          aria-labelledby={`tab-${c.id}`}
          className="mt-6 grid overflow-hidden rounded-2xl border border-border bg-card lg:grid-cols-2"
        >
          <div className="relative aspect-[4/3] bg-muted lg:aspect-auto">
            <Image src={c.image || '/placeholder.svg'} alt={c.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            <span className="absolute left-5 top-5 rounded-md bg-card px-3 py-1.5 text-xs font-semibold shadow-sm">
              {`Results in ${c.timeframe}`}
            </span>
          </div>
          <div className="flex flex-col p-8 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{c.tab}</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight">{c.summary}</h3>
            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-display text-6xl font-semibold tracking-tight text-primary">{c.headline}</span>
              <span className="text-muted-foreground">{c.metric}</span>
            </div>
            <div className="mt-6 flex items-center gap-4 rounded-xl bg-muted p-4">
              <div>
                <p className="text-xs text-muted-foreground">Before</p>
                <p className="font-display text-xl font-semibold">{c.before}</p>
              </div>
              <ArrowRight className="size-4 text-muted-foreground" aria-hidden="true" />
              <div>
                <p className="text-xs text-muted-foreground">After {c.timeframe}</p>
                <p className="font-display text-xl font-semibold text-primary">{c.after}</p>
              </div>
              <p className="ml-auto text-right text-xs text-muted-foreground">{c.unit}</p>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">The challenge: </span>
              {c.challenge}
            </p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {c.actions.map((a) => (
                <li key={a} className="flex items-start gap-3 text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
