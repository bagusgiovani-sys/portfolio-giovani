'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { featuredProjects } from '@/lib/featured-projects'
import { usePortfolioMotion } from '@/components/layout/PortfolioTheme'
import RetroHero from './RetroHero'
import ArtRevealScene from './ArtRevealScene'
import { ToolkitScene, ApproachScene, JourneyScene, FeedbackScene, TerminalScene, MissionScene } from './RetroInteractiveScenes'

const scenes = [
  { id: 'home', name: 'Home', tag: 'THE INTRO' }, { id: 'about', name: 'About', tag: 'THE PERSON' },
  { id: 'skills', name: 'Skills', tag: 'THE TOOLKIT' }, { id: 'why', name: 'Approach', tag: 'THE METHOD' },
  { id: 'projects', name: 'Projects', tag: 'THE WORK' }, { id: 'experience', name: 'Experience', tag: 'THE JOURNEY' },
  { id: 'feedback', name: 'Feedback', tag: 'THE RESPONSE' }, { id: 'faq', name: 'FAQ', tag: 'THE ANSWERS' },
  { id: 'contact', name: 'Contact', tag: 'THE NEXT STEP' },
]
export default function RetroExperience() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [wipe, setWipe] = useState(0)
  const [project, setProject] = useState(0)
  const [unlockedStyles, setUnlockedStyles] = useState<number[]>([])
  const motionEnabled = usePortfolioMotion()
  const touch = useRef<{ x: number; y: number } | null>(null)
  const go = useCallback((next: number) => { const target = Math.max(0, Math.min(scenes.length - 1, next)); if (target === index) return; setDirection(target > index ? 1 : -1); setIndex(target); setWipe(value => value + 1) }, [index])
  useEffect(() => { window.dispatchEvent(new CustomEvent('portfolio-scene-changed', { detail: index })) }, [index])
  useEffect(() => {
    const navigate = (event: Event) => { const id = (event as CustomEvent<string>).detail; const next = scenes.findIndex(scene => scene.id === id); if (next >= 0) go(next) }
    const keys = (event: KeyboardEvent) => { if (event.altKey || event.metaKey || event.ctrlKey || /INPUT|TEXTAREA|SELECT/.test((event.target as HTMLElement).tagName)) return; if (event.key === 'ArrowRight') go(index + 1); if (event.key === 'ArrowLeft') go(index - 1) }
    window.addEventListener('portfolio-scene', navigate); window.addEventListener('keydown', keys)
    return () => { window.removeEventListener('portfolio-scene', navigate); window.removeEventListener('keydown', keys) }
  }, [go, index])
  const current = featuredProjects[project]
  const tickerWords = [
    '', 'PERSONAL STYLE / CUSTOM DESIGN / BUILT WITH INTENT /',
    'REACT / TYPESCRIPT / NEXT.JS / INTERACTION /',
    'DETAIL / CRAFT / ACCESSIBILITY / PERFORMANCE /',
    'IDEA / DESIGN / BUILD / REAL PROJECTS /',
    'TEACH / LEARN / CREATE / GROW /',
    'PEOPLE / FEEDBACK / REFINE / REPEAT /',
    'ASK / THINK / MAKE / SHARE /',
    'CONNECT / COLLABORATE / CREATE /',
  ]
  return <div className={`retro-experience ${index === 0 ? "at-home" : "at-scene"}`} onTouchStart={event => { touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY } }} onTouchEnd={event => { const start = touch.current; touch.current = null; if (!start || (event.target as HTMLElement).closest('a,button,select,input,textarea')) return; const dx = event.changedTouches[0].clientX - start.x; const dy = event.changedTouches[0].clientY - start.y; if (Math.abs(dx) < 80 || Math.abs(dx) <= Math.abs(dy)) return; go(index + (dx < 0 ? 1 : -1)) }} onClick={event => { const anchor = (event.target as HTMLElement).closest('a[href^="#"]'); if (!anchor) return; const id = anchor.getAttribute('href')?.slice(1); const target = scenes.findIndex(scene => scene.id === id); if (target >= 0) { event.preventDefault(); go(target) } }}>
    <div className="retro-scene-window"><div className={`retro-scene scene-${scenes[index].id}`} key={scenes[index].id}>
      {index === 0 && <RetroHero />}
      {index === 1 && <ArtRevealScene unlocked={unlockedStyles} onUnlock={value => setUnlockedStyles(previous => previous.includes(value) ? previous : [...previous, value])} />}
      {index === 2 && <ToolkitScene />}
      {index === 3 && <ApproachScene />}
      {index === 4 && <section className="scene-layout scene-work" aria-label="Highlighted projects"><div className="scene-copy"><small>04 / SELECTED WORK</small><h1>REAL<br /><em>PROJECTS.</em></h1><p>Pick a cartridge to load a project. Every one has a story.</p><div className="project-deck" aria-label="Choose a project">{featuredProjects.map((item, i) => <button key={item.id} type="button" className="project-cartridge" aria-pressed={project === i} onClick={() => setProject(i)}><span className="cartridge-edge" aria-hidden="true"/><span className="cartridge-label"><small>GIO / {String(i + 1).padStart(2, '0')}</small><strong>{item.title}</strong><span>{project === i ? '● LOADED' : '▶ LOAD PROJECT'}</span></span></button>)}</div></div><article className="work-card" key={current.id} aria-live="polite"><div className="work-window-bar"><span>● ● ●</span><strong>PROJECT PLAYER / {String(project + 1).padStart(2, '0')}</strong><span>■</span></div><div className="work-image">{current.image ? <img src={current.image} className={/\.gif(?:[?#]|$)/i.test(current.image) ? "work-gif" : undefined} alt={`Preview of ${current.title}`} /> : <div className="work-coming-soon"><span>PROJECT PLAYER / PREVIEW</span><strong>COMING<br />SOON<span>.</span></strong><small>VISUAL LOADING...</small></div>}</div><div className="work-info"><small>{current.category} / {String(project + 1).padStart(2, '0')}</small><h2>{current.title}</h2><p>{current.summary}</p><div className="work-tags">{current.badges.map(tag => <span key={tag}>{tag}</span>)}</div>{current.link ? <a href={current.link} target="_blank" rel="noopener noreferrer">VISIT PROJECT <ArrowUpRight size={16} /></a> : <span className="work-no-link">PROJECT PREVIEW</span>}</div></article></section>}
      {index === 5 && <JourneyScene />}
      {index === 6 && <FeedbackScene />}
      {index === 7 && <TerminalScene />}
      {index === 8 && <MissionScene />}
    </div>{motionEnabled && wipe > 0 && <div className={`pixel-reveal ${direction > 0 ? 'pixel-reveal-next' : 'pixel-reveal-prev'}`} key={wipe} aria-hidden="true">{Array.from({length: 6}, (_, i) => <i key={i} style={{ '--row': i } as React.CSSProperties} />)}</div>}</div>
    {index !== 0 && (index === 1 || index === 6 ? <div className={`scene-orbit-ticker orbit-${scenes[index].id}`} aria-hidden="true"><svg viewBox="0 0 120 120"><defs><path id="scene-orbit-path" d="M 60,60 m -45,0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0" /></defs><text><textPath href="#scene-orbit-path">{tickerWords[index]} {tickerWords[index]}</textPath></text></svg><span>✦</span></div> : <div className={`scene-marquee ticker-${scenes[index].id} ${index === 2 || index === 5 ? 'ticker-vertical' : 'ticker-stripes'}`} aria-hidden="true"><div>{[0, 1, 2, 3].map(copy => <span key={copy}>{tickerWords[index]} {tickerWords[index]} </span>)}</div></div>)}

  </div>
}
