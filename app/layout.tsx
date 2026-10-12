import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter_Tight, Manrope } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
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
  title: {
    default: 'Ecstasy | Ecommerce Growth Agency for Dropshipping, Etsy and Print on Demand',
    template: '%s | Ecstasy',
  },
  description:
    'Ecstasy is an ecommerce growth agency for dropshipping stores, Etsy shops, print on demand brands and handmade businesses. Clear 30, 60 and 90 day growth plans. Book a free store audit.',
  generator: 'v0.app',
  keywords: [
    'ecommerce growth agency',
    'dropshipping marketing',
    'Etsy SEO agency',
    'print on demand marketing',
    'Etsy ads management',
    'Shopify growth',
    'Q4 ecommerce strategy',
  ],
  openGraph: {
    title: 'Ecstasy | Ecommerce Growth Agency',
    description: 'Growth for dropshipping stores, Etsy shops, print on demand and handmade brands.',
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
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
