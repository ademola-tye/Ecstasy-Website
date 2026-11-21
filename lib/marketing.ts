import {
  BrainCircuit,
  Mail,
  MapPin,
  MessageSquareText,
  Megaphone,
  Search,
  Share2,
  TicketPercent,
  type LucideIcon,
} from 'lucide-react'
import type { Faq } from '@/lib/services'

export type MarketingService = {
  slug: string
  name: string
  shortName: string
  category: 'marketing' | 'search'
  icon: LucideIcon
  short: string
  cta: string
  image: string
  imageAlt: string
  headline: string
  intro: string
  explanation: string
  includes: string[]
  benefits: { title: string; text: string }[]
  stepsTitle: string
  steps: string[]
  audience: string[]
  approach: string
  note?: string
  faqs: Faq[]
}

export const marketingServices: MarketingService[] = [
  {
    slug: 'google-ranking',
    name: 'Google Ranking & Business Profile Optimization',
    shortName: 'Google Ranking',
    category: 'marketing',
    icon: MapPin,
    short:
      'Help potential customers find your business when they search for relevant products and services on Google and Google Maps.',
    cta: 'Improve My Google Visibility',
    image: '/images/marketing-hero.png',
    imageAlt: 'Laptop displaying a search visibility dashboard on a bright desk',
    headline: 'Be easier to find when local customers search.',
    intro:
      'When someone searches for a product or service near them, Google often shows a set of local business profiles before the regular website results. A complete, accurate and active Google Business Profile gives your business a better chance of appearing in those relevant local searches and on Google Maps.',
    explanation:
      'We create or optimise your Google Business Profile so that it clearly describes who you are, what you offer and where you operate. We then support it with local SEO improvements, consistent business information and a practical strategy for earning genuine customer reviews.',
    includes: [
      'Google Business Profile creation and optimisation',
      'Business information optimisation',
      'Local search visibility',
      'Google Maps visibility',
      'Business category and keyword research',
      'Products and services optimisation',
      'Business descriptions and content',
      'Review generation strategies',
      'Local SEO improvements',
      'Business profile performance monitoring',
    ],
    benefits: [
      { title: 'Show up in local searches', text: 'A well-optimised profile can help you become more discoverable when people search nearby.' },
      { title: 'Build trust before the click', text: 'Accurate hours, photos and genuine reviews help customers feel confident contacting you.' },
      { title: 'Make it easy to act', text: 'Calls, directions and website visits are only a tap away from your profile.' },
    ],
    stepsTitle: 'How it works',
    steps: [
      'Audit your current Google presence and local competitors',
      'Research relevant categories and search terms',
      'Optimise your profile, services, products and descriptions',
      'Align your business information across the web',
      'Put a genuine review generation process in place',
      'Monitor profile performance and keep improving',
    ],
    audience: [
      'Local shops, studios and service providers',
      'Businesses with a physical location or a defined service area',
      'Brands whose Google profile is incomplete or unclaimed',
      'Businesses that want more calls, enquiries and direction requests',
    ],
    approach:
      'We focus on accuracy, relevance and consistency. Every change follows Google’s guidelines, and we never use fake reviews or misleading business information.',
    faqs: [
      { q: 'Can you guarantee a top position on Google Maps?', a: 'No. Google decides local rankings based on relevance, distance and prominence. Optimisation improves your chances of appearing in relevant searches, but nobody can honestly guarantee a specific position.' },
      { q: 'Do I need a physical shop?', a: 'Not necessarily. Service-area businesses that visit customers can also have a Google Business Profile, provided they meet Google’s eligibility rules.' },
      { q: 'How do you generate reviews?', a: 'We help you set up simple, compliant ways to ask real customers for feedback. We never buy, write or incentivise fake reviews.' },
    ],
  },
  {
    slug: 'promotional-campaigns',
    name: 'Campaign Code & Promotional Marketing',
    shortName: 'Promotional Campaigns',
    category: 'marketing',
    icon: TicketPercent,
    short:
      'Attract attention and encourage purchases with strategic discount codes, seasonal offers and referral promotions.',
    cta: 'Launch a Promotion',
    image: '/images/email-social.png',
    imageAlt: 'Tablet, phone and printed discount card laid out on a white surface',
    headline: 'Give customers a reason to act now.',
    intro:
      'A well-planned promotional code can encourage a first purchase, reward a loyal customer or create genuine urgency around a selected offer. Without a strategy, discounts can simply reduce margin. We help you plan promotions that support your wider business goals.',
    explanation:
      'We design campaign codes and promotional offers around a clear objective, whether that is acquiring new customers, clearing seasonal stock or rewarding referrals. Each campaign is tracked so you can see which offers, channels and partners actually contribute.',
    includes: [
      'Exclusive discount code campaigns',
      'Coupon code distribution',
      'Limited-time promotional offers',
      'Seasonal campaigns',
      'Referral and reward promotions',
      'Influencer and affiliate promotional codes',
      'Customer acquisition campaigns',
      'Promotional landing pages',
      'Campaign tracking and performance analysis',
    ],
    benefits: [
      { title: 'Encourage first-time purchases', text: 'A relevant welcome offer can lower the hesitation of trying a new store.' },
      { title: 'Reward existing customers', text: 'Exclusive codes make loyal customers feel valued and encourage repeat orders.' },
      { title: 'Create real urgency', text: 'Time-limited and seasonal offers give people a clear reason to decide now.' },
    ],
    stepsTitle: 'How it works',
    steps: [
      'Define the goal and audience for the promotion',
      'Choose the offer structure and protect your margin',
      'Create unique codes for each channel or partner',
      'Build a focused promotional landing page',
      'Distribute through email, social, affiliates and ads',
      'Track redemptions and review performance',
    ],
    audience: [
      'Online stores launching a new product or collection',
      'Brands planning seasonal or holiday campaigns',
      'Businesses working with influencers or affiliates',
      'Stores that want more first-time or repeat purchases',
    ],
    approach:
      'Every promotion should have a purpose and a limit. We plan offers with your margins in mind and measure them by channel so you can repeat what works.',
    faqs: [
      { q: 'Will discounts hurt my profit?', a: 'They can if used without a plan. We help you choose offers, thresholds and time limits that suit your margins and objectives.' },
      { q: 'Can I track which influencer drove a sale?', a: 'Yes. Unique codes per partner or channel make it possible to see which sources lead to redemptions.' },
      { q: 'Which ecommerce platforms do you support?', a: 'Most major platforms, including Shopify, support discount codes. We work with the tools your store already uses.' },
    ],
  },
  {
    slug: 'email-marketing',
    name: 'Email Marketing',
    shortName: 'Email Marketing',
    category: 'marketing',
    icon: Mail,
    short:
      'Communicate directly with your audience and build long-term customer relationships through relevant, permission-based email.',
    cta: 'Grow With Email Marketing',
    image: '/images/email-social.png',
    imageAlt: 'Tablet showing a newsletter email layout next to a smartphone',
    headline: 'Turn interested visitors into loyal customers.',
    intro:
      'Email lets you speak directly to people who have chosen to hear from you. With personalised messaging, compelling subject lines and relevant offers, it becomes one of the most effective ways to nurture interest and encourage repeat business.',
    explanation:
      'We plan and build email programmes that guide subscribers from their first sign-up to becoming repeat customers. That includes automated flows that run in the background and targeted campaigns for launches, promotions and announcements.',
    includes: [
      'Email campaign planning',
      'Targeted email campaigns',
      'Newsletter creation',
      'Welcome email sequences',
      'Abandoned cart campaigns',
      'Product announcement emails',
      'Promotional campaigns',
      'Customer retention emails',
      'Email list segmentation',
      'Automated email workflows',
      'Campaign performance analysis',
    ],
    benefits: [
      { title: 'Personalised messaging', text: 'Segmented lists mean each subscriber receives content that matches their interests.' },
      { title: 'Compelling subject lines', text: 'Clear, honest subject lines help your emails get opened and read.' },
      { title: 'Relevant offers', text: 'The right offer at the right moment encourages action without overwhelming your list.' },
    ],
    stepsTitle: 'The email customer journey',
    steps: [
      'Attract potential subscribers',
      'Build an email list with permission',
      'Send relevant campaigns',
      'Encourage website visits',
      'Convert interested customers',
      'Build customer loyalty',
    ],
    audience: [
      'Stores with traffic but few repeat purchases',
      'Businesses with an email list they rarely use',
      'Brands launching new products or collections',
      'Stores losing sales to abandoned carts',
    ],
    approach:
      'We only work with permission-based lists and follow applicable email regulations. We prioritise usefulness over volume so your audience stays engaged.',
    faqs: [
      { q: 'Can you buy an email list for me?', a: 'No. Purchased lists harm deliverability and may break data protection laws. We help you grow your list with genuine opt-ins.' },
      { q: 'Which email platforms do you work with?', a: 'We work with popular ecommerce email tools and can recommend one if you do not use a platform yet.' },
      { q: 'How often should I email my list?', a: 'It depends on your audience and offer. We agree a frequency that keeps subscribers informed without fatiguing them.' },
    ],
  },
  {
    slug: 'social-media-marketing',
    name: 'Social Media Marketing',
    shortName: 'Social Media',
    category: 'marketing',
    icon: Share2,
    short:
      'Build a stronger presence across Facebook, Instagram, TikTok and LinkedIn with consistent, relevant content.',
    cta: 'Build My Social Presence',
    image: '/images/email-social.png',
    imageAlt: 'Smartphone displaying a short-form social video beside other marketing materials',
    headline: 'Show up consistently where your customers spend time.',
    intro:
      'Consistent, relevant content helps businesses build awareness, connect with their audiences and develop trust over time. We help you choose the right platforms and create a content plan you can actually keep up with.',
    explanation:
      'We develop a social media strategy around your audience and goals, optimise your profiles and plan content, including short-form video, that reflects your brand. We then review performance so the plan improves month by month.',
    includes: [
      'Facebook marketing',
      'Instagram marketing',
      'TikTok marketing',
      'LinkedIn marketing',
      'Content strategy',
      'Social media page optimisation',
      'Organic audience growth',
      'Short-form video strategy',
      'Community engagement',
      'Brand awareness campaigns',
      'Content calendars',
      'Social media performance analysis',
    ],
    benefits: [
      { title: 'Build awareness', text: 'Regular, recognisable content keeps your brand in front of the right people.' },
      { title: 'Connect with your audience', text: 'Community engagement turns followers into conversations and relationships.' },
      { title: 'Develop trust', text: 'Showing your products, process and people helps customers feel confident buying.' },
    ],
    stepsTitle: 'How it works',
    steps: [
      'Understand your audience and choose the right platforms',
      'Optimise your social profiles and pages',
      'Build a content strategy and calendar',
      'Plan short-form video and visual content',
      'Engage with your community',
      'Analyse performance and refine the plan',
    ],
    audience: [
      'Brands with inactive or inconsistent social pages',
      'Businesses launching on a new platform such as TikTok',
      'Stores that rely on visual products',
      'Founders who want a clear, manageable content plan',
    ],
    approach:
      'We favour sustainable, authentic content over chasing trends for their own sake. Growth is built on relevance and consistency, not bought followers.',
    faqs: [
      { q: 'Do I need to be on every platform?', a: 'No. We help you focus on the platforms where your audience is most active and your content fits best.' },
      { q: 'Can you guarantee followers or viral posts?', a: 'No. Organic reach depends on many factors. We focus on consistent, quality content that builds a genuine audience over time.' },
      { q: 'Is this different from paid advertising?', a: 'Yes. This service covers organic content and community. Paid campaigns are covered by our Paid Advertising service, and the two work well together.' },
    ],
  },
  {
    slug: 'paid-advertising',
    name: 'Paid Advertising & Performance Marketing',
    shortName: 'Paid Advertising',
    category: 'marketing',
    icon: Megaphone,
    short:
      'Reach targeted audiences with campaigns across Google, YouTube, Facebook, Instagram and TikTok.',
    cta: 'Discuss Advertising',
    image: '/images/marketing-hero.png',
    imageAlt: 'Advertising performance dashboard displayed on a laptop',
    headline: 'Put your offer in front of the right audience.',
    intro:
      'Paid advertising lets you reach selected audiences quickly. Results depend on your offer, audience, budget, competition, landing page and campaign execution, so we plan each campaign carefully before spending a penny.',
    explanation:
      'We research your audience, build structured campaigns, develop advertising creative and set up conversion tracking so you can see what your spend is producing. We then monitor and optimise based on real performance data.',
    includes: [
      'Google Search Ads',
      'Google Display Ads',
      'YouTube Ads',
      'Facebook Ads',
      'Instagram Ads',
      'TikTok Ads',
      'Retargeting campaigns',
      'Audience targeting',
      'Advertising creative strategy',
      'Landing page optimisation',
      'Conversion tracking',
      'Advertising performance analysis',
    ],
    benefits: [
      { title: 'Targeted reach', text: 'Show ads to people based on searches, interests, behaviour and previous visits.' },
      { title: 'Measurable activity', text: 'Conversion tracking shows which campaigns lead to enquiries and sales.' },
      { title: 'Controlled spend', text: 'You set the budget, and we adjust campaigns based on what the data shows.' },
    ],
    stepsTitle: 'The advertising process',
    steps: [
      'Research the audience',
      'Develop the campaign',
      'Create advertising content',
      'Launch targeted advertisements',
      'Monitor performance',
      'Optimise based on results',
    ],
    audience: [
      'Stores ready to scale beyond organic traffic',
      'Businesses launching a new product or offer',
      'Brands whose current ads lack tracking or structure',
      'Businesses with a clear offer and a defined budget',
    ],
    approach:
      'We are transparent about what advertising can and cannot do. Performance depends on the offer, audience, budget, competition, landing page and execution, and we report honestly on each.',
    note:
      'Advertising performance depends on the offer, audience, budget, competition, landing page and campaign execution. We do not guarantee sales or returns on ad spend.',
    faqs: [
      { q: 'How much budget do I need?', a: 'It depends on your goals, platform and competition. We discuss a realistic starting budget during your consultation.' },
      { q: 'Do you guarantee a return on ad spend?', a: 'No. Nobody can honestly guarantee advertising returns. We focus on careful planning, tracking and ongoing optimisation.' },
      { q: 'Is ad spend included in your fees?', a: 'Ad spend is paid directly to the advertising platform and is separate from our management services.' },
    ],
  },
  {
    slug: 'seo',
    name: 'Search Engine Optimization (SEO)',
    shortName: 'SEO',
    category: 'search',
    icon: Search,
    short: 'Build your foundation in traditional search results through technical, on-page and content optimisation.',
    cta: 'Improve My Search Visibility',
    image: '/images/marketing-hero.png',
    imageAlt: 'Search performance charts on a laptop screen',
    headline: 'Build your foundation with SEO.',
    intro:
      'SEO focuses on improving a website’s visibility in traditional search engine results, particularly on Google and other search engines. It remains the foundation of a strong online visibility strategy, and it supports everything that comes after it, including AEO and GEO.',
    explanation:
      'We improve how search engines discover, understand and evaluate your website. That means a healthy technical setup, clear site structure, helpful content matched to real search intent and a credible backlink profile.',
    includes: [
      'Keyword research',
      'On-page SEO',
      'Technical SEO',
      'Website structure optimisation',
      'Content optimisation',
      'Website speed and mobile usability',
      'Internal linking',
      'Backlink strategy',
      'Local SEO',
      'Search performance monitoring',
    ],
    benefits: [
      { title: 'Sustainable traffic', text: 'Organic visibility can keep bringing visitors without paying for every click.' },
      { title: 'Better user experience', text: 'Faster, clearer and mobile-friendly pages help both visitors and search engines.' },
      { title: 'A foundation for AI search', text: 'Well-structured, crawlable content also supports answer and generative search experiences.' },
    ],
    stepsTitle: 'How SEO works',
    steps: [
      'Search engines discover and crawl website pages',
      'They process and index eligible content',
      'Their ranking systems evaluate relevance, quality and other signals',
      'Relevant pages may appear when users search for related topics',
      'Visitors can discover the website through organic search results',
    ],
    audience: [
      'Stores that receive little organic traffic',
      'Websites that are slow or difficult to navigate',
      'Businesses launching or rebuilding a website',
      'Brands wanting long-term, compounding visibility',
    ],
    approach:
      'We follow search engine guidelines and focus on genuinely useful content and a healthy website. No shortcuts, link schemes or tactics that put your site at risk.',
    faqs: [
      { q: 'How long does SEO take?', a: 'SEO is a long-term strategy. Some improvements can be noticed sooner, but meaningful progress usually builds over months.' },
      { q: 'Can you guarantee first page rankings?', a: 'No. Search engines control rankings. We improve the factors within your control and report transparently on progress.' },
      { q: 'Is SEO still relevant with AI search?', a: 'Yes. SEO remains an essential foundation. AEO and GEO build on top of it rather than replacing it.' },
    ],
  },
  {
    slug: 'aeo',
    name: 'Answer Engine Optimization (AEO)',
    shortName: 'AEO',
    category: 'search',
    icon: MessageSquareText,
    short: 'Make your content clear, useful and structured so answer engines can understand it and potentially use it.',
    cta: 'Improve My Answer Visibility',
    image: '/images/ai-search.png',
    imageAlt: 'Illustration of a search bar connected to answer cards',
    headline: 'Become a more useful answer when people search.',
    intro:
      'People increasingly search using complete questions rather than short keywords. AEO focuses on making your website content clear, useful and structured so answer engines can understand it and potentially use it when responding to those questions.',
    explanation:
      'Questions such as “Which ecommerce platform is suitable for beginners?”, “How can a business improve its Google visibility?” or “What should I consider before choosing a dropshipping product?” deserve direct, reliable answers. We help you research the questions your customers ask and publish content that answers them well.',
    includes: [
      'Researching real customer questions',
      'Creating clear question-and-answer content',
      'Writing direct and informative explanations',
      'Structuring pages with descriptive headings',
      'Creating helpful FAQs',
      'Publishing expert insights and useful guides',
      'Using relevant structured data where appropriate',
      'Ensuring content is accessible to search engines',
    ],
    benefits: [
      { title: 'Match how people ask', text: 'Content built around real questions aligns with conversational and voice search.' },
      { title: 'Clearer, more useful pages', text: 'Direct answers and descriptive headings help visitors and systems alike.' },
      { title: 'Build expertise', text: 'Helpful guides position your brand as a knowledgeable source in your niche.' },
    ],
    stepsTitle: 'How AEO works',
    steps: [
      'Someone asks a question through an answer-oriented search experience',
      'Systems look for relevant information that can help answer it',
      'Clear, reliable and well-organised content may be easier to understand',
      'Useful content may be referenced or surfaced as part of an answer',
    ],
    audience: [
      'Businesses whose customers ask many questions before buying',
      'Brands with expertise to share but little published content',
      'Websites with thin or unclear FAQ and product pages',
      'Businesses preparing for conversational and AI search',
    ],
    approach:
      'We write for people first. Clear, accurate answers and honest expertise are what make content genuinely useful to both readers and answer engines.',
    faqs: [
      { q: 'What is the difference between SEO and AEO?', a: 'SEO focuses on visibility in traditional search results. AEO focuses on structuring useful answers to specific questions so answer engines can understand and potentially surface them.' },
      { q: 'Will my content definitely be used as an answer?', a: 'No one can guarantee that. AEO improves the clarity and usefulness of your content, which may make it easier for systems to understand and reference.' },
      { q: 'Do I still need SEO?', a: 'Yes. AEO builds on a solid SEO foundation rather than replacing it.' },
    ],
  },
  {
    slug: 'geo',
    name: 'Generative Engine Optimization (GEO)',
    shortName: 'GEO',
    category: 'search',
    icon: BrainCircuit,
    short: 'Improve how your brand is discovered, understood and potentially referenced in AI-powered search experiences.',
    cta: 'Explore GEO for My Brand',
    image: '/images/ai-search.png',
    imageAlt: 'Illustration of layered AI search panels in shades of blue',
    headline: 'Make your brand more discoverable in AI-powered search.',
    intro:
      'GEO focuses on improving how businesses and their content are discovered, understood and potentially referenced by generative AI search experiences such as ChatGPT search, Google AI Overviews, Google AI Mode, Microsoft Copilot and Perplexity.',
    explanation:
      'Generative systems draw on information from across the web. We help you publish authoritative, accurate content, keep your business information consistent, earn genuine third-party mentions and monitor how your brand appears in relevant AI search experiences.',
    includes: [
      'AI search visibility assessment',
      'Brand entity optimisation',
      'Authoritative content development',
      'Topic and subject-matter coverage',
      'Consistent business information',
      'Relevant third-party brand mentions',
      'High-quality references and citations',
      'Clear product and service descriptions',
      'Content credibility and accuracy',
      'Structured website information',
      'AI search visibility monitoring',
    ],
    benefits: [
      { title: 'Prepare for new discovery habits', text: 'More people are using AI assistants to research products and compare services.' },
      { title: 'Stronger brand authority', text: 'Consistent information and credible mentions strengthen how your brand is understood.' },
      { title: 'Know where you stand', text: 'Monitoring shows whether and how your brand appears in relevant AI answers.' },
    ],
    stepsTitle: 'How GEO works',
    steps: [
      'Understand what potential customers ask AI-powered search systems',
      'Create useful, original and well-supported content around those topics',
      'Make business information and website pages easy to discover and understand',
      'Build genuine brand authority through expertise, credible references and consistent information',
      'Monitor whether and how the brand appears in relevant AI search experiences',
      'Improve content and visibility strategies based on findings',
    ],
    audience: [
      'Brands wanting to understand their visibility in AI search',
      'Businesses in competitive, research-heavy categories',
      'Companies with inconsistent information across the web',
      'Forward-looking businesses building long-term authority',
    ],
    approach:
      'GEO is built on the same principles as good SEO: accuracy, credibility and usefulness. We avoid manipulative tactics and focus on genuine authority.',
    note:
      'No optimisation technique can guarantee that ChatGPT, Google AI or any other AI system will recommend or cite a business.',
    faqs: [
      { q: 'Can you make ChatGPT recommend my business?', a: 'No. Nobody can guarantee that any AI system will recommend or cite a business. GEO improves the quality, consistency and authority of the information available about your brand.' },
      { q: 'Does GEO replace SEO?', a: 'No. SEO remains the foundation. GEO expands your visibility strategy to include generative AI search experiences.' },
      { q: 'How do you monitor AI search visibility?', a: 'We review how your brand and topics appear in relevant AI search experiences over time and use the findings to guide content and visibility improvements.' },
    ],
  },
]

export const marketingStrategies = marketingServices.filter((s) => s.category === 'marketing')
export const searchServices = marketingServices.filter((s) => s.category === 'search')

export function getMarketingService(slug: string) {
  return marketingServices.find((s) => s.slug === slug)
}

export const marketingServiceOptions = marketingServices.map((s) => s.name)
