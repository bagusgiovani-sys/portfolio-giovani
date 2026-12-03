'use client'

import { useState } from 'react'
import { heroPortraits, type HeroPortraitId } from '@/lib/hero-portraits'
import { useHeroPortrait } from './PortfolioTheme'

export default function PortraitCommand({ open }: { open: boolean }) {
  const [command, setCommand] = useState('')
  const [unlocked, setUnlocked] = useState(false)
  const [invalid, setInvalid] = useState(false)
  const { portrait, changePortrait } = useHeroPortrait()

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (command.trim().toLowerCase() === 'expeliarmus') { setUnlocked(true); setInvalid(false); setCommand('') }
    else setInvalid(true)
  }

  if (!open) return null
  return <div className="portrait-command" onKeyDown={event => { if (event.key !== 'Escape') event.stopPropagation() }}>
    {unlocked ? <label><span>PORTRAIT /</span><select aria-label="Choose hero portrait" value={portrait} onChange={event => changePortrait(event.target.value as HeroPortraitId)}>{heroPortraits.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label> : <form onSubmit={submit}><label htmlFor="portrait-command-input">&gt;_ <span className="sr-only">Secret command</span></label><input id="portrait-command-input" value={command} onChange={event => { setCommand(event.target.value); setInvalid(false) }} autoComplete="off" spellCheck={false} placeholder="COMMAND" maxLength={40} /><button type="submit" aria-label="Submit command">↵</button></form>}
    {invalid && <span className="portrait-command-error" role="status">UNKNOWN COMMAND</span>}
  </div>
}
