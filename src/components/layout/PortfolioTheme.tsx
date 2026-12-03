'use client'
import { createContext, useContext, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

type Theme = 'original' | 'retro'
const ThemeContext = createContext<Theme>('original')
const MotionContext = createContext(true)
const PickerContext = createContext<{ theme: Theme; change: (value: Theme) => void; motionEnabled: boolean; toggleMotion: () => void }>({ theme: 'original', change: () => {}, motionEnabled: true, toggleMotion: () => {} })
export const usePortfolioMotion = () => useContext(MotionContext)
export const usePortfolioTheme = () => useContext(ThemeContext)
export function ThemePicker() {
  const { theme, change, motionEnabled, toggleMotion } = useContext(PickerContext)
  return <div className="portfolio-theme-picker"><label htmlFor="portfolio-theme-select">ART STYLE</label><select id="portfolio-theme-select" value={theme} onChange={event => change(event.target.value as Theme)}><option value="original">Original</option><option value="retro">Retro Neo</option></select>{theme === 'retro' && <button type="button" aria-pressed={motionEnabled} onClick={toggleMotion}>MOTION {motionEnabled ? 'ON' : 'OFF'}</button>}</div>
}
export default function PortfolioTheme({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('original')
  const [intro, setIntro] = useState(false)
  const [motionEnabled, setMotionEnabled] = useState(true)
  const reduce = !motionEnabled
  useEffect(() => { const frame = requestAnimationFrame(() => { try { if (localStorage.getItem('portfolio-theme') === 'retro') { setTheme('retro'); setIntro(true) } } catch {} }); return () => cancelAnimationFrame(frame) }, [])
  useEffect(() => { document.documentElement.dataset.portfolioTheme = theme; document.documentElement.dataset.portfolioMotion = motionEnabled ? 'on' : 'off' }, [theme, motionEnabled])
  useEffect(() => {
    if (!intro) return
    const timer = window.setTimeout(() => setIntro(false), reduce ? 100 : 2600)
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') setIntro(false) }
    window.addEventListener('keydown', escape)
    return () => { window.clearTimeout(timer); window.removeEventListener('keydown', escape) }
  }, [intro, reduce])
  function change(value: Theme) { if (value === theme) return; setTheme(value); setIntro(value === 'retro'); try { localStorage.setItem('portfolio-theme', value) } catch {} }
  return <ThemeContext.Provider value={theme}><MotionContext.Provider value={motionEnabled}><PickerContext.Provider value={{ theme, change, motionEnabled, toggleMotion: () => setMotionEnabled(value => !value) }}>{children}
    <AnimatePresence>{intro && <motion.div className="retro-intro" role="dialog" aria-modal="true" aria-label="Retro Neo introduction" initial={{ y: 0 }} exit={reduce ? { opacity: 0 } : { y: '-100%' }} transition={{ duration: reduce ? 0 : .6, ease: [0.65, 0, 0.35, 1] }}>
      <div className="retro-intro-grid" aria-hidden="true" /><div className="retro-intro-stripe retro-intro-stripe-one" aria-hidden="true" /><div className="retro-intro-stripe retro-intro-stripe-two" aria-hidden="true" /><div className="retro-intro-marker" aria-hidden="true" /><div className="retro-intro-corner">BAGUS GIOVANI <span>/ RETRO NEO</span></div><div className="retro-intro-side" aria-hidden="true">SELECT / START</div><div className="retro-intro-disc" aria-hidden="true">DESIGN / CODE / CREATE</div>
      <div className="retro-intro-rail" aria-hidden="true"><div>{[0, 1].map(i => <span key={i}>BAGUS GIOVANI / DESIGN / ENGINEER / CREATE / BAGUS GIOVANI / DESIGN / ENGINEER / CREATE / </span>)}</div></div>
      <div className="retro-intro-center"><small>RETRO NEO / PORTFOLIO SYSTEM</small><div className="retro-intro-mark">BG<span>.</span></div><strong>HI, I AM GIO<span>.</span></strong><p>DESIGN / ENGINEER / ORCHESTRATE</p><div className="retro-intro-progress"><i /></div></div>
      <button type="button" onClick={() => setIntro(false)}>Skip intro <span>ESC</span></button>
    </motion.div>}</AnimatePresence>
  </PickerContext.Provider></MotionContext.Provider></ThemeContext.Provider>
}
