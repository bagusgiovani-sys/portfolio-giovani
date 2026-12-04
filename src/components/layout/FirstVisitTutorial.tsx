'use client'

import { useEffect, useRef, useState } from 'react'
import { usePortfolioTheme } from './PortfolioTheme'

const STORAGE_KEY = 'giovani-tutorial-last-shown'
const TOUR_INTERVAL = 24 * 60 * 60 * 1000
const baseSteps = [
  { target: 'dynamic-portal', title: 'Meet the Dynamic Portal', description: 'Tap this portal, or hover over it on desktop, to jump between sections.' },
  { target: 'art-style', title: 'Choose your art style', description: 'Find the art-style picker beside the last tab in the expanded Dynamic Portal to switch art styles.' },
]
const navigationStep = { target: null, title: 'Move between slides', description: 'On mobile, swipe left for the next slide or right for the previous one. On desktop, use the left and right arrow keys.' }
const retroSteps = [...baseSteps, navigationStep]

type Rect = { top: number; left: number; width: number; height: number }

export default function FirstVisitTutorial({ delay = 600 }: { delay?: number }) {
  const theme = usePortfolioTheme()
  const steps = theme === 'retro' ? retroSteps : baseSteps
  const [step, setStep] = useState<number | null>(null)
  const [target, setTarget] = useState<Rect | null>(null)
  const [card, setCard] = useState<Rect | null>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const nextRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const lastShown = Number(localStorage.getItem(STORAGE_KEY))
        if (lastShown > 0 && Date.now() - lastShown < TOUR_INTERVAL) return
        localStorage.setItem(STORAGE_KEY, String(Date.now()))
      } catch {}
      setStep(0)
    }, delay)
    return () => window.clearTimeout(timer)
  }, [delay])

  useEffect(() => {
    if (step === null) return
    const stepTarget = steps[step]?.target
    window.dispatchEvent(new CustomEvent('portfolio-tour-open', { detail: stepTarget === 'art-style' }))
    const previousFocus = document.activeElement as HTMLElement | null
    const update = () => {
      const element = stepTarget ? Array.from(document.querySelectorAll<HTMLElement>(`[data-tutorial="${stepTarget}"]`)).find(candidate => { const rect = candidate.getBoundingClientRect(); return rect.width > 0 && rect.height > 0 && getComputedStyle(candidate).visibility !== 'hidden' }) : undefined
      const rect = element?.getBoundingClientRect()
      const cardRect = cardRef.current?.getBoundingClientRect()
      if (rect && rect.width && rect.height) setTarget({ top: rect.top, left: rect.left, width: rect.width, height: rect.height })
      else setTarget(null)
      if (cardRect) setCard({ top: cardRect.top, left: cardRect.left, width: cardRect.width, height: cardRect.height })
    }
    update()
    let frame = 0
    const start = performance.now()
    const track = () => { update(); if (performance.now() - start < 550) frame = requestAnimationFrame(track) }
    frame = requestAnimationFrame(() => { track(); nextRef.current?.focus() })
    const settle = window.setTimeout(update, 450)
    window.addEventListener('resize', update)
    window.addEventListener('scroll', update, true)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(settle)
      window.removeEventListener('resize', update)
      window.removeEventListener('scroll', update, true)
      previousFocus?.focus()
    }
  }, [step, steps])

  const finish = () => {
    window.dispatchEvent(new CustomEvent('portfolio-tour-open', { detail: false }))
    setStep(null)
  }

  if (step === null) return null
  const current = steps[step] ?? steps[0]
  const visibleTarget = current.target ? target : null
  return (
    <div className="tutorial-layer" onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') event.stopPropagation()
      if (event.key === 'Escape') finish()
      if (event.key !== 'Tab') return
      const buttons = Array.from(cardRef.current?.querySelectorAll<HTMLButtonElement>('button') ?? [])
      if (!buttons.length) return
      const index = buttons.indexOf(document.activeElement as HTMLButtonElement)
      if (event.shiftKey && index <= 0) { event.preventDefault(); buttons[buttons.length - 1].focus() }
      else if (!event.shiftKey && (index === buttons.length - 1 || index === -1)) { event.preventDefault(); buttons[0].focus() }
    }}>
      {!visibleTarget && <div className="tutorial-backdrop" />}
      {visibleTarget && <div aria-hidden="true" className="tutorial-highlight" style={{ top: visibleTarget.top - 5, left: visibleTarget.left - 5, width: visibleTarget.width + 10, height: visibleTarget.height + 10 }} />}
      {visibleTarget && card && <svg className="tutorial-connector" aria-hidden="true">
        <line x1={card.left + card.width / 2} y1={card.top} x2={visibleTarget.left + visibleTarget.width / 2} y2={visibleTarget.top + visibleTarget.height} />
        <circle cx={visibleTarget.left + visibleTarget.width / 2} cy={visibleTarget.top + visibleTarget.height} r="4" />
      </svg>}
      <div ref={cardRef} role="dialog" aria-modal="true" aria-labelledby="tutorial-title" aria-describedby="tutorial-description" className={`tutorial-card tutorial-card-${step}`} style={visibleTarget ? { top: Math.min(Math.max(100, visibleTarget.top + visibleTarget.height + 36), Math.max(16, window.innerHeight - (card?.height ?? 220) - 16)), left: '50%', right: 'auto', bottom: 'auto', transform: 'translateX(-50%)' } : undefined}>
        <span className="tutorial-count">A QUICK TOUR · {step + 1} / {steps.length}</span>
        <h2 id="tutorial-title">{current.title}</h2>
        <p id="tutorial-description">{current.description}</p>
        <div className="tutorial-actions">
          <button type="button" onClick={finish} className="tutorial-skip">Skip tour</button>
          <div>{step > 0 && <button type="button" onClick={() => setStep(step - 1)} className="tutorial-back">Back</button>}
            <button ref={nextRef} type="button" className="tutorial-next" onClick={() => step === steps.length - 1 ? finish() : setStep(step + 1)}>{step === steps.length - 1 ? 'Got it' : 'Next'}</button>
          </div>
        </div>
      </div>
    </div>
  )
}
