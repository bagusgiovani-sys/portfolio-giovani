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
  title: 'Bagus Giovani — AI Product Engineer | Front-end Heavy Custom Design',
  description:
    'AI product engineer building custom digital experiences with a strong focus on frontend design and development.',
  openGraph: {
    type: 'website',
    url: '/',
    title: 'Bagus Giovani — AI Product Engineer | Front-end Heavy Custom Design',
    description:
      'AI product engineer building custom digital experiences with a strong focus on frontend design and development.',
    siteName: 'Bagus Giovani Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bagus Giovani — AI Product Engineer | Front-end Heavy Custom Design',
    description:
      'AI product engineer building custom digital experiences with a strong focus on frontend design and development.',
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
