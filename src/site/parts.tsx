import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { i } from './util'
import { useLang } from '../lib/i18n'
import { INSTAGRAM_URL, PHONE_TEL, type Item } from '../lib/content'

interface PicProps {
  src: string
  alt: string
  className?: string
  cover?: string
  width: number
  height: number
  eager?: boolean
  style?: CSSProperties
}

/** A photograph in a frame that opens like a shutter the first time it is seen. */
export function Pic({ src, alt, className = '', cover, width, height, eager, style }: PicProps) {
  return (
    <div className={`pic ${className}`} style={{ ...(cover ? ({ '--cover': cover } as CSSProperties) : {}), ...style }}>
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
  cover?: string
  /** Which part of the film to keep in view when the frame crops it, as in object-position. */
  pos?: string
}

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
export function Film({ src, poster, label, className = '', cover, pos }: FilmProps) {
  const { t } = useLang()
  const box = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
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
      style={{ ...(cover ? { '--cover': cover } : {}), ...(pos ? { '--pos': pos } : {}) } as CSSProperties}
    >
      <div className="film-frame" role="img" aria-label={label}>
        <video ref={video} poster={poster} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1}>
          <source src={src} type="video/mp4" />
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

/** A list where every entry is a band: the name on the left, one sentence on the right. */
export function Bands({ items, level = 3 }: { items: Item[]; level?: 3 | 4 }) {
  const Name = level === 4 ? 'h4' : 'h3'
  return (
    <ul className="bands">
      {items.map((item, n) => (
        <li key={n} className="rv" style={i(n % 4)}>
          <Name className="name">{item.name}</Name>
          <p className="band-text">{item.text}</p>
        </li>
      ))}
    </ul>
  )
}

/** The eight-week course, on a gold field beside a photograph of a class. */
export function Course() {
  const { t } = useLang()
  return (
    <section className="wrap sec" id="kurs" aria-labelledby="course-h">
      <div className="grid gold course">
        <div className="course-text">
          <div className="stack-l">
            <h2 id="course-h" className="head rv">
              {t.course.heading}
            </h2>
            <p className="measure rv" style={i(1)}>
              {t.course.text}
            </p>
          </div>
          <div className="stack-l rv" style={i(2)}>
            <ul className="course-facts name">
              {t.course.facts.map((f, n) => (
                <li key={n}>{f}</li>
              ))}
            </ul>
            <a className="btn" href={`tel:${PHONE_TEL}`}>
              {t.course.action}
            </a>
          </div>
        </div>
        <Pic
          className="course-pic"
          src="/media/jonas-teaching.jpg"
          alt={t.pics.teaching}
          width={731}
          height={653}
          cover="var(--gold)"
          style={{ ['--pos' as string]: '56% 50%' }}
        />
      </div>
    </section>
  )
}

/** The close of every page: call or write, beside the painted logo. */
export function Contact() {
  const { t } = useLang()
  return (
    <section className="wrap sec grid" aria-labelledby="contact-h">
      <div className="tile red on-dark contact-text">
        <div className="stack-l">
          <h2 id="contact-h" className="head rv">
            {t.contact.heading}
          </h2>
          <p className="lead measure rv" style={i(1)}>
            {t.contact.text}
          </p>
        </div>
        <div className="actions rv" style={i(2)}>
          <a className="btn btn--paper" href={`tel:${PHONE_TEL}`}>
            {t.contact.call}
          </a>
          <a className="link" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            {t.contact.instagram}
          </a>
        </div>
      </div>
      <Pic
        className="contact-logo"
        src="/media/logo-painted.jpg"
        alt={t.contact.logoAlt}
        width={1000}
        height={1094}
      />
    </section>
  )
}

interface ChapterHeadProps {
  tone: 'gold' | 'green' | 'red' | 'tile'
  title: string
  lead: string
  children: ReactNode
}

/** The first screen of a chapter page: its colour, its name, one sentence and its picture. */
export function ChapterHead({ tone, title, lead, children }: ChapterHeadProps) {
  const dark = tone === 'green' || tone === 'red'
  return (
    <section className="wrap grid chapter">
      <div className={`tile ${tone === 'tile' ? '' : tone} ${dark ? 'on-dark' : ''} chapter-title`}>
        <h1 className="display rv">{title}</h1>
        <p className="lead measure rv" style={i(1)}>
          {lead}
        </p>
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
    <div className="tile inkfield on-dark sit">
      <div className="sit-text stack-l">
        <h2 className="head rv">{t.mind.sit.heading}</h2>
        <p className="measure rv" style={i(1)}>
          {t.mind.sit.text}
        </p>
        <p className="rv" style={i(2)}>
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
    </div>
  )
}
