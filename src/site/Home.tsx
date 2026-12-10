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
          label={t.pics.beach}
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
          label={t.pics.stream}
        />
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
          {t.body.products.groups.map((g, k) => (
            <div className="group" key={k}>
              <h3 className="name group-title rv">{g.title}</h3>
              <ul className="bands">
                {g.items.map((item, n) => (
                  <li key={n} className="rv" style={i(n % 4)}>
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
          src="/media/jonas-writing.jpg"
          alt={t.pics.writing}
          width={1400}
          height={1867}
          style={{ ['--pos' as string]: '50% 30%' }}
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
              <li key={n} className="rv" style={i(n)}>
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
