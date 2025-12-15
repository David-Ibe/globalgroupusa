import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import './globals.css'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://globalgroupusa.com'),
  title: {
    default: 'Global Group USA | Management & Financial Engineering Consultants',
    template: '%s | Global Group USA',
  },
  description:
    'Leading management and financial engineering consulting firm. 30+ years of expertise serving enterprises, governments, and NGOs worldwide with strategic solutions.',
  keywords: [
    'management consulting',
    'financial engineering',
    'strategic planning',
    'corporate finance',
    'risk management',
    'consulting services',
    'Global Group USA',
  ],
  authors: [{ name: 'Global Group USA' }],
  creator: 'Global Group USA',
  publisher: 'Global Group USA',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://globalgroupusa.com',
    siteName: 'Global Group USA',
    title: 'Global Group USA | Management & Financial Engineering Consultants',
    description:
      'Leading management and financial engineering consulting firm serving enterprises, governments, and NGOs worldwide.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Global Group USA',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Global Group USA | Management & Financial Engineering Consultants',
    description:
      'Leading management and financial engineering consulting firm serving enterprises, governments, and NGOs worldwide.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}

