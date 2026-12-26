import { useLang } from '../lib/i18n'
import { INSTAGRAM_URL } from '../lib/content'
import { ChapterHead, Contact, Film, Pic, Rows } from './parts'
import { useTitle } from './util'

export default function Spirit() {
  const { t } = useLang()
  useTitle(t.meta.spirit, t.spirit.lead)

  return (
    <>
      <ChapterHead tone="red on-dark" title="Spirit" lead={t.spirit.lead}>
        <Film src="/media/beach-moon.mp4" poster="/media/beach-moon.jpg" label={t.pics.moon} pos="50% 30%" />
      </ChapterHead>

      <section className="sec two" aria-labelledby="themes-h">
        <div className="two-side">
          <h2 id="themes-h" className="head">
            {t.spirit.themes.heading}
          </h2>
          <Film src="/media/stream.mp4" poster="/media/stream.jpg" label={t.pics.stream} />
        </div>
        <Rows items={t.spirit.themes.items} />
      </section>

      <section className="split" aria-labelledby="texts-h">
        <Pic src="/media/jonas-writing.jpg" alt={t.pics.writing} width={1400} height={1867} pos="50% 24%" />
        <div className="split-text">
          <div className="stack-l">
            <h2 id="texts-h" className="head">
              {t.spirit.texts.heading}
            </h2>
            <p className="lead">{t.spirit.texts.text}</p>
          </div>
          <p>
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
