import { Link } from 'react-router'
import { useLang } from '../lib/i18n'
import type { Chapter } from '../lib/content'
import { Contact, Course, Film, Pic } from './parts'
import { useTitle } from './util'

/** The three parts, in the colours of the roots flag. */
const CHAPTERS: { id: Chapter; to: string; name: string; tone: string; src: string; pos: string }[] = [
  { id: 'mind', to: '/mind', name: 'Mind', tone: 'gold', src: '/media/jonas-teaching.jpg', pos: '50% 34%' },
  { id: 'body', to: '/massage', name: 'Body', tone: 'green on-dark', src: '/media/sand/tass-liten.webp', pos: '50% 50%' },
  { id: 'spirit', to: '/spirit', name: 'Spirit', tone: 'red on-dark', src: '/media/beach-moon.jpg', pos: '50% 66%' },
]

export default function Home() {
  const { t } = useLang()
  useTitle(t.meta.home, t.meta.description)

  return (
    <>
      <section className="hero">
        <Film
          className="hero-film"
          src="/media/zen.mp4"
          poster="/media/zen.webp"
          tall={{ src: '/media/zen-hog.mp4', poster: '/media/zen-hog.webp' }}
          label={t.pics.beach}
        />
        <h1 className="hero-title">Mind. Body. Spirit.</h1>
        <div className="hero-foot on-dark">
          <p className="lead">{t.home.lead}</p>
          <div className="actions">
            <Link className="btn btn--gold" to="/massage">
              {t.home.seeMassage}
            </Link>
            <Link className="btn btn--paper" to="/mind#kurs">
              {t.home.seeCourse}
            </Link>
          </div>
        </div>
      </section>

      <ul>
        {CHAPTERS.map((c) => (
          <li key={c.id}>
            <Link to={c.to} className={`stripe ${c.tone}`}>
              <span className="stripe-name">{c.name}</span>
              <span className="lead">{t.home.chapters[c.id]}</span>
              <span className="pic">
                <img src={c.src} alt="" loading="lazy" decoding="async" style={{ objectPosition: c.pos }} />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <section className="sec teaser" aria-labelledby="teaser-h">
        <div className="top-row">
          <h2 id="teaser-h" className="head">
            {t.massage.tagline}
          </h2>
          <div>
            <p className="lead">{t.home.massage}</p>
            <p>
              <Link className="btn" to="/massage">
                {t.home.seeMassage}
              </Link>
            </p>
          </div>
        </div>
        <div className="pic depth">
          <picture>
            <source srcSet="/media/sand/djup-telefon.webp" media="(max-width: 719px)" />
            <img src="/media/sand/djup.webp" alt={t.pics.depth} width={1920} height={440} loading="lazy" decoding="async" />
          </picture>
        </div>
        <ul className="kinds">
          {t.massage.kinds.items.map((kind) => (
            <li key={kind.name} className="name">
              {kind.name}
            </li>
          ))}
        </ul>
      </section>

      <Course />

      <section className="split" aria-labelledby="founder-h">
        <div className="split-text">
          <div className="stack-l">
            <h2 id="founder-h" className="head">
              {t.home.founder.heading}
            </h2>
            <p className="lead">{t.home.founder.text}</p>
          </div>
          <p>
            <Link className="link" to="/jonas">
              {t.home.founder.link}
            </Link>
          </p>
        </div>
        <Pic src="/media/jonas-writing.jpg" alt={t.pics.writing} width={1400} height={1867} pos="50% 24%" />
      </section>

      <Contact />
    </>
  )
}
