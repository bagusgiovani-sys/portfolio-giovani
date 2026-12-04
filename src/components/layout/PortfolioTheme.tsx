'use client'
import { createContext, useContext, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import RetroCursor from './RetroCursor'
import { heroPortraits, type HeroPortraitId } from '@/lib/hero-portraits'

type Theme = 'original' | 'retro' | 'cosmic' | 'pixelazed'
const themeNames: Record<Theme, string> = { original: 'Original', retro: 'Retro Neo', cosmic: 'Cosmic Sketch', pixelazed: 'Pixelazed' }
const ThemeContext = createContext<Theme>('original')
const MotionContext = createContext(true)
const PickerContext = createContext<{ theme: Theme; change: (value: Theme) => void }>({ theme: 'original', change: () => {} })
const PortraitContext = createContext<{ portrait: HeroPortraitId; changePortrait: (value: HeroPortraitId) => void }>({ portrait: heroPortraits[0].id, changePortrait: () => {} })
export const usePortfolioMotion = () => useContext(MotionContext)
export const usePortfolioTheme = () => useContext(ThemeContext)
export const useHeroPortrait = () => useContext(PortraitContext)
export function ThemePicker() {
  const { theme, change } = useContext(PickerContext)
  const [open, setOpen] = useState(false)
  const reduce = !usePortfolioMotion()
  return <div className="portfolio-theme-picker" data-tutorial="art-style" onKeyDown={event => { if (event.key === 'Escape') { event.stopPropagation(); setOpen(false) } }}><span>ART STYLE</span><button type="button" className="theme-picker-trigger" aria-expanded={open} aria-controls="theme-picker-options" onClick={() => setOpen(value => !value)}>{themeNames[theme]} <span aria-hidden="true">{open ? '−' : '+'}</span></button><AnimatePresence>{open && <motion.div id="theme-picker-options" className="theme-picker-options" initial={{ clipPath: reduce ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)', y: reduce ? 0 : -8 }} animate={{ clipPath: 'inset(0 0 0 0)', y: 0 }} exit={{ clipPath: reduce ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)', y: reduce ? 0 : -8 }} transition={{ duration: reduce ? 0 : .28, ease: [0.22, 0.8, 0.2, 1] }} role="group" aria-label="Choose art style">{(['original', 'retro', 'cosmic', 'pixelazed'] as const).map(value => <button type="button" key={value} aria-pressed={theme === value} onClick={() => { change(value); setOpen(false) }}>{themeNames[value]}</button>)}</motion.div>}</AnimatePresence></div>
}
export default function PortfolioTheme({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('retro')
  const [intro, setIntro] = useState(true)
  const [portrait, setPortrait] = useState<HeroPortraitId>(heroPortraits[0].id)
  const motionEnabled = true
  const reduce = !motionEnabled
  useEffect(() => { const frame = requestAnimationFrame(() => { try { const savedTheme = localStorage.getItem('portfolio-theme'); if (savedTheme === 'original' || savedTheme === 'cosmic' || savedTheme === 'pixelazed') { setTheme(savedTheme); setIntro(false) } if (localStorage.getItem('portfolio-hero-portrait-version') !== '2') { localStorage.removeItem('portfolio-hero-portrait'); localStorage.setItem('portfolio-hero-portrait-version', '2') } else { const saved = localStorage.getItem('portfolio-hero-portrait'); const match = heroPortraits.find(item => item.id === saved); if (match) setPortrait(match.id) } } catch {} }); return () => cancelAnimationFrame(frame) }, [])
  useEffect(() => { document.documentElement.dataset.portfolioTheme = theme; document.documentElement.dataset.portfolioMotion = motionEnabled ? 'on' : 'off' }, [theme, motionEnabled])
  useEffect(() => {
    if (!intro) return
    const timer = window.setTimeout(() => setIntro(false), reduce ? 1500 : 2600)
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') setIntro(false) }
    window.addEventListener('keydown', escape)
    return () => { window.clearTimeout(timer); window.removeEventListener('keydown', escape) }
  }, [intro, reduce])
  function change(value: Theme) { if (value === theme) return; setTheme(value); setIntro(value === 'retro'); try { localStorage.setItem('portfolio-theme', value) } catch {} }
  function changePortrait(value: HeroPortraitId) { setPortrait(value); try { localStorage.setItem('portfolio-hero-portrait', value) } catch {} }
  return <ThemeContext.Provider value={theme}><MotionContext.Provider value={motionEnabled}><PickerContext.Provider value={{ theme, change }}><PortraitContext.Provider value={{ portrait, changePortrait }}>{children}{theme === 'retro' && <RetroCursor />}
    <AnimatePresence>{intro && theme === 'retro' && <motion.div className="retro-intro" role="dialog" aria-modal="true" aria-label="Retro Neo introduction" initial={{ y: 0 }} exit={reduce ? { opacity: 0 } : { y: '-100%' }} transition={{ duration: reduce ? 0 : .6, ease: [0.65, 0, 0.35, 1] }}>
      <div className="retro-intro-grid" aria-hidden="true" /><div className="retro-intro-stripe retro-intro-stripe-one" aria-hidden="true" /><div className="retro-intro-stripe retro-intro-stripe-two" aria-hidden="true" /><div className="retro-intro-marker" aria-hidden="true" /><div className="retro-intro-corner">BAGUS GIOVANI <span>/ RETRO NEO</span></div><div className="retro-intro-side" aria-hidden="true">SELECT / START</div><div className="retro-intro-disc" aria-hidden="true">DESIGN / CODE / CREATE</div>
      <div className="retro-intro-rail" aria-hidden="true"><div>{[0, 1].map(i => <span key={i}>BAGUS GIOVANI / DESIGN / ENGINEER / CREATE / BAGUS GIOVANI / DESIGN / ENGINEER / CREATE / </span>)}</div></div>
      <div className="retro-intro-center"><small>RETRO NEO / PORTFOLIO SYSTEM</small><div className="retro-intro-mark">BG<span>.</span></div><strong>HI, I AM GIO<span>.</span></strong><p>DESIGN / ENGINEER / ORCHESTRATE</p><div className="retro-intro-progress"><i /></div></div>
      <button type="button" onClick={() => setIntro(false)}>Skip intro <span>ESC</span></button>
    </motion.div>}{intro && theme === 'cosmic' && <motion.div className="cosmic-intro" role="dialog" aria-modal="true" aria-label="Cosmic Sketch introduction" exit={{ opacity: 0 }}><span>✦ &nbsp; A DIFFERENT UNIVERSE &nbsp; ✦</span><strong>COSMIC<br/><em>SKETCH.</em></strong><p>IMAGINE / DESIGN / MAKE IT REAL</p><button type="button" onClick={() => setIntro(false)}>SKIP INTRO ↗</button></motion.div>}</AnimatePresence>
  </PortraitContext.Provider></PickerContext.Provider></MotionContext.Provider></ThemeContext.Provider>
}
