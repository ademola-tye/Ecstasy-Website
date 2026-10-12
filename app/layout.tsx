import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter_Tight, Instrument_Serif } from 'next/font/google'
import './globals.css'

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Ecstasy | Ecommerce Growth Agency for Dropshipping, Etsy & Handmade Brands',
  description:
    'Ecstasy helps dropshipping stores, Etsy sellers and handmade brands scale revenue with data-driven ads, SEO, conversion optimization and retention marketing. Book a free store audit.',
  generator: 'v0.app',
  keywords: [
    'ecommerce marketing agency',
    'dropshipping marketing',
    'Etsy SEO',
    'Shopify growth',
    'handmade brand marketing',
    'conversion rate optimization',
  ],
  openGraph: {
    title: 'Ecstasy | Ecommerce Growth Agency',
    description:
      'Data-driven growth for dropshipping stores, Etsy shops and handmade brands.',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#faf8f4',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${interTight.variable} ${instrumentSerif.variable}`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
