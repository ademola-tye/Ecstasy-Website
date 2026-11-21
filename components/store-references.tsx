'use client'

import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

type StoreReference = { name: string; category: string; url: string; kind: 'Shopify' | 'Etsy'; descriptor: string }

export const storeReferences: StoreReference[] = [
  { name: 'Hiut Denim', category: 'Denim & apparel', url: 'https://hiutdenim.co.uk/', kind: 'Shopify', descriptor: 'Made in Wales' },
  { name: 'tentree', category: 'Sustainable apparel', url: 'https://www.tentree.com/', kind: 'Shopify', descriptor: 'Apparel · Outdoors' },
  { name: 'Maguire Shoes', category: 'Footwear', url: 'https://maguireshoes.com/', kind: 'Shopify', descriptor: 'Independent footwear' },
  { name: 'The Outrage', category: 'Apparel & accessories', url: 'https://www.theoutrage.com/', kind: 'Shopify', descriptor: 'Cause-driven style' },
  { name: 'United By Blue', category: 'Outdoor goods', url: 'https://unitedbyblue.com/', kind: 'Shopify', descriptor: 'Outdoor · Lifestyle' },
  { name: 'Manitobah', category: 'Footwear', url: 'https://www.manitobah.com/', kind: 'Shopify', descriptor: 'Indigenous-owned' },
  { name: 'Velasca', category: 'Luxury footwear', url: 'https://www.velasca.com/', kind: 'Shopify', descriptor: 'Italian craftsmanship' },
  { name: 'Troubadour', category: 'Bags & accessories', url: 'https://www.troubadourgoods.com/', kind: 'Shopify', descriptor: 'Modern carry goods' },
  { name: 'Healthy Roots Dolls', category: 'Toys & dolls', url: 'https://healthyrootsdolls.com/', kind: 'Shopify', descriptor: 'Dolls · Play' },
  { name: 'Lunchskins', category: 'Reusable food storage', url: 'https://lunchskins.com/', kind: 'Shopify', descriptor: 'Everyday essentials' },
  { name: 'CaitlynMinimalist', category: 'Jewelry', url: 'https://www.etsy.com/shop/CaitlynMinimalist', kind: 'Etsy', descriptor: 'Minimal jewelry' },
  { name: 'GiftsToEngrave', category: 'Personalized gifts', url: 'https://www.etsy.com/shop/GiftsToEngrave', kind: 'Etsy', descriptor: 'Engraved keepsakes' },
  { name: 'OuferJewelry', category: 'Jewelry', url: 'https://www.etsy.com/shop/OuferJewelry', kind: 'Etsy', descriptor: 'Jewelry · Accessories' },
  { name: 'UpTopNorth', category: 'Apparel & gifts', url: 'https://www.etsy.com/shop/UpTopNorth', kind: 'Etsy', descriptor: 'North-inspired goods' },
  { name: 'WarungBeads', category: 'Beaded jewelry', url: 'https://www.etsy.com/shop/WarungBeads', kind: 'Etsy', descriptor: 'Handmade beads' },
  { name: 'ModPawsUS', category: 'Pet accessories', url: 'https://www.etsy.com/shop/ModPawsUS', kind: 'Etsy', descriptor: 'Pet · Home' },
  { name: 'Ferkos Fine Jewelry', category: 'Fine jewelry', url: 'https://www.etsy.com/shop/FerkosFineJewelry', kind: 'Etsy', descriptor: 'Fine jewelry' },
  { name: 'BOSPHORUSGOLD', category: 'Jewelry', url: 'https://www.etsy.com/shop/BOSPHORUSGOLD', kind: 'Etsy', descriptor: 'Gold jewelry' },
  { name: 'WisconsinKrafts', category: 'Handmade crafts', url: 'https://www.etsy.com/shop/WisconsinKrafts', kind: 'Etsy', descriptor: 'Handmade · Home' },
  { name: 'PersonalizationMall', category: 'Personalized gifts', url: 'https://www.etsy.com/shop/PersonalizationMall', kind: 'Etsy', descriptor: 'Personalized gifting' },
]

const filters = ['All Projects', 'Shopify', 'Etsy', 'eCommerce', 'Website Design'] as const

function ReferenceGrid({ items }: { items: StoreReference[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((store, index) => (
        <li key={store.name}>
          <a href={store.url} target="_blank" rel="noopener noreferrer" className="group flex h-full min-h-56 flex-col justify-between overflow-hidden rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-ink/10">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{store.kind} reference</span>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">{store.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{store.category}</p>
              </div>
              <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>
            <div className="mt-8 flex items-end justify-between border-t border-border pt-4">
              <span className="text-sm font-medium text-muted-foreground">{store.descriptor}</span>
              <span className="text-xs text-muted-foreground">{String(index + 1).padStart(2, '0')}</span>
            </div>
            <span className="sr-only">Visit {store.name} (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function StoreReferences() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>('All Projects')
  const shown = useMemo(() => storeReferences.filter((store) => {
    if (activeFilter === 'All Projects' || activeFilter === 'eCommerce' || activeFilter === 'Website Design') return true
    return store.kind === activeFilter
  }), [activeFilter])
  const shopify = shown.filter((store) => store.kind === 'Shopify')
  const etsy = shown.filter((store) => store.kind === 'Etsy')

  return (
    <section id="portfolio" className="scroll-mt-24 border-t border-border bg-muted/50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Store inspiration" title="Selected Work & eCommerce Experiences" description="Explore a collection of digital storefronts, creative projects and eCommerce experiences. Discover the possibilities of thoughtful design, strategic execution and online business development." />
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">These independent stores are provided as public reference examples only. They are not represented as Ecstasy Growth client projects or endorsements.</p>
        <div className="mt-9 flex flex-wrap gap-2" role="group" aria-label="Filter store references">
          {filters.map((filter) => (
            <button key={filter} type="button" aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)} className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${activeFilter === filter ? 'border-ink bg-ink text-ink-foreground' : 'border-border bg-card text-muted-foreground hover:text-foreground'}`}>
              {filter}
            </button>
          ))}
        </div>
        {shopify.length > 0 && <div className="mt-14"><div className="mb-6 flex items-end justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">01 / Platform references</p><h3 className="mt-2 font-display text-2xl font-semibold">Shopify store references</h3></div><span className="text-sm text-muted-foreground">{shopify.length} examples</span></div><ReferenceGrid items={shopify} /></div>}
        {etsy.length > 0 && <div className="mt-16"><div className="mb-6 flex items-end justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">02 / Marketplace references</p><h3 className="mt-2 font-display text-2xl font-semibold">Etsy shop references</h3></div><span className="text-sm text-muted-foreground">{etsy.length} examples</span></div><ReferenceGrid items={etsy} /></div>}
      </div>
    </section>
  )
}
