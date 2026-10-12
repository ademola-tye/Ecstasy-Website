export type CaseStudy = {
  id: string
  tab: string
  headline: string
  metric: string
  before: string
  after: string
  unit: string
  timeframe: '30 days' | '60 days' | '90 days'
  image: string
  alt: string
  summary: string
  challenge: string
  actions: string[]
}

export const cases: CaseStudy[] = [
  {
    id: 'pod',
    tab: 'Print on Demand',
    headline: '+271%',
    metric: 'Revenue growth',
    before: '$2.1K',
    after: '$7.8K',
    unit: 'Monthly revenue',
    timeframe: '30 days',
    image: '/images/case-pod.png',
    alt: 'Print on demand t-shirts, mug and tote bag styled on a grey surface',
    summary: 'A POD apparel shop that stopped guessing.',
    challenge: 'Over 400 designs live, fewer than 10 selling, and margins squeezed by the wrong production partner.',
    actions: [
      'Cut the catalogue to three high intent niches',
      'Produced 40 new designs with lifestyle mockups',
      'Moved production to a cheaper, faster partner mix',
    ],
  },
  {
    id: 'etsy',
    tab: 'Etsy Shop',
    headline: '+348%',
    metric: 'Organic traffic',
    before: '2.5K',
    after: '11.2K',
    unit: 'Monthly visits',
    timeframe: '60 days',
    image: '/images/case-etsy.png',
    alt: 'Handcrafted gold jewellery and engraved gifts on linen',
    summary: 'A jewellery shop that finally got found.',
    challenge: 'Beautiful products buried on page nine of Etsy search, with thumbnails that nobody clicked.',
    actions: [
      'Keyword research and rewrites across 140 listings',
      'New thumbnail direction for every best seller',
      'Etsy Ads limited to profitable listings only',
    ],
  },
  {
    id: 'dropshipping',
    tab: 'Dropshipping',
    headline: '$21K',
    metric: 'Monthly revenue from zero',
    before: '$0',
    after: '$21K',
    unit: 'Monthly revenue',
    timeframe: '90 days',
    image: '/images/case-dropshipping.png',
    alt: 'Modern tech gadgets styled on a clean surface',
    summary: 'From no sales to a profitable gadget brand.',
    challenge: 'A brand new store with generic listings and ad spend burning with no return.',
    actions: [
      'Rebuilt product pages with benefit led copy and proof',
      'Launched creative tested Meta and TikTok funnels',
      'Added bundles and post purchase upsells',
    ],
  },
  {
    id: 'handmade',
    tab: 'Handmade Brand',
    headline: '+1.7k%',
    metric: 'Sales growth',
    before: '$500',
    after: '$9.4K',
    unit: 'Monthly sales',
    timeframe: '90 days',
    image: '/images/case-handmade.png',
    alt: 'Artisan candles in amber jars and ceramic vessels',
    summary: 'An artisan candle maker turned direct to consumer brand.',
    challenge: 'Strong craft but no brand story, no email list and sales relying on weekend markets.',
    actions: [
      'Built a Shopify store and brand identity',
      'Ran influencer seeding and UGC campaigns',
      'Launched Klaviyo flows now driving 34% of revenue',
    ],
  },
]
