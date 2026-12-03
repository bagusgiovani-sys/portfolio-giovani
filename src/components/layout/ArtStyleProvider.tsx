'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { ChevronDown, Palette, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

export type ArtStyle = 'original' | 'moony' | 'cyber' | 'retro'
const styles: { id: ArtStyle; name: string; description: string }[] = [
  { id: 'original', name: 'Original', description: 'Warm and personal' },
  { id: 'moony', name: 'Moony-logy', description: 'Creative and vibrant' },
  { id: 'cyber', name: 'Cyber Viber', description: 'Bright futuristic studio' },
  { id: 'retro', name: 'Retro Neo', description: 'Bold editorial graphics' },
]
const StyleContext = createContext<{ style: ArtStyle; revision: number }>({ style: 'original', revision: 0 })
export const useArtStyle = () => useContext(StyleContext)

export default function ArtStyleProvider({ children }: { children: React.ReactNode }) {
  const [style, setStyle] = useState<ArtStyle>('original')
  const [revision, setRevision] = useState(0)
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const stored = localStorage.getItem('giovani-art-style')
        if (styles.some(item => item.id === stored)) setStyle(stored as ArtStyle)
      } catch {}
    })
    return () => cancelAnimationFrame(frame)
  }, [])
  useEffect(() => {
    document.documentElement.dataset.artStyle = style
    return () => { delete document.documentElement.dataset.artStyle }
  }, [style])
  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])
  const select = useCallback((next: ArtStyle) => {
    setOpen(false)
    if (next === style) return
    setStyle(next)
    setRevision(value => value + 1)
    try { localStorage.setItem('giovani-art-style', next) } catch {}
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [style])
  const current = styles.find(item => item.id === style)!

  return (
    <StyleContext.Provider value={{ style, revision }}>
      {children}
      <div className="art-switcher">
        <button type="button" data-tutorial="art-style" className="art-switcher-trigger" aria-expanded={open} aria-controls="art-style-options" onClick={() => setOpen(value => !value)}>
          <Palette size={16} aria-hidden="true" /><span>ART STYLE</span><strong>{current.name}</strong>{open ? <X size={15} /> : <ChevronDown size={15} />}
        </button>
        <AnimatePresence>
        {open && <motion.div id="art-style-options" className="art-switcher-options" role="group" aria-label="Choose portfolio art style"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 10, scale: reduceMotion ? 1 : 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: reduceMotion ? 0 : 8, scale: reduceMotion ? 1 : 0.97 }}
          transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}>
          {styles.map(item => <button key={item.id} type="button" className={`art-option art-option-${item.id}`} aria-pressed={style === item.id} onClick={() => select(item.id)}><span className="art-swatch" aria-hidden="true" /><span><strong>{item.name}</strong><small>{item.description}</small></span></button>)}
        </motion.div>}
        </AnimatePresence>
      </div>
    </StyleContext.Provider>
  )
}
