import { BookOpen, Compass, Headset, Lightbulb, Microscope, UserCheck } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const points = [
  {
    icon: Microscope,
    title: 'Research-driven approach',
    text: 'We emphasize informed decisions rather than random product selection.',
  },
  {
    icon: UserCheck,
    title: 'Tailored guidance',
    text: "Recommendations and research consider each business's needs and goals.",
  },
  {
    icon: Lightbulb,
    title: 'Better market understanding',
    text: 'Explore demand, competition and potential opportunities.',
  },
  {
    icon: BookOpen,
    title: 'Beginner-friendly approach',
    text: 'We make ecommerce concepts easier to understand.',
  },
  {
    icon: Compass,
    title: 'Practical direction',
    text: 'We focus on useful insights that help entrepreneurs plan their next steps.',
  },
  {
    icon: Headset,
    title: 'Communication and support',
    text: 'It is easy to reach our team and discuss your needs on WhatsApp or email.',
  },
]

export function WhyChoose() {
  return (
    <section id="why-ecstasy" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Ecstasy Growth"
          title="Why Work With Ecstasy Growth?"
          description="We believe good ecommerce decisions start with good information. Here is what you can expect when you work with us."
        />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {points.map((p) => (
            <li key={p.title} className="group bg-card p-8 transition-colors hover:bg-primary/[0.03]">
              <span className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform group-hover:scale-105">
                <p.icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
