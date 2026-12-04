'use client'

export default function ComingSoonStyle({ theme }: { theme: 'cosmic' | 'pixelazed' }) {
  const cosmic = theme === 'cosmic'
  return <section className={`waiting-page waiting-${theme}`}>
    <div className="waiting-grid" aria-hidden="true" />
    <div className="waiting-orbit waiting-orbit-one" aria-hidden="true" />
    <div className="waiting-orbit waiting-orbit-two" aria-hidden="true" />
    <div className="waiting-spark waiting-spark-one" aria-hidden="true">{cosmic ? '✳' : '✦'}</div>
    <div className="waiting-spark waiting-spark-two" aria-hidden="true">{cosmic ? '✦' : '✚'}</div>
    <div className="waiting-content">
      <p className="waiting-eyebrow">GIO / ART STYLE ARCHIVE <span>✦</span> {cosmic ? 'A NEW UNIVERSE' : '2D / 3D'}</p>
      <div className="waiting-badge">{cosmic ? '✺' : '▦'} &nbsp; UNDER CONSTRUCTION</div>
      <h1>{cosmic ? <>COSMIC<br /><em>SKETCH.</em></> : <>PIXEL<br /><em>AZED.</em></>}</h1>
      <div className="waiting-message"><span aria-hidden="true">↗</span><div><strong>Coming soon!</strong><p>Work in progress.</p></div></div>
      <p className="waiting-hint">Explore another art style using the picker above.</p>
    </div>
    <div className="waiting-bottom" aria-hidden="true"><span>DESIGN / EXPERIMENT / CREATE</span><span>{cosmic ? 'COSMIC SKETCH' : 'PIXELAZED / 2D + 3D'} &nbsp; © GIO</span></div>
  </section>
}
