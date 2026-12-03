'use client'

import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'

type Message = { role: 'user' | 'assistant'; text: string }

export default function PortfolioChat({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [messages, setMessages] = useState<Message[]>([{ role: 'assistant', text: 'Hey, I’m VanGio, Gio’s AI assistant. Ask me about his work, projects, or skills. I’ll keep it simple.' }])
  const messagesRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const greetingRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const element = messagesRef.current
    if (element) element.scrollTop = element.scrollHeight
  }, [messages, busy, open])
  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  function closeChat() {
    onOpenChange(false)
    requestAnimationFrame(() => greetingRef.current?.focus())
  }

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = input.trim()
    if (!text || busy) return
    setInput('')
    setMessages(items => [...items, { role: 'user', text }])
    setBusy(true)
    try {
      const response = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: text }) })
      const data = await response.json()
      setMessages(items => [...items, { role: 'assistant', text: response.ok ? data.answer : data.error || 'Chat is unavailable right now.' }])
    } catch {
      setMessages(items => [...items, { role: 'assistant', text: 'Chat is unavailable right now. Please try again later.' }])
    } finally { setBusy(false) }
  }

  return <div className="portfolio-chat" onTouchStart={event => event.stopPropagation()} onTouchEnd={event => event.stopPropagation()} onKeyDown={event => { if (event.key === 'Escape' && open) { event.stopPropagation(); closeChat() } }}>
    <div className={`portfolio-chat-bubble ${open ? 'is-chatting' : ''}`}>
      {!open ? <button ref={greetingRef} type="button" className="portfolio-chat-greeting" aria-expanded={false} onClick={() => onOpenChange(true)}><span>LET’S TALK</span><span aria-hidden="true">↗</span></button> : <section id="portfolio-chat-content" aria-label="Chat with VanGio">
        <div className="portfolio-chat-bubble-header"><span>VANGIO / AI ASSISTANT</span><button type="button" aria-label="Close chat" onClick={closeChat}><X size={17} /></button></div>
        <div ref={messagesRef} className="portfolio-chat-conversation" aria-live="polite" aria-busy={busy}>{messages.map((message, index) => <p key={index} className={`chat-line chat-line-${message.role}`}><strong>{message.role === 'user' ? 'YOU' : 'VANGIO'}</strong>{message.text}</p>)}{busy && <p className="chat-line chat-line-assistant chat-thinking"><strong>VANGIO</strong><span>Thinking <span className="chat-dots" aria-hidden="true"><i /><i /><i /></span></span><span className="sr-only">, waiting for a response</span></p>}</div>
        <form onSubmit={send} className="portfolio-chat-composer"><label className="sr-only" htmlFor="portfolio-chat-input">Your message</label><input ref={inputRef} id="portfolio-chat-input" value={input} onChange={event => setInput(event.target.value)} maxLength={1000} placeholder="Ask me anything…" /><button type="submit" disabled={busy || !input.trim()} aria-label="Send message">↗</button></form>
      </section>}
    </div>
  </div>
}
