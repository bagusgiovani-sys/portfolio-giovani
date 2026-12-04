'use client'

function CosmicWaiting() {
  return <section className="coming-cosmic">
    <div className="cosmic-paper-grain" aria-hidden="true" />
    <div className="cosmic-wait-copy">
      <p className="cosmic-wait-eyebrow"><span>✳</span> A NEW UNIVERSE IS TAKING SHAPE</p>
      <div className="cosmic-wait-note">a little idea, a whole galaxy <span>↘</span></div>
      <h1>COMING<br /><em>SOON<span>!</span></em></h1>
      <p className="cosmic-wait-description">Cosmic Sketch is in the works. Expect big ideas, colorful chaos, and a little magic from another universe.</p>
      <div className="cosmic-wait-status"><span className="cosmic-status-star">✷</span><span><strong>WORK IN PROGRESS</strong><small>Good things take a little space.</small></span></div>
      <p className="cosmic-wait-switch">↑ &nbsp; Explore another art style above</p>
    </div>
    <div className="cosmic-wait-art" aria-hidden="true">
      <div className="cosmic-paint cosmic-paint-one" /><div className="cosmic-paint cosmic-paint-two" />
      <div className="cosmic-doodle-orbit cosmic-doodle-one" /><div className="cosmic-doodle-orbit cosmic-doodle-two" />
      <div className="cosmic-wait-planet"><div className="cosmic-planet-face">✦</div></div>
      <span className="cosmic-doodle cosmic-doodle-a">✳</span><span className="cosmic-doodle cosmic-doodle-b">✦</span><span className="cosmic-doodle cosmic-doodle-c">✴</span>
      <div className="cosmic-wait-sticker">MADE OF<br /><strong>IDEAS!</strong> ✺</div>
      <div className="cosmic-wait-caption">COSMIC SKETCH / FIELD NOTES 001</div>
    </div>
    <div className="cosmic-wait-footer"><span>GIO’S ART STYLE ARCHIVE</span><span>IMAGINE / DESIGN / EXPLORE ✳</span></div>
  </section>
}

function PixelWaiting() {
  return <section className="coming-pixel">
    <div className="pixel-sky-grid" aria-hidden="true" />
    <div className="pixel-hud"><span>✦ WORLD 02</span><span>STATUS / BUILDING</span></div>
    <div className="pixel-wait-layout">
      <div className="pixel-wait-copy">
        <p className="pixel-wait-label">▶ &nbsp; GIO’S ART STYLE ARCHIVE</p>
        <h1>PIXEL<span>AZED</span><b>_</b></h1>
        <div className="pixel-dialog"><div className="pixel-dialog-bar"><span>● ● ●</span><span>INCOMING TRANSMISSION</span><span>✕</span></div><div className="pixel-dialog-body"><small>NEW WORLD DETECTED</small><strong>COMING SOON!</strong><p>Work in progress. A pixel-art world with dimensional 3D elements is loading.</p><div className="pixel-loading" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></div><span>BUILDING WORLD...</span></div></div>
        <p className="pixel-wait-switch">↑ CHOOSE ANOTHER ART STYLE ABOVE</p>
      </div>
      <div className="pixel-game-scene" aria-hidden="true">
        <div className="pixel-cloud pixel-cloud-one" /><div className="pixel-cloud pixel-cloud-two" />
        <span className="pixel-game-star pixel-game-star-one">✦</span><span className="pixel-game-star pixel-game-star-two">✚</span>
        <div className="pixel-game-sun" /><div className="pixel-mountain pixel-mountain-back" /><div className="pixel-mountain pixel-mountain-front" />
        <div className="pixel-game-cube"><i /><i /><i /></div>
        <div className="pixel-game-platform"><i /><i /><i /><i /></div>
        <div className="pixel-scene-tag">2D PIXELS + 3D OBJECTS</div>
      </div>
    </div>
    <div className="pixel-wait-footer"><span>© GIO / PIXELAZED</span><span>PRESS START TO IMAGINE_</span></div>
  </section>
}

export default function ComingSoonStyle({ theme }: { theme: 'cosmic' | 'pixelazed' }) {
  return theme === 'cosmic' ? <CosmicWaiting /> : <PixelWaiting />
}
