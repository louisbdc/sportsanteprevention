import { useEffect, useRef } from 'react'

interface ScrollExpandHeroProps {
  /** Image de fond plein écran (se fond au scroll). */
  bgSrc: string
  /** Visuel central qui s'agrandit du format carte au plein écran. */
  mediaSrc: string
  /** Titre en deux mots qui s'écartent au scroll. */
  line1: string
  line2: string
  revealText: string
  /** Texte SEO réel (h1 visuellement masqué). */
  seoTitle: string
}

const clamp = (v: number, a: number, b: number) => Math.min(Math.max(v, a), b)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/**
 * Hero « scroll-expand » (Direction 2 — énergie).
 *
 * Technique sticky + scroll natif (pas de détournement de la molette) : la
 * section mesure 300vh, la scène est `sticky` à 100vh. À mesure qu'on défile,
 * le média central passe du format carte au PLEIN ÉCRAN (largeur = viewport,
 * hauteur = viewport), le titre BOUGER / PRÉVENIR s'écarte et s'efface, le
 * fond se fond, puis le sous-titre + les boutons se révèlent.
 *
 * L'animation est pilotée impérativement via des refs (pas de setState par
 * frame) pour rester fluide. Repli `prefers-reduced-motion`.
 */
export default function ScrollExpandHero({
  bgSrc,
  mediaSrc,
  line1,
  line2,
  revealText,
  seoTitle,
}: ScrollExpandHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const bgRef = useRef<HTMLDivElement | null>(null)
  const mediaRef = useRef<HTMLDivElement | null>(null)
  const movRef = useRef<HTMLDivElement | null>(null)
  const ln1Ref = useRef<HTMLDivElement | null>(null)
  const ln2Ref = useRef<HTMLDivElement | null>(null)
  const revealRef = useRef<HTMLDivElement | null>(null)
  const hintRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const sx = sectionRef.current
    if (!sx) return
    const bg = bgRef.current
    const media = mediaRef.current
    const mov = movRef.current
    const ln1 = ln1Ref.current
    const ln2 = ln2Ref.current
    const reveal = revealRef.current
    const hint = hintRef.current
    if (!bg || !media || !mov || !ln1 || !ln2 || !reveal || !hint) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    function frame() {
      const vh = window.innerHeight
      const vw = window.innerWidth
      const total = sx!.offsetHeight - vh
      // Progression basée sur le scroll absolu depuis le haut de page :
      // l'agrandissement démarre dès le 1er pixel scrollé, sans zone morte
      // (le hero est en tête de page, juste sous la nav sticky).
      let p = clamp(window.scrollY / total, 0, 1)
      if (reduce) p = 1

      // Le média grandit jusqu'à occuper TOUT l'écran (largeur + hauteur).
      const startW = Math.min(vw * 0.84, 400)
      const startH = Math.min(vh * 0.6, 470)
      media!.style.width = lerp(startW, vw, p) + 'px'
      media!.style.height = lerp(startH, vh, p) + 'px'
      media!.style.borderRadius = lerp(20, 0, clamp(p * 1.1, 0, 1)) + 'px'
      media!.style.boxShadow = p > 0.98 ? 'none' : '0 40px 90px -30px rgba(0,0,0,.6)'

      bg!.style.opacity = (1 - p * 0.85).toFixed(3)
      mov!.style.background = 'rgba(15,39,71,' + (0.5 - p * 0.34).toFixed(3) + ')'

      const tx = p * 27
      ln1!.style.transform = 'translateX(' + -tx + 'vw)'
      ln2!.style.transform = 'translateX(' + tx + 'vw)'
      const tOp = clamp(1 - p * 1.7, 0, 1)
      ln1!.style.opacity = String(tOp)
      ln2!.style.opacity = String(tOp)

      hint!.style.opacity = String(clamp(1 - p * 3, 0, 1))

      const r = clamp((p - 0.72) / 0.24, 0, 1)
      reveal!.style.opacity = String(r)
      reveal!.style.transform = 'translateY(' + lerp(20, 0, r) + 'px)'
    }

    let scheduled = false
    function onScroll() {
      if (!scheduled) {
        scheduled = true
        requestAnimationFrame(() => {
          frame()
          scheduled = false
        })
        frame()
      }
    }

    // Boucle rAF de secours (certains contextes ne déclenchent pas `scroll`)
    let rafId = 0
    function loop() {
      const rect = sx!.getBoundingClientRect()
      if (rect.bottom > -40 && rect.top < window.innerHeight + 40) frame()
      rafId = requestAnimationFrame(loop)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', frame)
    frame()
    rafId = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', frame)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section className="sx" id="sxhero" ref={sectionRef}>
      <div className="sx-stage">
        <div className="sx-bg" ref={bgRef}>
          <img src={bgSrc} alt="" />
        </div>
        <div className="sx-title" aria-hidden="true">
          <div className="ln" ref={ln1Ref}>
            {line1}
          </div>
          <div className="ln" ref={ln2Ref}>
            {line2}
          </div>
        </div>
        <div className="sx-media" ref={mediaRef}>
          <img src={mediaSrc} alt="Séance Sport Santé Prévention" />
          <div className="mov" ref={movRef}></div>
        </div>
        {/* h1 réel masqué — accroche claire pour le SEO */}
        <h1 className="sx-sronly">{seoTitle}</h1>
        <div className="sx-reveal" ref={revealRef} style={{ opacity: 0 }}>
          <p>{revealText}</p>
          <div className="row">
            <a className="btn btn-primary" href="#split2">
              Entreprises →
            </a>
            <a className="btn btn-light" href="#split2">
              Particuliers →
            </a>
          </div>
        </div>
        <div className="sx-hint" ref={hintRef}>
          <span className="mouse"></span>Faites défiler
        </div>
      </div>
    </section>
  )
}
