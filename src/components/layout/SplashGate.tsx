'use client'

import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import SplashScreen from '@/components/layout/SplashScreen'
import { useArtStyle, type ArtStyle } from '@/components/layout/ArtStyleProvider'
import FirstVisitTutorial from '@/components/layout/FirstVisitTutorial'

export default function SplashGate({ children }: { children: React.ReactNode }) {
  const { style, revision } = useArtStyle()
  return <SplashLifecycle key={revision} style={style}>{children}</SplashLifecycle>
}

function SplashLifecycle({ children, style }: { children: React.ReactNode; style: ArtStyle }) {
  const [showSplash, setShowSplash] = useState(true)

  return (
    <>
      <AnimatePresence mode="wait">
        {showSplash && (
          <SplashScreen key={style} style={style} onDone={() => setShowSplash(false)} />
        )}
      </AnimatePresence>
      {!showSplash && <>{children}<FirstVisitTutorial /></>}
    </>
  )
}
