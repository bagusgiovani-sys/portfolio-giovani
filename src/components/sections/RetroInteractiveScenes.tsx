'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { ArrowUpRight, Github, Instagram, Linkedin, Mail } from 'lucide-react'
import { contactData, experienceData, faqData, skillsData, testimonialsData } from '@/lib/data'
import { usePortfolioMotion } from '@/components/layout/PortfolioTheme'
import { extraRetroSkills, skillPixels } from '@/lib/retro-toolkit'

const tools = [...skillsData.pages.flat(), ...extraRetroSkills]
const stages = [
  { name: 'Find the problem', detail: 'Identify the real problem, who it affects, and what success should look like.', art: ['00111100','01100110','00000110','00001100','00011000','00011000','00000000','00011000'] },
  { name: 'Listen first', detail: 'Understand the client’s goals and the people who will use the product, including their needs and constraints.', art: ['00111100','01111110','11111111','11011011','11111111','01111110','00111000','01100000'] },
  { name: 'Shape features', detail: 'Translate those needs into clear app features and prioritize the ones that solve the right problems.', art: ['11000011','11011011','00011000','11111111','00111100','00111100','01100110','11000011'] },
  { name: 'Plan the system', detail: 'Map the experience, data, and technical structure before choosing how to build it.', art: ['11100111','10100101','11100111','01011010','01111110','00011000','00111100','00100100'] },
  { name: 'Build and test', detail: 'Turn the plan into a responsive product, testing the important interactions as it takes shape.', art: ['11000011','01100110','00111100','00011000','00111100','01100110','11000011','10000001'] },
  { name: 'Fast and safe', detail: 'Check performance, accessibility, and safety so the experience stays dependable across devices.', art: ['00011000','01111110','11111111','11011011','11011011','01111110','00111100','00011000'] },
  { name: 'Visual direction', detail: 'Give the product a unique, personal visual language that stands out and fits its story.', art: ['10011001','01011010','00111100','11111111','00111100','01011010','10011001','00011000'] },
]
const subscribeReducedMotion = (callback: () => void) => { const media = window.matchMedia('(prefers-reduced-motion: reduce)'); media.addEventListener('change', callback); return () => media.removeEventListener('change', callback) }
const reducedMotionSnapshot = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const serverMotionSnapshot = () => false

function PixelRefresh() {
  return <div className="tool-pixel-refresh" aria-hidden="true">{Array.from({ length: 48 }, (_, index) => <i key={index} style={{ '--pixel-delay': (index * 7) % 11 } as React.CSSProperties} />)}</div>
}

export function ToolkitScene() {
  const [selected, setSelected] = useState(0)
  const [load, setLoad] = useState(0)
  function selectSkill(index: number) { setSelected(index); setLoad(value => value + 1) }
  const skill = tools[selected]
  return <section className="scene-layout scene-skills" aria-label="Skills"><div className="scene-copy"><small>02 / THE TOOLKIT</small><h1>TOOLS<br/><em>WITH INTENT.</em></h1><p>Tap a tool, or drag it into the frame, to see how I use it.</p><div className="tool-rack" aria-label="Choose a skill">{tools.map((item, i) => <button type="button" draggable key={item.name} aria-pressed={i === selected} onClick={() => selectSkill(i)} onDragStart={event => event.dataTransfer.setData('text/plain', String(i))}><span>{String(i + 1).padStart(2, '0')}</span>{item.name}</button>)}</div></div><div className="tool-frame" onDragOver={event => event.preventDefault()} onDrop={event => { event.preventDefault(); const raw = event.dataTransfer.getData('text/plain'); const i = Number(raw); if (raw !== '' && Number.isInteger(i) && i >= 0 && i < tools.length) selectSkill(i) }}><div className="tool-frame-head">EQUIPPED / {String(selected + 1).padStart(2, '0')} <span>+</span></div><div className="tool-frame-inner" key={`${skill.name}-${load}`} aria-live="polite"><div className="tool-detail"><div><small>TOOL SELECTED</small><strong>{skill.name}</strong><p>{skill.description}</p></div><svg className="tool-pixel-icon" viewBox="0 0 8 8" aria-hidden="true" shapeRendering="crispEdges">{(skillPixels[skill.name] ?? []).flatMap((row, y) => [...row].map((pixel, x) => pixel === '1' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" /> : null))}</svg></div><PixelRefresh /></div><div className="tool-frame-foot">DRAG OR TAP TO SWAP / GIO TOOLKIT</div></div></section>
}

export function ApproachScene() {
  const [stage, setStage] = useState(0)
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward')
  function turnPage(next: number) {
    if (next === stage || next < 0 || next >= stages.length) return
    setDirection(next > stage ? 'forward' : 'backward')
    setStage(next)
  }
  return <section className="scene-layout scene-method" aria-label="Approach"><div className="scene-copy"><small>03 / THE METHOD</small><h1>TURN<br/><em>THE PAGE.</em></h1><p>This is how I solve real problems through products: from understanding people and their needs to building a useful, distinctive experience.</p></div><div className="method-book"><div className="method-book-head"><span>GIO / PROCESS BOOK</span><span>CHAPTER {String(stage + 1).padStart(2, '0')} / {String(stages.length).padStart(2, '0')}</span></div><div className="method-book-spread"><div className="method-book-cover" aria-hidden="true"><small>PROCESS / 0{stage + 1}</small><div className="method-pixel-art" key={stage}>{stages[stage].art.flatMap((row, y) => [...row].map((pixel, x) => <i key={`${x}-${y}`} className={pixel === '1' ? 'is-ink' : ''} style={{ '--art-delay': (x + y) % 5 } as React.CSSProperties} />))}</div><small>FRAME / 0{stage + 1}</small></div><div className="method-book-page-wrap"><article className={`method-book-page turn-${direction}`} key={stage} aria-live="polite"><small>CHAPTER 0{stage + 1} / THE METHOD</small><strong>{stages[stage].name}</strong><p>{stages[stage].detail}</p><span className="method-page-number">0{stage + 1} / {String(stages.length).padStart(2, '0')}</span></article></div><PixelRefresh key={stage} /></div><div className="method-book-controls"><button type="button" onClick={() => turnPage(stage - 1)} disabled={stage === 0} aria-label="Previous chapter">&larr; PREV</button><div className="method-chapters" role="group" aria-label="Choose a chapter">{stages.map((item, i) => <button type="button" key={item.name} aria-pressed={stage === i} onClick={() => turnPage(i)}>{String(i + 1).padStart(2, '0')}<span className="sr-only"> / {item.name}</span></button>)}</div><button type="button" onClick={() => turnPage(stage + 1)} disabled={stage === stages.length - 1} aria-label="Next chapter">NEXT &rarr;</button></div></div></section>
}

export function JourneyScene() {
  const [stop, setStop] = useState(0)
  const item = experienceData.items[stop]
  return <section className="scene-layout scene-journey" aria-label="Experience"><div className="scene-copy"><small>05 / THE JOURNEY</small><h1>WORK.<br/><em>LEARN.</em><br/>REPEAT.</h1><p>Choose a stop to explore a chapter of my journey.</p></div><div className="journey-map" style={{ '--journey-x': `${((stop + .5) / experienceData.items.length) * 100}%`, '--journey-count': experienceData.items.length } as React.CSSProperties}><div className="journey-map-title">GIO / CAREER MAP <span>MOVE THE MARKER</span></div><div className="journey-route">{experienceData.items.map((entry, i) => <button type="button" key={entry.id} aria-pressed={stop === i} onClick={() => setStop(i)}><span className="journey-pin">{i === stop ? '◆' : '◇'}</span><strong>0{i + 1}</strong><small>{entry.period}</small></button>)}</div><div className="journey-connector" key={`connector-${item.id}`} aria-hidden="true"><i /></div><article className="journey-chapter" key={item.id} aria-live="polite"><small>CHAPTER 0{stop + 1} / {item.period}</small><h2>{item.company}</h2><strong>{item.role} / {item.about}</strong><p>{item.description}</p></article></div></section>
}

export function FeedbackScene() {
  const [selected, setSelected] = useState<number | null>(null)
  return <section className="scene-layout scene-feedback" aria-label="Feedback"><div className="scene-copy"><small>06 / THE RESPONSE</small><h1>WORDS<br/><em>THAT STICK.</em></h1><p>{testimonialsData.subtitle}</p><p>Pick a note off the wall to read it.</p></div><div className="note-wall"><div className="note-wall-head">THE FEEDBACK WALL / PICK A NOTE</div><div className="note-pile">{testimonialsData.items.map((item, i) => <button type="button" key={item.id} className={`wall-note note-${i}`} aria-pressed={selected === i} onClick={() => setSelected(selected === i ? null : i)}><span>0{i + 1} / {item.company}</span><strong>{selected === i ? item.text : 'PULL TO READ ↗'}</strong>{selected === i && <small>{item.author} / {item.role}</small>}</button>)}</div></div></section>
}

export function TerminalScene() {
  const [question, setQuestion] = useState(0)
  const [length, setLength] = useState(0)
  const motion = usePortfolioMotion()
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, reducedMotionSnapshot, serverMotionSnapshot)
  const answer = faqData.items[question].answer
  useEffect(() => {
    if (!motion || reducedMotion) return
    const timer = window.setInterval(() => setLength(value => { if (value + 3 >= answer.length) { window.clearInterval(timer); return answer.length } return value + 3 }), 22)
    return () => window.clearInterval(timer)
  }, [answer, motion, reducedMotion])
  return <section className="scene-layout scene-faq" aria-label="Frequently asked questions"><div className="scene-copy"><small>07 / THE ANSWERS</small><h1>GOOD<br/><em>QUESTIONS.</em></h1><p>Choose a command to ask me something.</p><div className="terminal-questions">{faqData.items.map((item, i) => <button type="button" key={item.id} aria-pressed={question === i} onClick={() => { if (i !== question) { setQuestion(i); setLength(0) } }}><span>0{i + 1} /</span> {item.question}</button>)}</div></div><div className="faq-terminal"><div className="terminal-bar">● ● ● <span>GIO.EXE / ANSWERS</span></div><div className="terminal-screen"><small>GIO@PORTFOLIO:~$ ASK --{String(question + 1).padStart(2, '0')}</small><h2>{faqData.items[question].question}</h2><p aria-hidden="true">{motion && !reducedMotion ? answer.slice(0, length) : answer}<span className="terminal-cursor">_</span></p><span className="sr-only">{answer}</span></div><div className="terminal-foot">SYSTEM READY / SELECT A QUESTION</div></div></section>
}

const missionTypes = ['A website', 'A product', 'A collaboration', 'Something else']
export function MissionScene() {
  const [mission, setMission] = useState('')
  const subject = encodeURIComponent(mission ? `Let's talk about ${mission.toLowerCase()}` : 'Let’s work together')
  return <section className="scene-layout scene-contact" aria-label="Contact"><div className="scene-copy"><small>08 / THE NEXT STEP</small><h1>LET’S<br/><em>MAKE IT</em><br/>REAL.</h1><p>What are we making? Pick a mission and choose how to reach me.</p></div><div className="mission-card"><div className="mission-head"><span>MISSION CARD / 001</span><span>GIO + YOU</span></div><strong>LET&apos;S BUILD<br/>SOMETHING.</strong><small>01 / CHOOSE YOUR MISSION</small><div className="mission-options">{missionTypes.map(item => <button type="button" key={item} aria-pressed={mission === item} onClick={() => setMission(item)}>{item}</button>)}</div><small>02 / MAKE CONTACT</small><div className="mission-links"><a href={`mailto:${contactData.email}?subject=${subject}`}><Mail size={16}/> EMAIL <ArrowUpRight size={14}/></a>{[{name:'LINKEDIN',Icon:Linkedin,url:contactData.socials.linkedin},{name:'INSTAGRAM',Icon:Instagram,url:contactData.socials.instagram},{name:'GITHUB',Icon:Github,url:contactData.socials.github}].map(({name,Icon,url}) => <a key={name} href={url} target="_blank" rel="noopener noreferrer"><Icon size={16}/> {name} <ArrowUpRight size={14}/></a>)}</div></div></section>
}

