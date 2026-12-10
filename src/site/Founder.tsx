import { Link } from 'react-router'
import { useLang } from '../lib/i18n'
import { Bands, ChapterHead, Contact, Pic } from './parts'
import { i, useTitle } from './util'

const SHOTS = [
  { src: '/media/jonas-certificate.jpg', width: 768, height: 1024 },
  { src: '/media/jonas-teaching.jpg', width: 731, height: 653 },
  { src: '/media/jonas-zenways.jpg', width: 1200, height: 1600 },
]

export default function Founder() {
  const { t } = useLang()
  useTitle(t.meta.founder, t.founder.lead)
  const alts = [t.pics.certificate, t.pics.teaching, t.pics.deck]

  return (
    <>
      <ChapterHead tone="tile" title={t.founder.title} lead={t.founder.lead}>
        <Pic
          className="chapter-pic"
          src="/media/jonas-writing.jpg"
          alt={t.pics.writing}
          width={1400}
          height={1867}
          eager
          style={{ ['--pos' as string]: '50% 22%' }}
        />
      </ChapterHead>

      <section className="wrap sec grid" aria-labelledby="story-h">
        <div className="side">
          <h2 id="story-h" className="head rv">
            {t.founder.story.heading}
          </h2>
          <Pic src="/media/beach-close.jpg" alt={t.pics.beachClose} width={1600} height={900} />
        </div>
        <div className="tile cols-8 stack-l">
          {t.founder.story.paragraphs.map((p, n) => (
            <p key={n} className={`${n === 0 ? 'lead' : ''} measure rv`} style={i(n)}>
              {p}
            </p>
          ))}
          <p className="rv" style={i(3)}>
            <Link className="link" to="/mind#kurs">
              {t.home.courseLink}
            </Link>
          </p>
        </div>
      </section>

      <section className="wrap sec grid" aria-labelledby="roots-h">
        <div className="side">
          <h2 id="roots-h" className="head rv">
            {t.founder.roots.heading}
          </h2>
        </div>
        <div className="cols-8">
          <Bands items={t.founder.roots.items} />
        </div>
      </section>

      <section className="wrap sec grid" aria-labelledby="photos-h">
        <h2 id="photos-h" className="head sec-head rv">
          {t.founder.photos.heading}
        </h2>
        {SHOTS.map((s, n) => (
          <figure key={s.src} className="cols-4">
            <Pic className="shot" src={s.src} alt={alts[n]} width={s.width} height={s.height} style={i(n)} />
            <figcaption className="cap rv" style={i(n)}>
              {t.founder.photos.captions[n]}
            </figcaption>
          </figure>
        ))}
      </section>

      <Contact />
    </>
  )
}
