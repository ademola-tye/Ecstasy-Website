import { Boxes, Rocket, Scale, ShoppingBag, Sprout, Truck } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const audiences = [
  { icon: Rocket, text: 'People interested in starting an ecommerce business' },
  { icon: Sprout, text: 'Beginners who need direction with product selection' },
  { icon: ShoppingBag, text: 'Shopify store owners searching for better product opportunities' },
  { icon: Truck, text: 'Dropshipping entrepreneurs' },
  { icon: Boxes, text: 'Established online sellers exploring new niches' },
  { icon: Scale, text: 'Entrepreneurs looking to make more informed business decisions' },
]

export function WhoWeHelp() {
  return (
    <section id="who-we-help" className="scroll-mt-20 border-t border-border bg-muted py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Who We Help"
            title="Built for entrepreneurs at every stage"
            description="Ecstasy Growth works with a wide range of ecommerce entrepreneurs, from people exploring their very first idea to experienced sellers looking for what comes next."
          />
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {audiences.map((a) => (
            <li
              key={a.text}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-ink/5"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <a.icon className="size-5" aria-hidden="true" />
              </span>
              <p className="pt-2 text-sm font-medium leading-relaxed">{a.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
