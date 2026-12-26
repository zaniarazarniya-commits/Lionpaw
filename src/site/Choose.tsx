import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react'
import { useNavigate } from 'react-router'
import '@fontsource/playfair-display/latin-400.css'
import '@fontsource/playfair-display/latin-400-italic.css'
import '@fontsource/playfair-display/latin-600.css'
import '@fontsource/playfair-display/latin-900.css'
import { useLang } from '../lib/i18n'
import { useTitle } from './util'

type Side = 'roots' | 'zen'

/** How far a side can open, in per cent of the screen on each side of the middle. */
const REACH = 18
/** Only a screen with a mouse and room for two halves side by side follows the pointer. */
const FOLLOWS = '(hover: hover) and (pointer: fine) and (min-width: 821px)'
const STILL = '(prefers-reduced-motion: reduce)'

/** Small pictures of what is inside each side, shown as the side opens. */
const ROOTS_PICS = ['/media/thumbs/roots-damiana.jpg', '/media/thumbs/roots-femina.jpg', '/media/thumbs/roots-seamoss.jpg']
const ZEN_PICS = ['/media/thumbs/mind.jpg', '/media/thumbs/massage.jpg', '/media/thumbs/spirit.jpg', '/media/thumbs/jonas.jpg']

function holdsStill() {
  const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
  return window.matchMedia(STILL).matches || saving === true
}

/**
 * The first page: two ways in, each in its own look. Roots & Herbs is the earlier
 * site, Zen & Mindfulness the new one. The seam between them follows the mouse, so
 * the side the visitor leans towards opens more and more, and a click goes in.
 */
export default function Choose() {
  const { t, lang, setLang } = useLang()
  const navigate = useNavigate()
  useTitle(t.choose.title, t.choose.description)

  const root = useRef<HTMLElement>(null)
  const films = useRef<(HTMLVideoElement | null)[]>([])
  const split = useRef(50)
  const target = useRef(50)
  const frame = useRef(0)
  const focused = useRef<Side | null>(null)
  const entering = useRef(false)
  const [playing, setPlaying] = useState(() => !holdsStill())

  // Writes the seam's place to the page. Each side also gets how open it is (-1 to 1)
  // and how much of its extra content shows (0 to 1).
  const paint = useCallback(() => {
    const el = root.current
    if (!el) return
    const s = split.current
    const open = (s - 50) / REACH
    el.style.setProperty('--split', s.toFixed(3))
    el.style.setProperty('--roots-open', open.toFixed(3))
    el.style.setProperty('--zen-open', (-open).toFixed(3))
    el.style.setProperty('--roots-more', Math.min(1, Math.max(0, open * 1.6 - 0.2)).toFixed(3))
    el.style.setProperty('--zen-more', Math.min(1, Math.max(0, -open * 1.6 - 0.2)).toFixed(3))
  }, [])

  const moveTo = useCallback(
    (to: number, pace = 0.12) => {
      target.current = to
      cancelAnimationFrame(frame.current)
      if (window.matchMedia(STILL).matches) {
        split.current = to
        paint()
        return
      }
      const step = () => {
        const gap = target.current - split.current
        if (Math.abs(gap) < 0.04) {
          split.current = target.current
          paint()
          return
        }
        split.current += gap * pace
        paint()
        frame.current = requestAnimationFrame(step)
      }
      frame.current = requestAnimationFrame(step)
    },
    [paint],
  )

  useEffect(() => {
    const el = root.current
    if (!el) return
    const follows = window.matchMedia(FOLLOWS)

    const onMove = (e: PointerEvent) => {
      if (entering.current || e.pointerType !== 'mouse' || !follows.matches) return
      const at = e.clientX / window.innerWidth
      if (window.matchMedia(STILL).matches) {
        // Without motion the seam takes one step, to the side the mouse is on.
        moveTo(at < 0.5 ? 50 + REACH : 50 - REACH)
      } else {
        moveTo(50 + (0.5 - at) * 2 * REACH)
      }
    }
    const onLeave = () => {
      if (entering.current) return
      const side = focused.current
      moveTo(side === 'roots' ? 50 + REACH : side === 'zen' ? 50 - REACH : 50)
    }
    // Coming back with the browser's Back button can bring the page back as it was
    // left, with one side filling the screen. Start over from the middle.
    const onShow = (e: PageTransitionEvent) => {
      if (!e.persisted) return
      entering.current = false
      el.classList.remove('going')
      split.current = 50
      target.current = 50
      paint()
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    window.addEventListener('pageshow', onShow)
    paint()
    return () => {
      cancelAnimationFrame(frame.current)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('pageshow', onShow)
    }
  }, [moveTo, paint])

  // A film plays only while its side is on the screen. Side by side that is both;
  // on a phone, where the sides are stacked, a film below the screen is not fetched
  // until the visitor scrolls to it.
  const [inView, setInView] = useState<boolean[]>(() => {
    const all = !('IntersectionObserver' in window)
    return [all, all]
  })
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => {
        setInView((was) => {
          const now = [...was]
          for (const entry of entries) {
            const n = films.current.indexOf(entry.target as HTMLVideoElement)
            if (n >= 0) now[n] = entry.isIntersecting
          }
          return now
        })
      },
      { threshold: 0.25 },
    )
    films.current.forEach((film) => film && io.observe(film))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    films.current.forEach((film, n) => {
      if (!film) return
      if (playing && inView[n]) film.play().catch(() => {})
      else film.pause()
    })
  }, [playing, inView])

  useEffect(() => {
    const still = window.matchMedia(STILL)
    const onChange = () => {
      if (still.matches) setPlaying(false)
    }
    still.addEventListener('change', onChange)
    return () => still.removeEventListener('change', onChange)
  }, [])

  const onFocus = (side: Side) => () => {
    focused.current = side
    if (!entering.current && window.matchMedia('(min-width: 821px)').matches) {
      moveTo(side === 'roots' ? 50 + REACH : 50 - REACH)
    }
  }
  const onBlur = () => {
    focused.current = null
    if (!entering.current) moveTo(50)
  }

  // A plain click lets the chosen side fill the screen and then goes in. Opening in a
  // new tab, or a visitor who has asked for less motion, gets the ordinary link.
  const enter = (side: Side) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const go = () => {
      if (side === 'zen') navigate('/zen')
      else window.location.assign('/roots')
    }
    const wide = window.matchMedia('(min-width: 821px)').matches
    if (window.matchMedia(STILL).matches || !wide) {
      if (side === 'zen') {
        e.preventDefault()
        go()
      }
      return
    }
    e.preventDefault()
    if (entering.current) return
    entering.current = true
    root.current?.classList.add('going')
    moveTo(side === 'roots' ? 100 : 0, 0.2)
    window.setTimeout(go, 420)
  }

  return (
    <main className="ch" ref={root}>
      <header className="ch-top">
        <h1 className="ch-brand">
          <img src="/media/logo.webp" alt="" width={48} height={48} />
          <span>Lion Paw</span>
        </h1>
        <button
          type="button"
          className="ch-lang"
          lang={lang === 'en' ? 'sv' : 'en'}
          aria-label={t.nav.otherLabel}
          onClick={() => setLang(lang === 'en' ? 'sv' : 'en')}
        >
          {t.nav.other}
        </button>
      </header>

      <a
        className="ch-pane ch-roots"
        href="/roots"
        aria-labelledby="ch-roots-t"
        aria-describedby="ch-roots-d"
        onClick={enter('roots')}
        onFocus={onFocus('roots')}
        onBlur={onBlur}
      >
        <div className="ch-film" aria-hidden="true">
          <video
            ref={(el) => {
              films.current[0] = el
            }}
            poster="/media/jungle.jpg"
            muted
            loop
            playsInline
            preload="none"
            tabIndex={-1}
          >
            {/* A phone gets a smaller file of the same film. */}
            <source src="/media/jungle-small.mp4" type="video/mp4" media="(max-width: 820px)" />
            <source src="/videos/hero-drone.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="ch-shade" aria-hidden="true" />
        <div className="ch-body">
          <h2 className="ch-title" id="ch-roots-t">
            Roots &amp;{' '}
            <br />
            Herbs
          </h2>
          <p className="ch-lead" id="ch-roots-d">
            {t.choose.roots.lead}
          </p>
          <div className="ch-more">
            <div className="ch-pics">
              {ROOTS_PICS.map((src) => (
                <img key={src} src={src} alt="" width={132} height={132} />
              ))}
            </div>
            <p className="ch-list">{t.choose.roots.list.join(' · ')}</p>
          </div>
          <span className="ch-go">{t.choose.go}</span>
        </div>
      </a>

      <a
        className="ch-pane ch-zen"
        href="/zen"
        aria-labelledby="ch-zen-t"
        aria-describedby="ch-zen-d"
        onClick={enter('zen')}
        onFocus={onFocus('zen')}
        onBlur={onBlur}
      >
        <div className="ch-film" aria-hidden="true">
          <video
            ref={(el) => {
              films.current[1] = el
            }}
            poster="/media/beach.jpg"
            muted
            loop
            playsInline
            preload="none"
            tabIndex={-1}
          >
            <source src="/media/beach-small.mp4" type="video/mp4" media="(max-width: 820px)" />
            <source src="/media/beach.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="ch-shade" aria-hidden="true" />
        <div className="ch-body">
          <h2 className="ch-title" id="ch-zen-t">
            Zen &amp;{' '}
            <br />
            Mindfulness
          </h2>
          <p className="ch-lead" id="ch-zen-d">
            {t.choose.zen.lead}
          </p>
          <div className="ch-more">
            <ul className="ch-list">
              {t.choose.zen.list.map((item, n) => (
                <li key={item}>
                  <img src={ZEN_PICS[n]} alt="" width={44} height={44} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <span className="ch-go">{t.choose.go}</span>
        </div>
      </a>

      <button
        type="button"
        className="ch-pause"
        aria-label={playing ? t.choose.pause : t.choose.play}
        onClick={() => setPlaying((p) => !p)}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
          {playing ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4l13 8-13 8z" />}
        </svg>
      </button>
    </main>
  )
}
