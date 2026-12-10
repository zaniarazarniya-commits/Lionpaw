import { Link } from 'react-router'
import { useLang } from '../lib/i18n'
import type { Chapter } from '../lib/content'
import { Contact, Course, Film, Pic } from './parts'
import { i, useTitle } from './util'
import { useOrder } from './order'

const CHAPTERS: { id: Chapter; name: string; tone: 'gold' | 'green' | 'red' }[] = [
  { id: 'mind', name: 'Mind', tone: 'gold' },
  { id: 'body', name: 'Body', tone: 'green' },
  { id: 'spirit', name: 'Spirit', tone: 'red' },
]

const ROW_PICS: Record<Chapter, { src: string; width: number; height: number; contain?: boolean; pos?: string }> = {
  mind: { src: '/media/jonas-teaching.jpg', width: 731, height: 653, pos: '56% 50%' },
  body: { src: '/media/label-damiana.webp', width: 474, height: 760, contain: true },
  spirit: { src: '/media/jonas-writing.jpg', width: 1400, height: 1867, pos: '50% 40%' },
}

export default function Home() {
  const { t } = useLang()
  const order = useOrder()
  useTitle(t.meta.home, t.meta.description)

  return (
    <>
      <section className="wrap grid hero">
        <div className="tile hero-title">
          <h1 className="display rv">Mind. Body. Spirit.</h1>
        </div>
        <Film
          className="hero-film"
          src="/media/beach.mp4"
          poster="/media/beach.jpg"
          label={t.mind.heroAlt}
        />
        <div className="tile hero-side">
          <p className="lead rv" style={i(1)}>
            {t.home.lead}
          </p>
          <div className="actions rv" style={i(2)}>
            <button type="button" className="btn" onClick={order.open}>
              {t.order.heading}
            </button>
            <Link className="link" to="/mind#kurs">
              {t.home.courseLink}
            </Link>
          </div>
        </div>
        {CHAPTERS.map((c, n) => (
          <Link
            key={c.id}
            to={`/${c.id}`}
            className={`chap ${c.tone} ${c.tone === 'gold' ? '' : 'on-dark'} rv`}
            style={i(2 + n)}
          >
            <span className="chap-top">
              <span className="head">{c.name}</span>
              <span className="chap-arrow" aria-hidden="true">
                →
              </span>
            </span>
            <span>{t.home.tiles[c.id]}</span>
          </Link>
        ))}
      </section>

      <section className="wrap sec grid" aria-labelledby="intro-h">
        <div className="tile intro-text">
          <h2 id="intro-h" className="head rv">
            {t.home.intro.heading}
          </h2>
          <div className="stack-l measure">
            <p className="lead rv" style={i(1)}>
              {t.home.intro.statement}
            </p>
            <p className="rv" style={i(2)}>
              {t.home.intro.text}
            </p>
          </div>
        </div>
        <Film
          className="intro-film"
          src="/media/stream.mp4"
          poster="/media/stream.jpg"
          label={t.home.intro.filmAlt}
        />
      </section>

      <section className="wrap sec" aria-labelledby="parts-h">
        <div className="grid">
          <h2 id="parts-h" className="head sec-head rv">
            {t.home.parts.heading}
          </h2>
        </div>
        {CHAPTERS.map((c) => {
          const row = t.home.parts.rows[c.id]
          const pic = ROW_PICS[c.id]
          return (
            <article key={c.id} className="grid row">
              <Link to={`/${c.id}`} className={`row-pic matte ${c.tone}`} tabIndex={-1} aria-hidden="true">
                <Pic
                  className={`drift ${pic.contain ? 'label-pic' : ''}`}
                  src={pic.src}
                  alt=""
                  width={pic.width}
                  height={pic.height}
                  cover={`var(--${c.tone})`}
                  style={pic.contain ? { aspectRatio: 'auto' } : undefined}
                />
              </Link>
              <div className="tile row-main">
                <h3 className="head rv">{c.name}</h3>
                <p className="lead measure rv" style={i(1)}>
                  {row.text}
                </p>
              </div>
              <div className="tile row-side">
                <ul className="name rv" style={i(1)}>
                  {row.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <Link className="link rv" style={i(2)} to={`/${c.id}`}>
                  {row.link}
                </Link>
              </div>
            </article>
          )
        })}
      </section>

      <Course />

      <section className="wrap sec grid" aria-labelledby="range-h">
        <div className="range-side">
          <h2 id="range-h" className="head rv">
            {t.home.range.heading}
          </h2>
          <p className="measure rv" style={i(1)}>
            {t.home.range.text}
          </p>
          <p className="rv" style={i(2)}>
            <Link className="link" to="/body">
              {t.home.range.link}
            </Link>
          </p>
          <Pic
            className="label-pic fill"
            src="/media/label-femina.jpg"
            alt={t.body.labels.alts[1]}
            width={980}
            height={1398}
          />
        </div>
        <div className="range-list">
          {t.body.products.groups.map((g) => (
            <div className="group" key={g.title}>
              <h3 className="name group-title rv">{g.title}</h3>
              <ul className="bands">
                {g.items.map((item, n) => (
                  <li key={item.name} className="rv" style={i(n % 4)}>
                    <p className="name">{item.name}</p>
                    <p className="band-text">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap sec grid" aria-labelledby="founder-h">
        <Pic
          className="founder-pic"
          src="/media/jonas-zenways.jpg"
          alt={t.home.founder.alt}
          width={1200}
          height={1600}
        />
        <div className="tile founder-text">
          <div className="stack-l">
            <h2 id="founder-h" className="head rv">
              {t.home.founder.heading}
            </h2>
            <p className="lead measure rv" style={i(1)}>
              {t.home.founder.text}
            </p>
            <p className="rv" style={i(2)}>
              <Link className="link" to="/jonas">
                {t.home.founder.link}
              </Link>
            </p>
          </div>
          <ul className="facts">
            {t.founder.roots.items.map((item, n) => (
              <li key={item.name} className="rv" style={i(n)}>
                <p className="name">{item.name}</p>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Contact />
    </>
  )
}
