import { Link } from 'react-router'
import { useLang } from '../lib/i18n'
import { ChapterHead, Contact, Pic, Rows } from './parts'
import { useTitle } from './util'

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
      <ChapterHead tone="" title={t.founder.title} lead={t.founder.lead}>
        <Pic src="/media/jonas-writing.jpg" alt={t.pics.writing} width={1400} height={1867} eager pos="50% 22%" />
      </ChapterHead>

      <section className="sec two" aria-labelledby="story-h">
        <div className="two-side">
          <h2 id="story-h" className="head">
            {t.founder.story.heading}
          </h2>
          <Pic src="/media/beach-close.jpg" alt={t.pics.beachClose} width={1600} height={900} />
        </div>
        <div className="stack-l">
          {t.founder.story.paragraphs.map((p) => (
            <p key={p} className="lead measure">
              {p}
            </p>
          ))}
          <p>
            <Link className="link" to="/mind#kurs">
              {t.home.courseLink}
            </Link>
          </p>
        </div>
      </section>

      <section className="sec two gold" aria-labelledby="roots-h">
        <h2 id="roots-h" className="head">
          {t.founder.roots.heading}
        </h2>
        <Rows items={t.founder.roots.items} />
      </section>

      <section className="sec" aria-labelledby="photos-h">
        <h2 id="photos-h" className="head">
          {t.founder.photos.heading}
        </h2>
        <div className="shots">
          {SHOTS.map((s, n) => (
            <figure key={s.src}>
              <Pic src={s.src} alt={alts[n]} width={s.width} height={s.height} />
              <figcaption>{t.founder.photos.captions[n]}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Contact />
    </>
  )
}
