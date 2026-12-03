'use client'

import { useEffect, useRef, useState } from 'react'
import { MessageCircle, X } from 'lucide-react'

type Message = { role: 'user' | 'assistant'; text: string }

export default function PortfolioChat() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [messages, setMessages] = useState<Message[]>([{ role: 'assistant', text: 'Hey! I’m Gio. Ask me about my work, skills, or projects.' }])
  const messagesRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = messagesRef.current
    if (element) element.scrollTop = element.scrollHeight
  }, [messages, busy, open])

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

  return <div className="portfolio-chat" onTouchStart={event => event.stopPropagation()} onTouchEnd={event => event.stopPropagation()} onKeyDown={event => { if (event.key === 'Escape' && open) { event.stopPropagation(); setOpen(false) } }}>
    {open && <section className="portfolio-chat-panel" aria-label="Portfolio chat">
      <div className="portfolio-chat-header"><div><strong>Chat with Gio</strong><small>AI portfolio assistant</small></div><button type="button" aria-label="Close chat" onClick={() => setOpen(false)}><X size={20} /></button></div>
      <div ref={messagesRef} className="portfolio-chat-messages" aria-live="polite">{messages.map((message, index) => <p key={index} className={`portfolio-chat-message portfolio-chat-${message.role}`}>{message.text}</p>)}{busy && <p className="portfolio-chat-message portfolio-chat-assistant">Thinking…</p>}</div>
      <form onSubmit={send} className="portfolio-chat-form"><label className="sr-only" htmlFor="portfolio-chat-input">Your message</label><input id="portfolio-chat-input" value={input} onChange={event => setInput(event.target.value)} maxLength={1000} placeholder="Ask a question…" /><button type="submit" disabled={busy || !input.trim()}>Send</button></form>
    </section>}
    <button type="button" className="portfolio-chat-trigger" aria-expanded={open} onClick={() => setOpen(value => !value)}><MessageCircle size={18} aria-hidden="true" /> {open ? 'Close chat' : 'Chat with me!'}</button>
  </div>
}
