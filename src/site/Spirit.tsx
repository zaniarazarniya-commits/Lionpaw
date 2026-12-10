import { useLang } from '../lib/i18n'
import { INSTAGRAM_URL } from '../lib/content'
import { Bands, ChapterHead, Contact, Film, Pic } from './parts'
import { i, useTitle } from './util'

export default function Spirit() {
  const { t } = useLang()
  useTitle(t.meta.spirit, t.spirit.lead)

  return (
    <>
      <ChapterHead tone="red" title="Spirit" lead={t.spirit.lead}>
        <Pic
          className="chapter-pic"
          src="/media/jonas-writing.jpg"
          alt={t.spirit.heroAlt}
          width={1400}
          height={1867}
          eager
          style={{ ['--pos' as string]: '50% 22%' }}
        />
      </ChapterHead>

      <section className="wrap sec grid" aria-labelledby="themes-h">
        <div className="side">
          <h2 id="themes-h" className="head rv">
            {t.spirit.themes.heading}
          </h2>
          <Pic src="/media/stream.jpg" alt={t.body.heroAlt} width={1600} height={900} />
        </div>
        <div className="cols-8">
          <Bands items={t.spirit.themes.items} />
        </div>
      </section>

      <section className="wrap sec grid" aria-labelledby="texts-h">
        <Film
          className="cols-7 shot--wide"
          src="/media/beach.mp4"
          poster="/media/beach.jpg"
          label={t.spirit.texts.alt}
        />
        <div className="tile cols-5 stack-l">
          <h2 id="texts-h" className="head rv">
            {t.spirit.texts.heading}
          </h2>
          <p className="lead rv" style={i(1)}>
            {t.spirit.texts.text}
          </p>
          <p className="rv" style={i(2)}>
            <a className="link" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              {t.spirit.texts.action}
            </a>
          </p>
        </div>
      </section>

      <Contact />
    </>
  )
}
