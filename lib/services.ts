import { HandHeart, Package, Shirt, Store, type LucideIcon } from 'lucide-react'

export type Phase = {
  day: '30' | '60' | '90'
  range: string
  title: string
  summary: string
  items: string[]
}

export type Faq = { q: string; a: string }

export type Service = {
  slug: string
  name: string
  short: string
  icon: LucideIcon
  image: string
  imageAlt: string
  headline: string
  intro: string
  stats: { value: string; label: string }[]
  challenges: string[]
  pillars: { title: string; items: string[] }[]
  plan: Phase[]
  platforms: string[]
  caseId: string
  faqs: Faq[]
}

export const defaultPlan: Phase[] = [
  {
    day: '30',
    range: 'Day 1 to 30',
    title: 'Foundation',
    summary: 'We fix what is leaking money and set up the tracking that every later decision depends on.',
    items: [
      'Full audit of store, listings, ads and analytics',
      'Conversion tracking and attribution set up correctly',
      'Quick wins shipped on your highest traffic pages',
      'First test campaigns live with clear KPIs',
    ],
  },
  {
    day: '60',
    range: 'Day 31 to 60',
    title: 'Momentum',
    summary: 'With clean data in hand we double down on what works and cut what does not.',
    items: [
      'Winning creatives and products get more budget',
      'A/B tests on offers, pages and pricing',
      'Email and SMS flows built and switched on',
      'SEO and listing improvements start compounding',
    ],
  },
  {
    day: '90',
    range: 'Day 61 to 90',
    title: 'Scale',
    summary: 'Profitable channels are scaled, new ones are opened and the next quarter is mapped out.',
    items: [
      'Budgets scaled on proven, profitable campaigns',
      'New channels and marketplaces tested',
      'Retention and repeat purchase programs running',
      'Quarterly roadmap and seasonal plan delivered',
    ],
  },
]

export const services: Service[] = [
  {
    slug: 'dropshipping',
    name: 'Dropshipping Growth',
    short: 'Turn a generic store into a profitable brand with validated products, stronger offers and ads that scale.',
    icon: Package,
    image: '/images/case-dropshipping.png',
    imageAlt: 'Modern tech gadgets styled on a clean surface',
    headline: 'Dropshipping stores built to last, not just to test.',
    intro:
      'Most dropshipping stores fail for the same reasons: copied products, thin offers and ad accounts that burn cash before the data matures. We treat your store like a real brand. That means validated products, pages that build trust, offers that lift order value and paid media that scales without collapsing your margin.',
    stats: [
      { value: '4.6x', label: 'Average blended ROAS' },
      { value: '38%', label: 'Lower cost per purchase' },
      { value: '2.9%', label: 'Average store conversion rate' },
    ],
    challenges: [
      'Ad spend is going out every day but sales are inconsistent',
      'Competitors copy your winning product within a week',
      'Visitors land, look around and leave without buying',
      'Shipping delays are hurting reviews and repeat orders',
      'You are not sure which numbers actually matter',
      'Scaling budget always seems to kill your ROAS',
    ],
    pillars: [
      {
        title: 'Product research and validation',
        items: [
          'Data led product discovery across TikTok, Meta Ad Library and marketplaces',
          'Margin, shipping and competition scoring before you spend a penny',
          'Supplier vetting, sample checks and fulfilment audits',
        ],
      },
      {
        title: 'Store and offer build',
        items: [
          'Benefit led product pages with real social proof',
          'Bundles, volume breaks and post purchase upsells',
          'Checkout, speed and mobile experience optimisation',
        ],
      },
      {
        title: 'Paid acquisition',
        items: [
          'Meta, TikTok and Google campaigns structured for scale',
          'Weekly creative testing with UGC and motion ads',
          'Budget scaling rules tied to contribution margin',
        ],
      },
      {
        title: 'Retention and margin',
        items: [
          'Klaviyo welcome, abandoned cart and winback flows',
          'Private label and custom packaging roadmap',
          'Monthly profit reporting, not just revenue',
        ],
      },
    ],
    plan: [
      {
        day: '30',
        range: 'Day 1 to 30',
        title: 'Validate and fix',
        summary: 'We confirm your product has legs and remove every reason a visitor would not buy.',
        items: [
          'Product, margin and supplier audit',
          'Rebuilt product page and offer stack',
          'Pixel, CAPI and GA4 tracking verified',
          'First 15 to 20 ad creatives in testing',
        ],
      },
      {
        day: '60',
        range: 'Day 31 to 60',
        title: 'Find the winners',
        summary: 'Creative and audience testing tells us exactly where your profitable customers are.',
        items: [
          'Winning angles moved into scaling campaigns',
          'Bundles and upsells raise average order value',
          'Abandoned cart and welcome flows live',
          'Second product or variant tested',
        ],
      },
      {
        day: '90',
        range: 'Day 61 to 90',
        title: 'Scale with control',
        summary: 'Budget goes up on rules, not hope, and the store starts to look like a real brand.',
        items: [
          'Daily budget scaled against margin targets',
          'TikTok or Google opened as a second channel',
          'Custom packaging and branding plan',
          'Q4 and next quarter growth roadmap',
        ],
      },
    ],
    platforms: ['Shopify', 'Meta Ads', 'TikTok Ads', 'Google Ads', 'Klaviyo', 'AutoDS', 'CJ Dropshipping', 'Zendrop', 'GA4'],
    caseId: 'dropshipping',
    faqs: [
      {
        q: 'Do you find products for me?',
        a: 'Yes. Product research is part of every dropshipping engagement. We score products on margin, shipping time, competition and creative potential before we recommend anything.',
      },
      {
        q: 'How much ad spend do I need?',
        a: 'We recommend at least 30 to 50 USD per day for testing. Below that the data takes too long to mature and decisions become guesswork.',
      },
      {
        q: 'Can you help me move to private label?',
        a: 'Yes. Once a product proves itself we help you source branded packaging, custom inserts and eventually private label versions so competitors cannot copy you.',
      },
    ],
  },
  {
    slug: 'etsy',
    name: 'Etsy Marketing',
    short: 'Rank higher in Etsy search, win more clicks and turn browsers into loyal buyers with optimised listings and Etsy Ads.',
    icon: Store,
    image: '/images/case-etsy.png',
    imageAlt: 'Handcrafted gold jewellery and engraved gifts on linen',
    headline: 'Get found on Etsy, then get chosen.',
    intro:
      'Etsy is a search engine first and a marketplace second. Beautiful products buried on page nine sell nothing. We combine deep keyword research, listing structure, thumbnail strategy and careful Etsy Ads management so your shop ranks for the searches buyers actually make, wins the click and converts. We also protect what makes your shop special, so growth never feels generic.',
    stats: [
      { value: '+348%', label: 'Average organic traffic lift' },
      { value: '3.1x', label: 'Average Etsy Ads ROAS' },
      { value: '72%', label: 'Shops reaching Star Seller' },
    ],
    challenges: [
      'Your listings get views but very few favourites or sales',
      'You are not sure which keywords and tags to use',
      'Etsy Ads spend money without clear returns',
      'Your thumbnails blend in with every other shop',
      'Sales spike in Q4 then disappear for months',
      'Reviews are slow and repeat buyers are rare',
    ],
    pillars: [
      {
        title: 'Etsy SEO',
        items: [
          'Keyword research using search volume and competition data',
          'Titles, all 13 tags and attributes written for ranking',
          'Category, variations and shop section structure',
        ],
      },
      {
        title: 'Listing conversion',
        items: [
          'Thumbnail direction designed to win the click',
          'Photo order, video and description rewrites',
          'Pricing, free shipping thresholds and personalisation',
        ],
      },
      {
        title: 'Etsy Ads and Offsite Ads',
        items: [
          'Listing level ad budgets based on real profitability',
          'Weekly pruning of listings that waste spend',
          'Offsite Ads strategy so fees work in your favour',
        ],
      },
      {
        title: 'Shop health and loyalty',
        items: [
          'Star Seller tracking: messages, shipping and reviews',
          'Review request and thank you note systems',
          'Coupons, abandoned cart and favourite offers',
        ],
      },
    ],
    plan: [
      {
        day: '30',
        range: 'Day 1 to 30',
        title: 'Research and rebuild',
        summary: 'We find the searches your buyers make and rebuild your best listings around them.',
        items: [
          'Full shop and competitor audit',
          'Keyword map for every listing',
          'Top 20 listings rewritten and retagged',
          'New thumbnail direction for best sellers',
        ],
      },
      {
        day: '60',
        range: 'Day 31 to 60',
        title: 'Rank and refine',
        summary: 'Rankings start climbing, so we push ads behind the listings that convert.',
        items: [
          'Remaining listings optimised in batches',
          'Etsy Ads restructured around profitable listings',
          'Review and repeat buyer system live',
          'Seasonal keywords added ahead of demand',
        ],
      },
      {
        day: '90',
        range: 'Day 61 to 90',
        title: 'Expand the shop',
        summary: 'With a stable ranking base, we grow through new listings and new channels.',
        items: [
          'New listing roadmap based on search gaps',
          'Pinterest traffic driving to top listings',
          'Shopify or email list for repeat customers',
          'Holiday and Q4 listing calendar',
        ],
      },
    ],
    platforms: ['Etsy', 'Etsy Ads', 'Offsite Ads', 'eRank', 'Marmalead', 'EverBee', 'Pinterest', 'Canva', 'Shopify'],
    caseId: 'etsy',
    faqs: [
      {
        q: 'Will changing my listings hurt my current rankings?',
        a: 'We update in controlled batches and never touch your top sellers without a plan. Listings with strong history are refined carefully so you keep the momentum you already have.',
      },
      {
        q: 'Do I have to run Etsy Ads?',
        a: 'No. Many shops grow on organic search alone. When ads make sense we start small and only scale listings that return a profit after Etsy fees.',
      },
      {
        q: 'Do you work with print on demand Etsy shops?',
        a: 'Yes. A large share of our Etsy clients sell print on demand products. See our Print on Demand service for how we handle design volume and production.',
      },
    ],
  },
  {
    slug: 'print-on-demand',
    name: 'Print on Demand',
    short: 'Launch and scale POD brands with niche research, design systems that sell and production partners that deliver.',
    icon: Shirt,
    image: '/images/case-pod.png',
    imageAlt: 'Print on demand t-shirts, mug and tote bag styled on a grey surface',
    headline: 'Print on demand brands with designs people actually buy.',
    intro:
      'Print on demand looks easy until you have uploaded 300 designs and sold eleven. Winning in POD comes down to three things: choosing niches with real buying intent, producing designs fast without losing quality, and getting those designs in front of buyers on the right marketplaces. We run all three for you across Etsy, Shopify, Amazon Merch and TikTok Shop.',
    stats: [
      { value: '40+', label: 'Designs produced per month' },
      { value: '+271%', label: 'Average revenue lift in 30 days' },
      { value: '34%', label: 'Average gross margin protected' },
    ],
    challenges: [
      'You have hundreds of designs but only a handful sell',
      'Picking niches feels like guessing',
      'Mockups look the same as every other shop',
      'Production partner margins leave very little profit',
      'You worry about trademark and copyright strikes',
      'You cannot keep up with trends fast enough',
    ],
    pillars: [
      {
        title: 'Niche and trend research',
        items: [
          'Buyer intent niche scoring across Etsy, Amazon and TikTok',
          'Seasonal and evergreen trend calendars',
          'Trademark screening on every phrase and design',
        ],
      },
      {
        title: 'Design production',
        items: [
          'Monthly design batches built around proven formats',
          'Lifestyle mockups and short video for every product',
          'Design variations for colour, size and audience',
        ],
      },
      {
        title: 'Production and margin',
        items: [
          'Printify, Printful and Gelato partner selection',
          'Product, blank and print method cost comparisons',
          'Pricing models that hold margin after fees and ads',
        ],
      },
      {
        title: 'Multi channel distribution',
        items: [
          'Etsy and Shopify storefront optimisation',
          'Amazon Merch and TikTok Shop listings',
          'Pinterest, Meta and TikTok ads for top designs',
        ],
      },
    ],
    plan: [
      {
        day: '30',
        range: 'Day 1 to 30',
        title: 'Niche and launch',
        summary: 'We choose the niches worth owning and launch a focused first collection.',
        items: [
          'Catalogue audit and best seller analysis',
          'Three validated niches selected',
          'First 40 designs produced with mockups',
          'Production partner and pricing set up',
        ],
      },
      {
        day: '60',
        range: 'Day 31 to 60',
        title: 'Double the winners',
        summary: 'Sales data shows which designs and formats sell, so we produce more of them.',
        items: [
          'Variations made on top performing designs',
          'Listings pushed to a second marketplace',
          'Pinterest and TikTok content running',
          'Underperformers removed or reworked',
        ],
      },
      {
        day: '90',
        range: 'Day 61 to 90',
        title: 'Become a brand',
        summary: 'Your strongest niche becomes a recognisable brand with paid traffic behind it.',
        items: [
          'Branded Shopify store for the lead niche',
          'Paid ads scaled on proven designs',
          'Custom labels, inserts and packaging options',
          'Holiday and gifting collection planned',
        ],
      },
    ],
    platforms: ['Printify', 'Printful', 'Gelato', 'Etsy', 'Shopify', 'Amazon Merch', 'TikTok Shop', 'Pinterest', 'Canva'],
    caseId: 'pod',
    faqs: [
      {
        q: 'Do you create the designs?',
        a: 'Yes. Our design team produces every design, mockup and short video. You approve the direction and we handle the volume.',
      },
      {
        q: 'How do you avoid trademark issues?',
        a: 'Every phrase and design is screened against trademark databases before it goes live. We do not use protected characters, brands or lyrics.',
      },
      {
        q: 'Which POD provider do you recommend?',
        a: 'It depends on your products and customer locations. We compare Printify, Printful and Gelato on cost, quality and shipping time for your catalogue and choose the best mix.',
      },
    ],
  },
  {
    slug: 'handmade',
    name: 'Handmade Brands',
    short: 'Build a brand people fall for, with a clear story, a beautiful store and an acquisition engine behind your craft.',
    icon: HandHeart,
    image: '/images/case-handmade.png',
    imageAlt: 'Artisan candles in amber jars and ceramic vessels',
    headline: 'Your craft deserves a brand to match.',
    intro:
      'Handmade businesses usually have the hardest part solved: a product people love. What is missing is the story, the storefront and the systems to reach new customers without the maker burning out. We build the brand and growth engine around your craft so you can spend more time making.',
    stats: [
      { value: '34%', label: 'Revenue from email flows' },
      { value: '+1.7k%', label: 'Best client sales growth' },
      { value: '58%', label: 'Average repeat customer rate' },
    ],
    challenges: [
      'Sales depend on local markets and word of mouth',
      'Your story is strong but your website does not show it',
      'Instagram takes hours and brings few sales',
      'You have no email list or repeat customer system',
      'Pricing barely covers your time and materials',
      'Wholesale feels like a mystery',
    ],
    pillars: [
      {
        title: 'Brand and positioning',
        items: ['Brand story, voice and visual direction', 'Pricing strategy that values your time', 'Product line and collection planning'],
      },
      {
        title: 'Store design and launch',
        items: ['Shopify store designed around your craft', 'Product photography direction', 'About, process and care pages that build trust'],
      },
      {
        title: 'Customer acquisition',
        items: ['Influencer seeding and UGC partnerships', 'Meta and Pinterest campaigns', 'Gift guide and press outreach'],
      },
      {
        title: 'Retention and wholesale',
        items: ['Klaviyo flows and launch campaigns', 'Loyalty and refill programmes', 'Wholesale line sheets and stockist outreach'],
      },
    ],
    plan: defaultPlan,
    platforms: ['Shopify', 'Etsy', 'Klaviyo', 'Meta Ads', 'Pinterest', 'Faire', 'Instagram', 'GA4'],
    caseId: 'handmade',
    faqs: [
      {
        q: 'I already sell on Etsy. Do I need a website?',
        a: 'Not always. We often grow Etsy first, then add a Shopify store once you have a loyal audience, so you keep more margin and own your customer list.',
      },
      {
        q: 'Can you help with wholesale?',
        a: 'Yes. We build line sheets, wholesale pricing and outreach to stockists and platforms like Faire.',
      },
      {
        q: 'Will growth mean I cannot keep up with orders?',
        a: 'We plan growth around your capacity. That includes pricing, pre orders and production planning so scaling never compromises quality.',
      },
    ],
  },
]

export function getService(slug: string) {
  return services.find((s) => s.slug === slug)
}
