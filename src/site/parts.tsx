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
}

/** A silent loop of Lion Paw's own footage. Stands still for visitors who ask for less motion. */
export function Film({ src, poster, label, className = '', cover }: FilmProps) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => {
      if (still.matches) video.pause()
      else video.play().catch(() => {})
    }
    apply()
    still.addEventListener('change', apply)
    return () => still.removeEventListener('change', apply)
  }, [])

  return (
    <div className={`pic ${className}`} style={cover ? ({ '--cover': cover } as CSSProperties) : undefined}>
      <video ref={ref} poster={poster} muted loop playsInline preload="metadata" aria-label={label}>
        <source src={src} type="video/mp4" />
      </video>
    </div>
  )
}

/** A list where every entry is a band: the name on the left, one sentence on the right. */
export function Bands({ items }: { items: Item[] }) {
  return (
    <ul className="bands">
      {items.map((item, n) => (
        <li key={item.name} className="rv" style={i(n % 4)}>
          <h3 className="name">{item.name}</h3>
          <p className="band-text">{item.text}</p>
        </li>
      ))}
    </ul>
  )
}

/** The eight-week course, on a gold field with one photograph cut across three tiles. */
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
              {t.course.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <a className="btn" href={`tel:${PHONE_TEL}`}>
              {t.course.action}
            </a>
          </div>
        </div>
        <div
          className="slices"
          role="img"
          aria-label={t.course.alt}
          style={{ '--img': 'url(/media/beach-wide.jpg)' } as CSSProperties}
        >
          <div className="slice pic" style={{ ...i(0), '--cover': 'var(--gold)' } as CSSProperties} />
          <div className="slice pic" style={{ ...i(1), '--cover': 'var(--gold)' } as CSSProperties} />
          <div className="slice pic" style={{ ...i(2), '--cover': 'var(--gold)' } as CSSProperties} />
        </div>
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
  const [state, setState] = useState<'idle' | 'running' | 'done'>('idle')
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    if (state !== 'running') return
    const id = window.setInterval(() => {
      setElapsed((s) => {
        if (s + 1 >= MINUTE) {
          window.clearInterval(id)
          setState('done')
          return MINUTE
        }
        return s + 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [state])

  const start = () => {
    setElapsed(0)
    setState('running')
  }
  const stop = () => {
    setElapsed(0)
    setState('idle')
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
