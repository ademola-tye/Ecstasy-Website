export const contact = {
  email: 'info@ecstasygrowth.com',
  whatsapp: [
    {
      region: 'United Kingdom',
      display: '+44 7848 487473',
      number: '447848487473',
      href: 'https://wa.me/447848487473',
    },
    {
      region: 'North America',
      display: '+1 249 209 3831',
      number: '12492093831',
      href: 'https://wa.me/12492093831',
    },
  ],
} as const

export const mainNav = [
  { label: 'Portfolio', href: '/#portfolio' },
  { label: 'GPRS', href: '/gprs' },
  { label: 'Marketing', href: '/marketing' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Q4 Playbook', href: '/q4-playbook' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const

export const coreServices = [
  {
    id: 'gprs',
    name: 'Global Product Research (GPRS)',
    text: 'Helping ecommerce entrepreneurs explore product opportunities through structured research and market insights.',
    href: '/gprs',
  },
  {
    id: 'guidance',
    name: 'Ecommerce Business Guidance',
    text: 'Helping beginners understand the ecommerce business model, identify their next steps and make informed decisions.',
    href: '/contact',
  },
  {
    id: 'niche',
    name: 'Product and Niche Analysis',
    text: 'Exploring market demand, competition, customer interests and potential opportunities within different niches.',
    href: '/gprs',
  },
  {
    id: 'growth',
    name: 'Store Growth Guidance',
    text: 'Helping store owners identify areas where their online businesses could improve and develop better growth strategies.',
    href: '/services',
  },
] as const
