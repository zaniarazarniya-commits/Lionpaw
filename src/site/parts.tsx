import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useLang } from '../lib/i18n'
import { INSTAGRAM_URL, PHONE_DISPLAY, PHONE_DISPLAY_INTL, PHONE_TEL, type Item } from '../lib/content'

interface PicProps {
  src: string
  alt: string
  className?: string
  width: number
  height: number
  eager?: boolean
  /** Which part of the picture to keep in view when the frame crops it, as in object-position. */
  pos?: string
}

/** A photograph that fills its frame. */
export function Pic({ src, alt, className = '', width, height, eager, pos }: PicProps) {
  return (
    <div className={`pic ${className}`} style={pos ? ({ '--pos': pos } as CSSProperties) : undefined}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </div>
  )
}

interface FilmProps {
  src: string
  poster: string
  label: string
  className?: string
  /** An upright cut of the same film, for a phone or tablet held upright. */
  tall?: { src: string; poster: string }
  /** Which part of the film to keep in view when the frame crops it, as in object-position. */
  pos?: string
}

const UPRIGHT = '(max-width: 1024px) and (orientation: portrait)'

/** True when the visitor has asked for less motion or to save data: films then wait for a press. */
function holdsStill() {
  const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
  return Boolean(saving) || window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * A silent loop of Lion Paw's own footage. It is fetched and played only while it is
 * on screen, the button in its corner pauses it, and it waits for a press when the
 * visitor has asked for less motion or to save data.
 */
export function Film({ src, poster, label, className = '', tall, pos }: FilmProps) {
  const { t } = useLang()
  const box = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  // Chosen once, when the page opens: turning the phone must not start the film over.
  const [cut] = useState(() => (tall && window.matchMedia(UPRIGHT).matches ? tall : { src, poster }))
  const [wanted, setWanted] = useState(() => !holdsStill())
  const [seen, setSeen] = useState(() => !('IntersectionObserver' in window))

  useEffect(() => {
    const el = box.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.1 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => {
      if (still.matches) setWanted(false)
    }
    still.addEventListener('change', onChange)
    return () => still.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const el = video.current
    if (!el) return
    if (wanted && seen) el.play().catch(() => {})
    else el.pause()
  }, [wanted, seen])

  return (
    <div
      ref={box}
      className={`pic film ${className}`}
      style={pos ? ({ '--pos': pos } as CSSProperties) : undefined}
    >
      <div className="film-frame" role="img" aria-label={label}>
        <video ref={video} poster={cut.poster} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1}>
          <source src={cut.src} type="video/mp4" />
        </video>
      </div>
      <button
        type="button"
        className="film-btn"
        aria-label={wanted ? t.film.pause : t.film.play}
        onClick={() => setWanted((w) => !w)}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
          {wanted ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4l13 8-13 8z" />}
        </svg>
      </button>
    </div>
  )
}

/** A list where every entry is a name on the left and one sentence on the right. */
export function Rows({ items }: { items: Item[] }) {
  return (
    <ul className="rows">
      {items.map((item) => (
        <li key={item.name}>
          <h3 className="name">{item.name}</h3>
          <p>{item.text}</p>
        </li>
      ))}
    </ul>
  )
}

/**
 * A button that calls Jonas. On a computer, where such a button often does nothing,
 * the number stands beside it.
 */
export function CallButton({ children }: { children: ReactNode }) {
  const { lang } = useLang()
  return (
    <div className="actions call">
      <a className="btn" href={`tel:${PHONE_TEL}`}>
        {children}
      </a>
      <span className="call-number">{lang === 'en' ? PHONE_DISPLAY_INTL : PHONE_DISPLAY}</span>
    </div>
  )
}

/** The eight-week course, beside a photograph of a class. */
export function Course({ tone = 'gold' }: { tone?: 'gold' | '' }) {
  const { t } = useLang()
  return (
    <section className="split" id="kurs" aria-labelledby="course-h">
      <Pic src="/media/jonas-teaching.jpg" alt={t.pics.teaching} width={731} height={653} pos="52% 50%" />
      <div className={`split-text ${tone}`}>
        <div className="stack-l">
          <h2 id="course-h" className="head">
            {t.course.heading}
          </h2>
          <p className="lead">{t.course.text}</p>
        </div>
        <CallButton>{t.course.action}</CallButton>
      </div>
    </section>
  )
}

/** The close of every page: the number in large type, beside the painted logo. The massage page asks for a booking. */
export function Contact({ booking = false }: { booking?: boolean }) {
  const { t, lang } = useLang()
  const abroad = lang === 'en'
  return (
    <section className="contact red on-dark" aria-labelledby="contact-h">
      <div className="contact-text">
        <h2 id="contact-h" className="head">
          {t.contact.heading}
        </h2>
        {!booking && <p className="lead">{t.contact.text}</p>}
        <a className={`contact-number ${abroad ? 'contact-number--long' : ''}`} href={`tel:${PHONE_TEL}`}>
          {abroad ? PHONE_DISPLAY_INTL : PHONE_DISPLAY}
        </a>
        <div className="actions">
          <a className="btn btn--paper" href={`tel:${PHONE_TEL}`}>
            {booking ? t.massage.book : t.contact.call}
          </a>
          <a className="link" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            {t.contact.instagram}
          </a>
        </div>
      </div>
      <Pic className="contact-logo" src="/media/logo-painted.jpg" alt={t.contact.logoAlt} width={1000} height={1094} />
    </section>
  )
}

interface ChapterHeadProps {
  tone: 'gold' | 'red on-dark' | ''
  title: string
  lead: string
  children: ReactNode
}

/** The first screen of a chapter page: its colour, its name, one sentence and its picture. */
export function ChapterHead({ tone, title, lead, children }: ChapterHeadProps) {
  return (
    <section className="split">
      <div className={`split-text chapter-title ${tone}`}>
        <h1 className="display">{title}</h1>
        <p className="lead">{lead}</p>
      </div>
      {children}
    </section>
  )
}

const MINUTE = 60
const BREATH = 5
const RING = 2 * Math.PI * 90

/** One minute of sitting still: a ring that fills, and the breath counted in and out. */
export function MinuteSit() {
  const { t } = useLang()
  const [started, setStarted] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const done = elapsed >= MINUTE
  const running = started && !done
  const state = running ? 'running' : done ? 'done' : 'idle'

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setElapsed((s) => Math.min(s + 1, MINUTE)), 1000)
    return () => window.clearInterval(id)
  }, [running])

  const start = () => {
    setElapsed(0)
    setStarted(true)
  }
  const stop = () => {
    setElapsed(0)
    setStarted(false)
  }

  const breathingIn = Math.floor(elapsed / BREATH) % 2 === 0
  const left = MINUTE - elapsed
  const offset = RING * (1 - elapsed / MINUTE)

  return (
    <section className="sec sit inkfield on-dark" aria-labelledby="sit-h">
      <div className="stack-l">
        <h2 id="sit-h" className="head">
          {t.mind.sit.heading}
        </h2>
        <p className="lead">{t.mind.sit.text}</p>
        <p>
          {state === 'running' ? (
            <button type="button" className="btn btn--paper" onClick={stop}>
              {t.mind.sit.stop}
            </button>
          ) : (
            <button type="button" className="btn btn--gold" onClick={start}>
              {state === 'done' ? t.mind.sit.again : t.mind.sit.start}
            </button>
          )}
        </p>
      </div>
      <div className="sit-ring">
        <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">
          <circle className="track" cx="100" cy="100" r="90" />
          <circle className="run" cx="100" cy="100" r="90" strokeDasharray={RING} strokeDashoffset={offset} />
        </svg>
        <div className="sit-now">
          {state === 'idle' && <p className="name">1:00</p>}
          {state === 'running' && (
            <>
              <p className={`name sit-breath ${breathingIn ? '' : 'out'}`} aria-live="polite">
                {breathingIn ? t.mind.sit.breatheIn : t.mind.sit.breatheOut}
              </p>
              <p className="small" role="timer">
                {t.mind.sit.left(left)}
              </p>
            </>
          )}
          {state === 'done' && (
            <p className="name" aria-live="polite">
              {t.mind.sit.done}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
