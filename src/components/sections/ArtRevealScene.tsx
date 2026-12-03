'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'
import { usePortfolioMotion } from '@/components/layout/PortfolioTheme'
import { useReducedMotion } from 'framer-motion'

const styles = [
  { id: 'moony', name: 'Moony-logy', title: 'PLAYFUL', accent: 'BY NATURE.', description: 'A bright, imaginative world of painterly color, playful windows and energetic movement. Moony-logy gives MoonByte its warm, creative personality.', image: '/assets/moonbyte-reference/hero-classic-branded.png', number: '01' },
  { id: 'cyber', name: 'Cyber Viber', title: 'FUTURE', accent: 'IN FOCUS.', description: 'A futuristic learning world of luminous blue, precise interface details and orbiting shapes. Cyber Viber makes curiosity feel like stepping into the future.', image: '/assets/moonbyte-reference/cyber-viber-hero-no-ring.webp', number: '02' },
  { id: 'retro', name: 'Retro Neo', title: 'BOLD', accent: 'BY DESIGN.', description: 'A graphic editorial direction built from strong type, striking lines and kinetic print-inspired details. Retro Neo turns learning into a bold visual statement.', image: '/assets/moonbyte-reference/retro-neo-grid-wall.png', number: '03' },
] as const
const SIZE = 600
function randomOther(previous: number, unlocked: number[]) {
  const remaining = styles.map((_, index) => index).filter(index => !unlocked.includes(index))
  const choices = remaining.length ? remaining : styles.map((_, index) => index).filter(index => index !== previous)
  return choices[Math.floor(Math.random() * choices.length)]
}

export default function ArtRevealScene({ unlocked, onUnlock }: { unlocked: number[]; onUnlock: (index: number) => void }) {
  const [styleIndex, setStyleIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [progress, setProgress] = useState(0)
  const [refreshing, setRefreshing] = useState(false)
  const canvas = useRef<HTMLCanvasElement>(null)
  const drawing = useRef(false)
  const complete = useRef(false)
  const lastPoint = useRef<{ x: number; y: number } | null>(null)
  const lastMeasure = useRef(0)
  const nextReadyAt = useRef(0)
  const animationFrame = useRef<number | null>(null)
  const motionEnabled = usePortfolioMotion()
  const reduceMotion = useReducedMotion()
  const style = styles[styleIndex]

  const cover = useCallback(() => {
    const ctx = canvas.current?.getContext('2d', { willReadFrequently: true })
    if (!ctx) return
    ctx.globalCompositeOperation = 'source-over'
    ctx.clearRect(0, 0, SIZE, SIZE)
    ctx.fillStyle = '#262a28'; ctx.fillRect(0, 0, SIZE, SIZE)
    ctx.strokeStyle = '#ffffff17'; ctx.lineWidth = 1
    for (let x = 0; x <= SIZE; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, SIZE); ctx.stroke() }
    for (let y = 0; y <= SIZE; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(SIZE, y); ctx.stroke() }
    ctx.fillStyle = '#d6d9d5'; ctx.fillRect(38, 42, 135, 31)
    ctx.fillStyle = '#1c1f1d'; ctx.font = 'bold 15px monospace'; ctx.fillText('MYSTERY / 01', 49, 63)
    ctx.fillStyle = '#f3f4f0'; ctx.font = 'italic bold 160px Impact, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('?', SIZE / 2, 350)
    ctx.font = 'bold 16px monospace'; ctx.fillText('SCRATCH TO REVEAL', SIZE / 2, 408)
    ctx.font = 'bold 12px monospace'; ctx.fillStyle = '#b5bbb6'; ctx.fillText('GIOVANI / ART STYLE ARCHIVE', SIZE / 2, 436); ctx.textAlign = 'start'
    ctx.fillStyle = '#f3f4f0'; ctx.fillRect(38, 535, 524, 5)
    ctx.globalCompositeOperation = 'destination-out'
  }, [])
  useEffect(() => {
    const frame = requestAnimationFrame(() => { setStyleIndex(Math.floor(Math.random() * styles.length)); cover() })
    return () => cancelAnimationFrame(frame)
  }, [cover])
  useEffect(() => () => { if (animationFrame.current !== null) cancelAnimationFrame(animationFrame.current) }, [])

  function finish() {
    if (complete.current) return
    complete.current = true; drawing.current = false
    const ctx = canvas.current?.getContext('2d')
    const done = () => {
      ctx?.clearRect(0, 0, SIZE, SIZE)
      nextReadyAt.current = performance.now() + 900
      setProgress(100); setRevealed(true); setRefreshing(false); onUnlock(styleIndex); animationFrame.current = null
    }
    if (!ctx || !motionEnabled || reduceMotion) { done(); return }
    setRefreshing(true)
    const cells = Array.from({ length: 400 }, (_, i) => i)
    for (let i = cells.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]] }
    let cleared = 0
    const start = performance.now()
    const tick = (now: number) => {
      const fraction = Math.min(1, (now - start) / 900)
      const count = Math.floor(fraction * cells.length)
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = '#000'
      while (cleared < count) { const cell = cells[cleared++]; ctx.fillRect((cell % 20) * 30, Math.floor(cell / 20) * 30, 30, 30) }
      if (fraction < 1) animationFrame.current = requestAnimationFrame(tick)
      else done()
    }
    animationFrame.current = requestAnimationFrame(tick)
  }
  function nextRound() {
    complete.current = false; lastPoint.current = null; lastMeasure.current = 0
    setStyleIndex(previous => randomOther(previous, unlocked)); setProgress(0); setRevealed(false); cover()
  }
  function chooseStyle(index: number) {
    if (animationFrame.current !== null) { cancelAnimationFrame(animationFrame.current); animationFrame.current = null }
    drawing.current = false; complete.current = true; lastPoint.current = null
    canvas.current?.getContext('2d')?.clearRect(0, 0, SIZE, SIZE)
    nextReadyAt.current = performance.now() + 900
    setStyleIndex(index); setProgress(100); setRevealed(true); setRefreshing(false)
  }
  function scratch(event: React.PointerEvent<HTMLCanvasElement>) {
    const element = canvas.current
    if (!element || !drawing.current || complete.current) return
    const rect = element.getBoundingClientRect()
    const point = { x: (event.clientX - rect.left) * SIZE / rect.width, y: (event.clientY - rect.top) * SIZE / rect.height }
    const ctx = element.getContext('2d', { willReadFrequently: true })
    if (!ctx) return
    ctx.globalCompositeOperation = 'destination-out'; ctx.strokeStyle = '#000'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 110
    ctx.beginPath(); ctx.moveTo(lastPoint.current?.x ?? point.x, lastPoint.current?.y ?? point.y); ctx.lineTo(point.x + .01, point.y + .01); ctx.stroke(); lastPoint.current = point
    const now = performance.now()
    if (now - lastMeasure.current < 90) return
    lastMeasure.current = now
    const pixels = ctx.getImageData(0, 0, SIZE, SIZE).data
    let clear = 0; let total = 0
    for (let y = 6; y < SIZE; y += 12) for (let x = 6; x < SIZE; x += 12) { total++; if (pixels[(y * SIZE + x) * 4 + 3] < 32) clear++ }
    const percent = Math.round(clear / total * 100)
    setProgress(percent)
    if (percent >= 75) finish()
  }
  return <section className="scene-layout scene-about art-reveal-scene" aria-label="Explore my art styles">
    <div className="scene-copy art-reveal-copy"><small>01 / THE ART STYLE ARCHIVE</small>
      <h1>{revealed ? style.title : 'SCRATCH'}<br /><em>{revealed ? style.accent : 'TO DISCOVER.'}</em></h1>
      <p>{revealed ? style.description : 'I am developing art styles that feel unique, personal, and made to stand out—100% anti-AI slop. Scratch the mystery card to discover one of my MoonByte directions.'}</p>
      {unlocked.length > 0 && <div className="art-unlocked" role="group" aria-label="Unlocked art styles"><span>UNLOCKED STYLES</span><div>{styles.map((item, index) => unlocked.includes(index) && <button key={item.id} type="button" aria-pressed={revealed && styleIndex === index} onClick={() => chooseStyle(index)}>{item.number} / {item.name}</button>)}</div></div>}
      <div className="art-copy-meta"><span>ART STYLE / {revealed ? style.name.toUpperCase() : 'MYSTERY'}</span><b>{revealed ? 'REVEALED' : `${progress}% REVEALED`}</b></div>
    </div>
    <div className="art-reveal-column">
      <div className={`art-scratch-card art-${style.id} ${revealed ? 'is-revealed' : ''}`}>
        <div className="art-reveal-art" aria-hidden="true"><img src={style.image} alt="" />
          {style.id === 'moony' && <><div className="art-moony-paint" /><span className="art-moony-star art-star-one">✦</span><span className="art-moony-star art-star-two">✳</span><div className="art-moony-card art-moony-card-one"><span>✦</span><strong>BIG IDEAS</strong><small>START HERE</small></div><div className="art-moony-card art-moony-card-two"><span>✳</span><strong>CREATE</strong><small>YOUR WORLD</small></div></>}
          {style.id === 'cyber' && <><div className="art-cyber-orbit"><i /><i /></div><div className="art-cyber-crosshair">+</div><span className="art-cyber-particle" /></>}
          {style.id === 'retro' && <><div className="art-retro-rail"><div>{[0, 1].map(copy => <span key={copy}>MOONBYTE / BUILD / CREATE / GROW / MOONBYTE / BUILD / CREATE / GROW / </span>)}</div></div><div className="art-retro-disc">IDEA / BUILD / IMPACT</div><div className="art-retro-stripe"><div>{[0, 1].map(copy => <span key={copy}>DESIGN / CREATE / BUILD / GROW / DESIGN / CREATE / BUILD / GROW / </span>)}</div></div></>}
          <div className="art-reveal-label"><span>MOONBYTE / ART STYLE {style.number}</span><strong>{style.name}</strong><small>HERO / INTRO DIRECTION</small></div>
        </div>
        <canvas ref={canvas} width={SIZE} height={SIZE} className="art-scratch-canvas" aria-label={revealed ? `${style.name} revealed. Swipe or scratch to discover another style.` : 'Scratch across the card to reveal an art style.'} onPointerDown={event => { event.stopPropagation(); event.preventDefault(); if (complete.current) { if (!revealed || performance.now() < nextReadyAt.current) return; nextRound() }; drawing.current = true; event.currentTarget.setPointerCapture(event.pointerId); scratch(event) }} onPointerMove={event => { event.stopPropagation(); if (drawing.current) { event.preventDefault(); scratch(event) } }} onPointerUp={event => { event.stopPropagation(); if (drawing.current) { lastMeasure.current = 0; scratch(event) }; drawing.current = false; lastPoint.current = null; if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId) }} onPointerCancel={() => { drawing.current = false; lastPoint.current = null }} onTouchStart={event => event.stopPropagation()} onTouchEnd={event => event.stopPropagation()} />
        {refreshing && <div className="art-pixel-refresh" aria-hidden="true">{Array.from({ length: 64 }, (_, index) => <i key={index} style={{ '--pixel-delay': (index * 7) % 12 } as React.CSSProperties} />)}</div>}
        {revealed && <div className="art-reveal-next" aria-live="polite"><Sparkles size={17} aria-hidden="true" /><span><strong>STYLE UNLOCKED</strong><small>Swipe or scratch again to discover another art style.</small></span><ArrowRight size={18} aria-hidden="true" /></div>}
      </div>
      <div className="art-reveal-controls"><span>{revealed ? 'REVEAL COMPLETE' : refreshing ? 'REFRESHING...' : `SCRATCH ${progress}% / 75%`}</span><button type="button" disabled={refreshing} onClick={revealed ? nextRound : finish}>{revealed ? 'Try another style' : 'Reveal without scratching'} <ArrowRight size={15} aria-hidden="true" /></button></div>
      <p className="art-reveal-hint">{motionEnabled ? 'Click and hold or swipe to scratch.' : 'Scratch or use the reveal button.'}</p>
    </div>
  </section>
}
