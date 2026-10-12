export const contact = {
  email: 'ecstasy.outreach@gmail.com',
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
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Q4 Playbook', href: '/q4-playbook' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const
