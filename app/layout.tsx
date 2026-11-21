import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter_Tight, Manrope } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { LeadPopup } from '@/components/lead-popup'
import './globals.css'

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://ecstasygrowth.com'),
  title: {
    default: 'Ecstasy Growth | Global Product Research and Ecommerce Growth',
    template: '%s | Ecstasy Growth',
  },
  description:
    'Ecstasy Growth helps aspiring and established ecommerce entrepreneurs find promising product opportunities through Global Product Research (GPRS), market insights and strategic guidance.',
  generator: 'v0.app',
  keywords: [
    'global product research',
    'GPRS',
    'ecommerce product research',
    'winning product research',
    'niche analysis',
    'ecommerce growth agency',
    'dropshipping marketing',
    'Etsy SEO agency',
    'print on demand marketing',
    'Etsy ads management',
    'Shopify growth',
    'Q4 ecommerce strategy',
  ],
  openGraph: {
    title: 'Ecstasy Growth | Find Better Products. Grow Your Ecommerce Business.',
    description:
      'Research, market insights and strategic guidance to help ecommerce entrepreneurs make more informed product decisions.',
    type: 'website',
  },
  icons: {
    icon: '/images/ecstasy-mark.png',
    apple: '/images/ecstasy-mark.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f9fafc',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${interTight.variable} ${manrope.variable}`}>
      <body className="antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <WhatsAppButton />
        <LeadPopup />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
