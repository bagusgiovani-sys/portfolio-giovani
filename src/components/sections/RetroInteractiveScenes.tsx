'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { ArrowUpRight, Github, Instagram, Linkedin, Mail } from 'lucide-react'
import { contactData, experienceData, faqData, skillsData, testimonialsData } from '@/lib/data'
import { usePortfolioMotion } from '@/components/layout/PortfolioTheme'

const tools = skillsData.pages.flat()
const stages = [
  { name: 'Discover', detail: 'Understand the people, goals, and constraints behind the idea.' },
  { name: 'Design', detail: 'Shape a visual direction and interactions that fit the story.' },
  { name: 'Build', detail: 'Turn the direction into a responsive, maintainable experience.' },
  { name: 'Refine', detail: 'Test, polish, and improve the details across devices.' },
]
const subscribeReducedMotion = (callback: () => void) => { const media = window.matchMedia('(prefers-reduced-motion: reduce)'); media.addEventListener('change', callback); return () => media.removeEventListener('change', callback) }
const reducedMotionSnapshot = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const serverMotionSnapshot = () => false

export function ToolkitScene() {
  const [selected, setSelected] = useState(0)
  const skill = tools[selected]
  return <section className="scene-layout scene-skills" aria-label="Skills"><div className="scene-copy"><small>02 / THE TOOLKIT</small><h1>TOOLS<br/><em>WITH INTENT.</em></h1><p>Tap a tool, or drag it into the frame, to see how I use it.</p><div className="tool-rack" aria-label="Choose a skill">{tools.map((item, i) => <button type="button" draggable key={item.name} aria-pressed={i === selected} onClick={() => setSelected(i)} onDragStart={event => event.dataTransfer.setData('text/plain', String(i))}><span>{String(i + 1).padStart(2, '0')}</span>{item.name}</button>)}</div></div><div className="tool-frame" onDragOver={event => event.preventDefault()} onDrop={event => { event.preventDefault(); const raw = event.dataTransfer.getData('text/plain'); const i = Number(raw); if (raw !== '' && Number.isInteger(i) && i >= 0 && i < tools.length) setSelected(i) }}><div className="tool-frame-head">EQUIPPED / {String(selected + 1).padStart(2, '0')} <span>+</span></div><div className="tool-frame-inner" key={skill.name}><small>TOOL SELECTED</small><strong>{skill.name}</strong><p>{skill.description}</p></div><div className="tool-frame-foot">DRAG OR TAP TO SWAP / GIO TOOLKIT</div></div></section>
}

export function ApproachScene() {
  const [stage, setStage] = useState(0)
  return <section className="scene-layout scene-method" aria-label="Approach"><div className="scene-copy"><small>03 / THE METHOD</small><h1>PEEL<br/><em>BACK.</em></h1><p>Every good experience has layers. Peel them back to see how an idea becomes a product.</p></div><div className="layer-stack"><div className="layer-stack-head">PROCESS FILE / {String(stage + 1).padStart(2, '0')} OF 04</div><div className="layer-sheet" key={stage}><small>0{stage + 1} / THE {stages[stage].name.toUpperCase()} LAYER</small><strong>{stages[stage].name}</strong><p>{stages[stage].detail}</p><button type="button" onClick={() => setStage((stage + 1) % stages.length)}>{stage === stages.length - 1 ? 'START AGAIN' : 'PEEL NEXT LAYER'} <span aria-hidden="true">↗</span></button></div><div className="layer-tabs" aria-label="Choose a process layer">{stages.map((item, i) => <button type="button" key={item.name} aria-pressed={stage === i} onClick={() => setStage(i)}>0{i + 1} / {item.name}</button>)}</div></div></section>
}

export function JourneyScene() {
  const [stop, setStop] = useState(0)
  const item = experienceData.items[stop]
  return <section className="scene-layout scene-journey" aria-label="Experience"><div className="scene-copy"><small>05 / THE JOURNEY</small><h1>WORK.<br/><em>LEARN.</em><br/>REPEAT.</h1><p>Choose a stop to explore a chapter of my journey.</p></div><div className="journey-map"><div className="journey-map-title">GIO / CAREER MAP <span>MOVE THE MARKER</span></div><div className="journey-route">{experienceData.items.map((entry, i) => <button type="button" key={entry.id} aria-pressed={stop === i} onClick={() => setStop(i)}><span className="journey-pin">{i === stop ? '◆' : '◇'}</span><strong>0{i + 1}</strong><small>{entry.period}</small></button>)}</div><article className="journey-chapter" key={item.id} aria-live="polite"><small>CHAPTER 0{stop + 1} / {item.period}</small><h2>{item.company}</h2><strong>{item.role} / {item.about}</strong><p>{item.description}</p></article></div></section>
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

