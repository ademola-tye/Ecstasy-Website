import { SectionHeading } from '@/components/section-heading'

const steps = [
  {
    n: '01',
    title: 'Free store audit',
    text: 'We dig into your traffic, listings, ads and funnel to uncover the biggest revenue leaks and quick wins.',
    time: 'Week 1',
  },
  {
    n: '02',
    title: 'Custom growth plan',
    text: 'You get a clear 90-day roadmap with priorities, budgets, KPIs and the exact channels we will scale.',
    time: 'Week 2',
  },
  {
    n: '03',
    title: 'Launch & optimize',
    text: 'We ship pages, campaigns and creative fast, then test relentlessly to lower costs and lift conversions.',
    time: 'Weeks 3–8',
  },
  {
    n: '04',
    title: 'Scale profitably',
    text: 'Winning campaigns get more budget, retention flows kick in and monthly reports keep you in the loop.',
    time: 'Ongoing',
  },
]

export function Process() {
  return (
    <section id="process" className="scroll-mt-20 bg-foreground py-24 text-background lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          inverted
          eyebrow="How it works"
          title={
            <>
              A simple path from <span className="font-serif font-normal italic text-accent">stuck</span> to scaling
            </>
          }
          description="No long contracts, no guesswork. Just a proven four-step system we have refined across 500+ stores."
        />

        <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-background/10 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.n} className="flex flex-col bg-foreground p-8">
              <div className="flex items-center justify-between">
                <span className="font-serif text-5xl italic text-accent">{s.n}</span>
                <span className="rounded-full border border-background/20 px-3 py-1 text-xs text-background/70">
                  {s.time}
                </span>
              </div>
              <h3 className="mt-10 text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-background/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
