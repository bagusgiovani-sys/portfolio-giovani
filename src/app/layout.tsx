import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PortfolioTheme from '@/components/layout/PortfolioTheme'
import './art-styles.css'
import './retro-neo.css'
import './cosmic-sketch.css'
import './waiting-styles.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://portfolio-giovani.vercel.app'),
  title: 'Bagus Giovani — Frontend Developer',
  description:
    'Portfolio of Bagus Giovani, a Frontend Developer specializing in React, TypeScript, and Next.js.',
  openGraph: {
    type: 'website',
    url: '/',
    title: 'Bagus Giovani — Frontend Developer',
    description:
      'Portfolio of Bagus Giovani, a Frontend Developer specializing in React, TypeScript, and Next.js.',
    siteName: 'Bagus Giovani Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bagus Giovani — Frontend Developer',
    description:
      'Portfolio of Bagus Giovani, a Frontend Developer specializing in React, TypeScript, and Next.js.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <PortfolioTheme><Navbar />
        <main>{children}</main>
        <Footer /></PortfolioTheme>
      </body>
    </html>
  )
}
