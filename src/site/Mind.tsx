import { useLang } from '../lib/i18n'
import { Bands, ChapterHead, Contact, Course, Film, MinuteSit, Pic } from './parts'
import { i, useTitle } from './util'

export default function Mind() {
  const { t } = useLang()
  useTitle(t.meta.mind, t.mind.lead)

  return (
    <>
      <ChapterHead tone="gold" title="Mind" lead={t.mind.lead}>
        <Film className="chapter-pic" src="/media/beach.mp4" poster="/media/beach.jpg" label={t.mind.heroAlt} />
      </ChapterHead>

      <Course />

      <section className="wrap sec grid" aria-labelledby="offer-h">
        <h2 id="offer-h" className="head sec-head rv">
          {t.mind.offer.heading}
        </h2>
        <div className="cols-8">
          <Bands items={t.mind.offer.items} />
        </div>
        <Pic
          className="cols-4"
          src="/media/jonas-teaching.jpg"
          alt={t.home.parts.rows.mind.alt}
          width={731}
          height={653}
          style={{ minHeight: 280 }}
        />
      </section>

      <section className="wrap sec grid" aria-label={t.mind.sit.heading}>
        <MinuteSit />
      </section>

      <section className="wrap sec grid" aria-labelledby="training-h">
        <Pic
          className="cols-5 shot"
          src="/media/jonas-certificate.jpg"
          alt={t.mind.training.alt}
          width={768}
          height={1024}
        />
        <div className="tile cols-7 stack-l">
          <h2 id="training-h" className="head rv">
            {t.mind.training.heading}
          </h2>
          <p className="lead measure rv" style={i(1)}>
            {t.mind.training.text}
          </p>
          <ul className="stack">
            {t.mind.training.items.map((item, n) => (
              <li key={item} className="rv" style={i(n % 4)}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Contact />
    </>
  )
}
