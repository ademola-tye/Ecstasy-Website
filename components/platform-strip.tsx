const platforms = [
  'Shopify',
  'Etsy',
  'Meta Ads',
  'Google Ads',
  'TikTok Shop',
  'Pinterest',
  'Klaviyo',
  'WooCommerce',
  'Amazon',
  'GA4',
]

export function PlatformStrip() {
  return (
    <section aria-label="Platforms we work with" className="border-y border-border bg-foreground py-6 text-background">
      <div className="relative flex overflow-hidden">
        <ul className="flex shrink-0 animate-marquee items-center gap-12 pr-12">
          {[...platforms, ...platforms].map((p, i) => (
            <li
              key={`${p}-${i}`}
              aria-hidden={i >= platforms.length}
              className="flex items-center gap-12 whitespace-nowrap text-xl font-medium tracking-tight text-background/80"
            >
              {p}
              <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
