import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import ChristmasWorld from './components/ChristmasWorld.jsx'
import { useWinterAudio } from './hooks/useWinterAudio.js'

const wishes = [
  { title: 'Valentina, que tengas luz', text: 'Que incluso en las noches más frías encuentres motivos para sonreír y sigas brillando a tu manera.' },
  { title: 'Valentina, encuentra calma', text: 'Que la paz llegue despacio, se quede contigo y abrace cada nuevo comienzo que decidas vivir.' },
  { title: 'Valentina, conserva la magia', text: 'Que nunca pierdas la capacidad de sorprenderte con las pequeñas cosas ni la fuerza de tus sueños.' },
  { title: 'Valentina, te deseo amor', text: 'Que tus días estén llenos de momentos cálidos, cariño sincero y personas que cuiden tu corazón.' },
]

export default function App() {
  const [started, setStarted] = useState(false)
  const [finale, setFinale] = useState(false)
  const [wish, setWish] = useState(null)
  const [musicOpen, setMusicOpen] = useState(false)
  const [quality, setQuality] = useState('high')
  const [ambientOn, setAmbientOn] = useState(false)
  const { toggle: toggleAmbient, stop: stopAmbient } = useWinterAudio()
  const introRef = useRef(null)
  const titleRef = useRef(null)
  const wishRef = useRef(null)
  const finaleRef = useRef(null)

  useEffect(() => {
    gsap.fromTo('.intro-kicker', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, delay: .25, ease: 'power3.out' })
    gsap.fromTo('.intro-title', { y: 34, opacity: 0, letterSpacing: '0.32em' }, { y: 0, opacity: 1, letterSpacing: '0.12em', duration: 1.5, delay: .45, ease: 'power3.out' })
    gsap.fromTo('.intro-copy, .enter-button', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay: 1, stagger: .15, ease: 'power3.out' })
  }, [])

  useEffect(() => {
    if (wish) gsap.fromTo(wishRef.current, { y: 24, opacity: 0, scale: .96 }, { y: 0, opacity: 1, scale: 1, duration: .65, ease: 'power3.out' })
  }, [wish])

  useEffect(() => {
    if (finale) gsap.fromTo(finaleRef.current, { opacity: 0, scale: .92, y: 22 }, { opacity: 1, scale: 1, y: 0, duration: 1.1, ease: 'power3.out' })
  }, [finale])

  const start = useCallback(() => {
    setStarted(true)
    gsap.to(introRef.current, { opacity: 0, y: -24, duration: .8, ease: 'power2.inOut', onComplete: () => introRef.current?.classList.add('hidden') })
    gsap.fromTo('.hud', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 1, delay: .45, stagger: .1 })
  }, [])

  const revealFinale = useCallback(() => {
    setWish(null)
    setFinale(true)
  }, [])

  const replay = () => {
    setFinale(false)
    setWish(null)
    setStarted(false)
    gsap.set(introRef.current, { clearProps: 'all' })
    introRef.current?.classList.remove('hidden')
    gsap.fromTo(introRef.current, { opacity: 0 }, { opacity: 1, duration: .8 })
  }

  const changeMusic = () => {
    if (!musicOpen && ambientOn) { stopAmbient(); setAmbientOn(false) }
    setMusicOpen(value => !value)
  }
  const changeAmbient = async () => {
    if (ambientOn) { stopAmbient(); setAmbientOn(false) }
    else { await toggleAmbient(); setAmbientOn(true) }
  }
  useEffect(() => () => stopAmbient(), [stopAmbient])

  return (
    <main className="experience">
      <div className="grain" />
      <ChristmasWorld
        quality={quality}
        onWish={(index) => setWish(wishes[index % wishes.length])}
        onFinale={revealFinale}
      />

      <header className="topbar hud">
        <div className="brand"><span className="brand-mark">✧</span> PARA<span>VALENTINA</span></div>
        <div className="top-actions">
          <label className="quality-control" aria-label="Calidad gráfica">
            <span>RENDER</span>
            <select value={quality} onChange={e => setQuality(e.target.value)}>
              <option value="high">HIGH</option>
              <option value="balanced">BALANCED</option>
            </select>
          </label>
          <button className={`sound-button ${ambientOn ? 'active' : ''}`} onClick={changeAmbient} aria-pressed={ambientOn} aria-label="Activar ambiente sonoro">
            <span>◖</span> AMBIENCE {ambientOn ? 'ON' : 'OFF'}
          </button>
          <button className={`sound-button ${musicOpen ? 'active' : ''}`} onClick={changeMusic} aria-expanded={musicOpen} aria-label={musicOpen ? 'Cerrar reproductor de música' : 'Reproducir Aquel Nap ZzZz'}>
            <span>♫</span> MUSIC {musicOpen ? 'ON' : 'PLAY'}
          </button>
        </div>
      </header>

      <section ref={introRef} className={`intro-overlay ${started ? 'hidden' : ''}`}>
        <div className="intro-content">
          <p className="intro-kicker">UNA CARTA NAVIDEÑA PARA VALENTINA</p>
          <h1 className="intro-title">Para ti, Valentina</h1>
          <p className="intro-copy">Respira. La nieve cae, las luces despiertan<br/>y esta pequeña magia lleva tu nombre.</p>
          <button className="enter-button" onClick={start}>ENTRAR AL BOSQUE <span>↗</span></button>
          <div className="scroll-hint"><i /> UNA EXPERIENCIA HECHA PARA VALENTINA</div>
        </div>
      </section>

      {musicOpen && (
        <aside className="music-panel" aria-label="Reproductor de Aquel Nap ZzZz">
          <div className="music-heading">
            <span>DE REGALO PARA VALENTINA · RAUW ALEJANDRO</span>
            <button onClick={() => setMusicOpen(false)} aria-label="Cerrar reproductor">×</button>
          </div>
          <div className="music-track">
            <div className="music-track-art" aria-hidden="true">♫</div>
            <div className="music-track-copy">
              <strong>Aquel Nap ZzZz</strong>
              <span>Rauw Alejandro · VICE VERSA</span>
            </div>
          </div>
          <iframe
            title="Aquel Nap ZzZz — Audio oficial de Rauw Alejandro"
            src="https://www.youtube.com/embed/St6d4QK8GIU?autoplay=1&playsinline=1&rel=0&modestbranding=1"
            width="100%"
            height="190"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            loading="eager"
          />
          <p>Audio oficial de YouTube. Pulsa reproducir si el navegador bloquea el inicio automático.</p>
        </aside>
      )}

      <div className={`bottom-hud hud ${started ? 'visible' : ''}`}>
        <div className="hint"><span className="hint-dot" /> EXPLORA ESTE BOSQUE PARA VALENTINA <span className="hint-separator">·</span> TOCA LOS DESTELLOS</div>
        <div className="coordinates">61° N <span>·</span> 24° E</div>
      </div>

      {wish && !finale && (
        <div className="modal-layer" onClick={() => setWish(null)}>
          <article ref={wishRef} className="wish-card" onClick={e => e.stopPropagation()}>
            <button className="close-button" onClick={() => setWish(null)}>×</button>
            <span className="card-star">✧</span>
            <p className="card-eyebrow">UN MENSAJE ESPECIAL PARA VALENTINA</p>
            <h2>{wish.title}</h2>
            <p>{wish.text}</p>
            <button className="text-button" onClick={() => setWish(null)}>GUARDAR ESTE MOMENTO</button>
          </article>
        </div>
      )}

      {finale && (
        <div className="finale-layer">
          <div ref={finaleRef} className="finale-card">
            <div className="finale-star">✧</div>
            <p className="finale-eyebrow">ESTA NOCHE ESTÁ DEDICADA A VALENTINA</p>
            <h2>Feliz <em>Navidad, Valentina</em></h2>
            <p>Que la luz de esta noche ilumine tu camino y te recuerde cuánto mereces de felicidad. Este invierno fue hecho para ti.</p>
            <button className="enter-button small" onClick={replay}>VOLVER A VIVIR LA MAGIA <span>↗</span></button>
          </div>
        </div>
      )}
    </main>
  )
}
