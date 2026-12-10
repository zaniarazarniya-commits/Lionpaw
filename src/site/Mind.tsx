import { useLang } from '../lib/i18n'
import { PHONE_TEL } from '../lib/content'
import { ChapterHead, Contact, Course, Film, MinuteSit, Pic } from './parts'
import { i, useTitle } from './util'

export default function Mind() {
  const { t } = useLang()
  useTitle(t.meta.mind, t.mind.lead)

  return (
    <>
      <ChapterHead tone="gold" title="Mind" lead={t.mind.lead}>
        <Film
          className="chapter-pic"
          src="/media/beach-close.mp4"
          poster="/media/beach-close.jpg"
          label={t.pics.beachClose}
        />
      </ChapterHead>

      <Course />

      <section className="wrap sec grid" aria-labelledby="offer-h">
        <div className="cols-8 offer">
          <h2 id="offer-h" className="head rv">
            {t.mind.offer.heading}
          </h2>
          <ul className="bands plain">
            {t.mind.offer.items.map((item, n) => (
              <li key={n} className="name rv" style={i(n % 4)}>
                {item}
              </li>
            ))}
          </ul>
          <p className="rv">
            <a className="link" href={`tel:${PHONE_TEL}`}>
              {t.mind.offer.note}
            </a>
          </p>
        </div>
        <Pic
          className="cols-4 offer-pic"
          src="/media/jonas-certificate-2.jpg"
          alt={t.pics.certificate2}
          width={768}
          height={1024}
        />
      </section>

      <section className="wrap sec grid" aria-label={t.mind.sit.heading}>
        <MinuteSit />
      </section>

      <section className="wrap sec grid" aria-labelledby="training-h">
        <Pic
          className="cols-5 shot"
          src="/media/jonas-zenways.jpg"
          alt={t.pics.deck}
          width={1200}
          height={1600}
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
              <li key={n} className="rv" style={i(n % 4)}>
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
