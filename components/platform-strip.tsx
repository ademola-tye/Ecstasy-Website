const platforms = [
  'Shopify',
  'Etsy',
  'Printify',
  'Printful',
  'Meta Ads',
  'Google Ads',
  'TikTok Shop',
  'Pinterest',
  'Klaviyo',
  'Amazon Merch',
  'Gelato',
  'GA4',
]

export function PlatformStrip() {
  return (
    <section aria-label="Platforms we work with" className="border-y border-border bg-card py-6">
      <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul className="flex shrink-0 animate-marquee items-center gap-12 pr-12">
          {[...platforms, ...platforms].map((p, i) => (
            <li
              key={`${p}-${i}`}
              aria-hidden={i >= platforms.length}
              className="flex items-center gap-12 whitespace-nowrap font-display text-lg font-semibold tracking-tight text-muted-foreground"
            >
              {p}
              <span className="size-1.5 rounded-full bg-primary/40" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
