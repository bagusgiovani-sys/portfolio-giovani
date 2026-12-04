'use client'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Code2, Globe2, Workflow } from 'lucide-react'
import { useHeroPortrait, usePortfolioMotion } from '@/components/layout/PortfolioTheme'
import { heroPortraits } from '@/lib/hero-portraits'
import PortfolioChat from '@/components/layout/PortfolioChat'

const cards = [
  { icon: Code2, label: 'High-end custom design & frontend', index: '01 / DESIGN + CODE', headline: 'CUSTOM', emphasis: 'BY DESIGN', description: 'I create considered interfaces with a distinctive visual direction, and build the frontend details that make them feel right.', caption: 'DESIGN / FRONTEND / INTERACTION' },
  { icon: Globe2, label: 'Global projects', index: '02 / WORLDWIDE', headline: 'BUILT FOR', emphasis: 'THE WORLD', description: 'I work across borders and time zones, bringing care and clear communication to projects for people around the world.', caption: 'GLOBAL PROJECTS / LOCAL ATTENTION' },
  { icon: Workflow, label: 'Product Engineer | AI Agent Orchestrator', index: '03 / BUILD + ORCHESTRATE', headline: 'IDEAS INTO', emphasis: 'REALITY', description: 'As a product engineer and AI agent orchestrator, I combine hands-on engineering with carefully directed AI tools to move ideas forward.', caption: 'PRODUCT ENGINEER / AI AGENT ORCHESTRATOR' },
]
export default function RetroHero() {
  const reduce = !usePortfolioMotion()
  const { portrait } = useHeroPortrait()
  const portraitImage = heroPortraits.find(item => item.id === portrait) ?? heroPortraits[0]
  const [selected, setSelected] = useState<number | null>(null)
  const [wipe, setWipe] = useState(0)
  const [direction, setDirection] = useState(1)
  const [chatOpen, setChatOpen] = useState(false)
  const [chatWipe, setChatWipe] = useState(0)
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => { if (resetTimer.current !== null) clearTimeout(resetTimer.current) }, [])
  const active = selected === null ? null : cards[selected]
  function selectCard(index: number) {
    if (chatOpen) changeChat(false)
    setDirection(selected === null || index >= selected ? 1 : -1)
    setSelected(index)
    setWipe(value => value + 1)
    if (resetTimer.current !== null) clearTimeout(resetTimer.current)
    resetTimer.current = setTimeout(() => {
      setSelected(null)
      setDirection(-1)
      setWipe(value => value + 1)
      resetTimer.current = null
    }, 7000)
  }
  function changeChat(open: boolean) {
    setChatOpen(open)
    setChatWipe(value => value + 1)
  }
  return <section id="home" className={`retro-hero ${chatOpen ? 'retro-chat-open' : ''}`}>
    <div className="retro-grid" aria-hidden="true" />
    <div className="retro-rail" aria-hidden="true"><div className="retro-rail-track">{[0, 1].map(copy => <span key={copy}>DESIGN / ENGINEER / ORCHESTRATE / CREATE / DESIGN / ENGINEER / ORCHESTRATE / CREATE / </span>)}</div></div>
    <div className="retro-hero-inner">
      <motion.div className="retro-copy" initial={reduce ? false : { opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .55 }}>
        <div className="retro-copy-content" aria-live="polite">
          <div className="retro-kicker"><span>{active ? active.index : 'BG / 01'}</span> {active ? 'BAGUS GIOVANI / PORTFOLIO' : 'INDEPENDENT PRODUCT ENGINEER'}</div>
          <h1 className={active ? 'retro-heading-selected' : undefined}>{active ? active.headline : 'BAGUS'}<br /><em>{active ? active.emphasis : 'GIOVANI'}</em><span>.</span></h1>
          <p>{active ? active.description : 'Product engineering with a point of view. Custom interfaces and digital experiences built with care, clarity, and character.'}</p>
          <div className="retro-actions"><a href="#projects">EXPLORE PROJECTS <ArrowUpRight size={18} /></a></div>
          <div className="retro-coordinate">{active ? active.caption : 'DESIGN / ENGINEERING / AI AGENTS'} <span>CHOOSE A CARD TO EXPLORE</span></div>
        </div>
        {!reduce && wipe > 0 && <div className={`pixel-reveal hero-pixel-reveal ${direction > 0 ? 'pixel-reveal-next' : 'pixel-reveal-prev'}`} key={wipe} aria-hidden="true">{Array.from({length: 6}, (_, i) => <i key={i} style={{ '--row': i } as React.CSSProperties} />)}</div>}
      </motion.div>
      <div className="retro-figure-frame"><div className="retro-orbit" aria-hidden="true" /><div className="retro-portrait-crop"><img src={portraitImage.src} alt={`Illustration of Bagus Giovani holding a laptop: ${portraitImage.label}`} />{!reduce && chatWipe > 0 && <div className="pixel-reveal hero-chat-wipe" key={chatWipe} aria-hidden="true">{Array.from({ length: 6 }, (_, i) => <i key={i} style={{ '--row': i } as React.CSSProperties} />)}</div>}</div></div>
      <PortfolioChat open={chatOpen} onOpenChange={changeChat} />
      <div className="retro-cards">{cards.map(({icon: Icon, label, index}, i) => <button type="button" className={`retro-float retro-float-${i + 1}`} key={index} aria-pressed={selected === i} onClick={() => selectCard(i)}>
        <span className="retro-float-fill" aria-hidden="true" />
        <Icon aria-hidden="true" /><span className="retro-float-text"><small>{index}</small><strong>{label}</strong></span><Check size={17} aria-hidden="true" /><span className="retro-card-accent" aria-hidden="true"><i className="retro-card-strip" /><i className="retro-card-spinner" /></span>
      </button>)}</div>
    </div>
    <div className="retro-ticker" aria-hidden="true"><div className="ticker-desktop">{Array.from({length: 4}, (_, i) => <span key={i}>CUSTOM DESIGN <b>✦</b> PRODUCT ENGINEER <b>✦</b> AI AGENT ORCHESTRATION <b>✦</b> GLOBAL PROJECTS <b>✦</b> </span>)}</div><div className="ticker-mobile">{Array.from({length: 4}, (_, i) => <span key={i}>CUSTOM DESIGN <b>✦</b> PRODUCT ENGINEER <b>✦</b> AI AGENT <b>✦</b> ORCHESTRATOR <b>✦</b> GLOBAL PROJECTS <b>✦</b> </span>)}</div></div>
  </section>
}
