'use client'

export default function ComingSoonStyle({ theme }: { theme: 'cosmic' | 'pixelazed' }) {
  const cosmic = theme === 'cosmic'
  return <section className={`style-teaser style-teaser-${theme}`}>
    <div className="teaser-art" aria-hidden="true" />
    <div className="teaser-content">
      <p className="teaser-index">{cosmic ? '✳  COSMIC SKETCH / A NEW UNIVERSE' : '✦  PIXELAZED / WORLD UNDER CONSTRUCTION'}</p>
      {cosmic && <p className="teaser-handwritten">something colorful is on its way... <span>↗</span></p>}
      <h1>{cosmic ? <>COMING<br /><em>SOON!</em></> : <>A NEW WORLD<br /><em>IS LOADING<span>_</span></em></>}</h1>
      <p className="teaser-description">{cosmic ? 'A universe of bold splashes, sketchbook lines and cel-shaded imagination is taking shape.' : 'A world of pixel-art characters, dimensional landscapes and atmospheric light is taking shape.'}</p>
      <p className="teaser-status"><span aria-hidden="true">{cosmic ? '✷' : '▰'}</span> COMING SOON <i /> WORK IN PROGRESS</p>
      <p className="teaser-hint">↑ &nbsp; Explore another art style above</p>
    </div>
    <div className="teaser-footer" aria-hidden="true"><span>GIO / ART STYLE ARCHIVE</span><span>{cosmic ? 'IMAGINE ✳ SKETCH ✳ CREATE' : 'HD-2D / PIXELS MEET WORLDS'}</span></div>
  </section>
}
