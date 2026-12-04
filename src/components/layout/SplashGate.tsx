'use client'

import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import SplashScreen from '@/components/layout/SplashScreen'
import { usePortfolioTheme } from '@/components/layout/PortfolioTheme'
import FirstVisitTutorial from '@/components/layout/FirstVisitTutorial'

export default function SplashGate({ children }: { children: React.ReactNode }) {
  const theme = usePortfolioTheme()
  const [showSplash, setShowSplash] = useState(true)

  if (theme === 'cosmic' || theme === 'pixelazed') return <>{children}</>
  if (theme === 'retro') return <>{children}<FirstVisitTutorial delay={3300} /></>

  return (
    <>
      <AnimatePresence mode="wait">
        {showSplash && (
          <SplashScreen key="splash" onDone={() => setShowSplash(false)} />
        )}
      </AnimatePresence>
      {!showSplash && <>{children}<FirstVisitTutorial /></>}
    </>
  )
}
