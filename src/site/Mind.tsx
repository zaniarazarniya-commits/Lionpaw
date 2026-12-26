import { useLang } from '../lib/i18n'
import { PHONE_TEL } from '../lib/content'
import { ChapterHead, Contact, Course, Film, MinuteSit, Pic } from './parts'
import { useTitle } from './util'

export default function Mind() {
  const { t } = useLang()
  useTitle(t.meta.mind, t.mind.lead)

  return (
    <>
      <ChapterHead tone="gold" title="Mind" lead={t.mind.lead}>
        <Film src="/media/beach-close.mp4" poster="/media/beach-close.jpg" label={t.pics.beachClose} />
      </ChapterHead>

      <Course tone="" />

      <section className="split" aria-labelledby="offer-h">
        <div className="split-text">
          <h2 id="offer-h" className="head">
            {t.mind.offer.heading}
          </h2>
          <ul className="lines name">
            {t.mind.offer.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            <a className="link" href={`tel:${PHONE_TEL}`}>
              {t.mind.offer.note}
            </a>
          </p>
        </div>
        <Pic src="/media/jonas-certificate-2.jpg" alt={t.pics.certificate2} width={768} height={1024} />
      </section>

      <MinuteSit />

      <section className="split" aria-labelledby="training-h">
        <Pic src="/media/jonas-zenways.jpg" alt={t.pics.deck} width={1200} height={1600} />
        <div className="split-text">
          <div className="stack-l">
            <h2 id="training-h" className="head">
              {t.mind.training.heading}
            </h2>
            <p className="lead">{t.mind.training.text}</p>
          </div>
          <ul className="stack">
            {t.mind.training.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <Contact />
    </>
  )
}
