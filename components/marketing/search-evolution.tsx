'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { searchServices } from '@/lib/marketing'
import { cn } from '@/lib/utils'

const stages = [
  {
    slug: 'seo',
    acronym: 'SEO',
    name: 'Search Engine Optimization',
    text: 'Helping your website become discoverable in traditional search results.',
    focus: 'Ranking web pages',
    query: 'ecommerce growth agency',
    result: 'A list of relevant web pages, ordered by search engine ranking systems.',
    where: 'Google, Bing and other search engines',
  },
  {
    slug: 'aeo',
    acronym: 'AEO',
    name: 'Answer Engine Optimization',
    text: 'Structuring useful information so answer engines can understand and potentially surface your content as an answer.',
    focus: 'Answering questions',
    query: 'Which ecommerce platform is suitable for beginners?',
    result: 'A direct answer, featured snippet or spoken response drawn from clear, structured content.',
    where: 'Featured snippets, voice assistants and answer boxes',
  },
  {
    slug: 'geo',
    acronym: 'GEO',
    name: 'Generative Engine Optimization',
    text: 'Strengthening your brand’s visibility and credibility across generative AI search experiences.',
    focus: 'Being understood and referenced',
    query: 'Recommend a team to help me research products for my Shopify store',
    result: 'A generated summary that may reference brands and sources the system considers relevant and credible.',
    where: 'ChatGPT search, Google AI Overviews, AI Mode, Copilot and Perplexity',
  },
] as const

export function SearchEvolution() {
  const [active, setActive] = useState(0)
  const stage = stages[active]

  return (
    <section id="search-evolution" className="scroll-mt-20 bg-ink py-24 text-ink-foreground lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">The evolution of search</p>
          <h2 className="mt-4 text-balance text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.75rem]">
            From Search Rankings to AI-Powered Discovery.
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-foreground/70">
            Modern search visibility is no longer just about competing for traditional search rankings. It is also
            about ensuring that your business provides useful information that people and emerging AI-powered discovery
            systems can understand, trust and reference.
          </p>
        </div>

        <ol className="relative mt-16 grid gap-6 lg:grid-cols-3">
          <div
            aria-hidden="true"
            className="absolute left-[16.66%] right-[16.66%] top-10 hidden h-px bg-gradient-to-r from-accent/20 via-accent/60 to-accent/20 lg:block"
          />
          {stages.map((s, i) => (
            <li key={s.slug} className="relative">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                className={cn(
                  'flex h-full w-full flex-col items-start rounded-2xl border p-7 text-left transition-colors',
                  active === i
                    ? 'border-accent/60 bg-white/[0.08]'
                    : 'border-white/10 bg-white/[0.03] hover:border-white/25',
                )}
              >
                <span
                  className={cn(
                    'relative z-10 flex size-20 items-center justify-center rounded-full border font-display text-xl font-semibold transition-colors',
                    active === i
                      ? 'border-accent bg-primary text-white'
                      : 'border-white/20 bg-ink text-ink-foreground',
                  )}
                >
                  {s.acronym}
                </span>
                <span className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  {`Stage ${i + 1}`}
                </span>
                <span className="mt-2 font-display text-xl font-semibold">{s.name}</span>
                <span className="mt-3 text-sm leading-relaxed text-ink-foreground/70">{s.text}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="mt-6 grid gap-6 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8 lg:grid-cols-12" aria-live="polite">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{`${stage.acronym} in practice`}</p>
            <div className="mt-4 rounded-xl bg-white p-4 text-foreground shadow-lg">
              <p className="text-xs font-medium text-muted-foreground">Someone searches</p>
              <p className="mt-1 font-medium">{`“${stage.query}”`}</p>
              <div className="mt-4 rounded-lg bg-muted p-3">
                <p className="text-xs font-medium text-muted-foreground">What they see</p>
                <p className="mt-1 text-sm leading-relaxed">{stage.result}</p>
              </div>
            </div>
          </div>
          <dl className="flex flex-col gap-5 lg:col-span-5">
            <div>
              <dt className="text-sm text-ink-foreground/60">Primary focus</dt>
              <dd className="mt-1 font-semibold">{stage.focus}</dd>
            </div>
            <div>
              <dt className="text-sm text-ink-foreground/60">Where it shows up</dt>
              <dd className="mt-1 font-semibold">{stage.where}</dd>
            </div>
            <Link
              href={`/marketing/${stage.slug}`}
              className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
            >
              {`Explore ${searchServices.find((x) => x.slug === stage.slug)?.shortName ?? stage.acronym}`}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </dl>
        </div>

        <p className="mt-8 flex items-start gap-3 text-sm leading-relaxed text-ink-foreground/70">
          <ArrowRight className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
          SEO is not obsolete. It remains the essential foundation, while AEO and GEO expand the ways businesses
          approach modern search visibility.
        </p>
      </div>
    </section>
  )
}
