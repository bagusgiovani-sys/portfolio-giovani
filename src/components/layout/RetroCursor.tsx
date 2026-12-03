'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function RetroCursor() {
  const layer = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    let last = 0
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== 'mouse' || performance.now() - last < 30 || !layer.current) return
      last = performance.now()
      const pixel = document.createElement('i')
      pixel.style.left = `${event.clientX}px`
      pixel.style.top = `${event.clientY}px`
      layer.current.appendChild(pixel)
      gsap.to(pixel, { x: -14, y: 20, scale: 0.25, opacity: 0, duration: 0.65, ease: 'steps(5)', onComplete: () => pixel.remove() })
      while (layer.current.childElementCount > 24) { const oldest = layer.current.firstElementChild; if (!oldest) break; gsap.killTweensOf(oldest); oldest.remove() }
    }
    window.addEventListener('pointermove', move, { passive: true })
    const container = layer.current
    return () => { window.removeEventListener('pointermove', move); if (container) { gsap.killTweensOf(container.children); container.replaceChildren() } }
  }, [])

  return <div ref={layer} className="retro-cursor-trail" aria-hidden="true" />
}
