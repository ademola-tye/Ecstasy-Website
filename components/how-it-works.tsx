import { SectionHeading } from '@/components/section-heading'

const steps = [
  { title: 'Get in Touch', text: 'Tell us about your ecommerce business, goals and interests.' },
  { title: 'Understand Your Needs', text: 'We learn about your business stage, preferred market and research requirements.' },
  { title: 'Research and Explore', text: 'We help you explore relevant product opportunities and market insights.' },
  { title: 'Take the Next Step', text: 'Use the insights to make more informed decisions about your ecommerce journey.' },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 border-y border-border bg-muted py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="How It Works"
          title="A simple, four step process"
          description="From your first message to a clearer direction, here is how we work with you."
        />

        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent lg:block"
          />
        <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="relative flex flex-col items-start lg:items-center lg:text-center">
              <span className="relative flex size-14 items-center justify-center rounded-full border-4 border-muted bg-primary font-display text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/25">
                {i + 1}
              </span>
              <div className="mt-6 w-full flex-1 rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-lg hover:shadow-ink/5">
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  )
}
