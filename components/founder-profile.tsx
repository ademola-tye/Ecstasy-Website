import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const expertise = [
  ['Ecommerce Website Development', 'Shopify store design, customization, store optimization, and ecommerce setup.'],
  ['Digital Marketing', 'Marketing strategy, audience targeting, customer acquisition, and campaign planning.'],
  ['Brand Development', 'Brand positioning, online presence, business identity, and customer trust.'],
  ['Conversion Rate Optimization (CRO)', 'Improving website experiences, product pages, and customer journeys to increase conversions.'],
  ['SEO & Organic Growth', 'Search engine optimization, keyword research, content strategy, and improving online visibility.'],
  ['Paid Advertising', 'Campaign strategy, advertising optimization, audience research, and performance tracking.'],
  ['Email & Customer Retention Marketing', 'Email campaigns, automation, customer engagement, and retention strategies.'],
  ['Business Automation', 'Workflow automation, CRM integration, and systems that improve business efficiency.'],
  ['Market & Product Research', 'Identifying opportunities, understanding customer behavior, and developing competitive strategies.'],
]

export function FounderProfile() {
  return (
    <section id="founder" className="scroll-mt-24 border-t border-border py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="The person behind the work" title="Meet the Founder" />
        <div className="mt-12 grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-2xl border border-border bg-muted">
              <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Professional%20image-NU2h4PrmIinFpV7BpygwtZrVxArOSy.png" alt="AJIBADE ISRAEL OLUWADAMILARE, founder of Ecstasy Growth" className="aspect-[4/5] w-full object-cover object-center" />
            </div>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Founder · Ecstasy Growth</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Ecommerce Strategist · Website Designer · Digital Marketing Specialist · Online Business Growth Consultant</p>
            <h3 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">AJIBADE ISRAEL OLUWADAMILARE</h3>
            <div className="mt-7 flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
              <p>I was born in Nigeria and raised in the United Kingdom, giving me a diverse perspective and an international outlook on business, creativity, and digital innovation.</p>
              <p>I&apos;m an ecommerce website designer, digital marketer, and online business growth consultant passionate about helping entrepreneurs, startups, and established businesses build powerful online brands.</p>
              <p>My work goes beyond designing visually appealing websites. I focus on creating strategic ecommerce experiences that combine professional design, user experience, conversion optimization, and effective marketing to help businesses attract customers, generate sales, and grow sustainably.</p>
            </div>
            <h4 className="mt-9 text-lg font-semibold">Areas of expertise</h4>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {expertise.map(([title, description]) => <li key={title} className="border-l-2 border-primary/40 pl-4"><h5 className="text-sm font-semibold">{title}</h5><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p></li>)}
            </ul>
            <p className="mt-8 leading-relaxed text-muted-foreground">My approach is built around one simple principle: a successful online business needs more than just a website; it needs the right strategy, technology, branding, and marketing working together. Through my work at Ecstasy Growth, I aim to help businesses turn ideas into professional digital experiences and transform their online presence into a stronger business asset. I&apos;m continuously learning, adapting to new technologies, and exploring innovative ways to help brands compete and grow in an evolving digital marketplace.</p>
            <blockquote className="mt-8 border-l-2 border-primary bg-muted/60 px-6 py-5 font-display text-lg font-medium leading-relaxed">“My mission is simple: Build better digital experiences, create meaningful business growth, and help ambitious brands reach their full potential.”</blockquote>
            <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-ink">Work With Me <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
          </div>
        </div>
        <dl className="mt-16 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
          {[
            ['Projects Successfully Completed', '75+', 'Verified figures will be added when available'],
            ['Businesses & Brands Supported', '50+', 'Verified figures will be added when available'],
            ['Countries & Markets Served', '15+', 'Verified figures will be added when available'],
          ].map(([label, value, note]) => (
            <div key={label} className="bg-card p-6 sm:p-8">
              <dt className="text-sm font-semibold">{label}</dt>
              <dd className="mt-3 font-display text-3xl font-semibold text-primary">{value}</dd>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{note}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
