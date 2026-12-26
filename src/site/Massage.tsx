import { useLang } from '../lib/i18n'
import { amount, PHONE_TEL, PRICES } from '../lib/content'
import { Contact, Pic } from './parts'
import { useTitle } from './util'

/**
 * Massage with Jonas. The sand carries the page: a lion's paw in raked sand, and lines
 * that go from shallow to deep, in the same order as the four kinds of massage.
 * The pictures of the sand are made by scripts/sand/render.cjs.
 */
export default function Massage() {
  const { t, lang } = useLang()
  const m = t.massage
  useTitle(t.meta.massage, t.meta.massageDescription)

  return (
    <>
      <section className="touch">
        <picture className="touch-sand">
          <source srcSet="/media/sand/tass-telefon.webp" media="(max-width: 480px)" />
          <source srcSet="/media/sand/tass-hog.webp" media="(max-width: 1099px)" />
          <img src="/media/sand/tass-bred.webp" alt={t.pics.paw} fetchPriority="high" />
        </picture>
        <div className="touch-text">
          <h1 className="touch-title">{m.title}</h1>
          <p className="touch-tag">{m.tagline}</p>
          <p className="lead">{m.lead}</p>
          <a className="btn" href={`tel:${PHONE_TEL}`}>
            {m.book}
          </a>
        </div>
      </section>

      <section className="sec" aria-labelledby="kinds-h">
        <div className="top-row">
          <h2 id="kinds-h" className="head">
            {m.kinds.heading}
          </h2>
          <p className="lead">{m.kinds.lead}</p>
        </div>
        <div className="pic depth depth--wide">
          <img src="/media/sand/djup.webp" alt={t.pics.depth} width={1920} height={440} loading="lazy" decoding="async" />
        </div>
        <ul className="kinds kinds--strips">
          {m.kinds.items.map((kind, n) => (
            <li key={kind.name}>
              <div className="pic">
                <img src={`/media/sand/djup-${n + 1}.webp`} alt="" width={960} height={225} loading="lazy" decoding="async" />
              </div>
              <h3 className="name">{kind.name}</h3>
              <p>{kind.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec green on-dark" id="pris" aria-labelledby="prices-h">
        <div className="top-row">
          <h2 id="prices-h" className="head">
            {m.prices.heading}
          </h2>
          <p className="lead">{m.prices.lead}</p>
        </div>
        <ul className="price-list">
          {PRICES.map((p) => (
            <li key={p.minutes}>
              <p className="price-time">{m.prices.minutes(p.minutes)}</p>
              <p className="price-sum">
                {amount(p.kr, lang)}
                <small> {m.prices.currency}</small>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="split" aria-labelledby="visit-h">
        <Pic src="/media/beach-square.webp" alt={t.pics.beachClose} width={1400} height={1400} pos="50% 60%" />
        <div className="split-text">
          <h2 id="visit-h" className="head">
            {m.visit.heading}
          </h2>
          <ol className="steps">
            {m.visit.steps.map((step) => (
              <li key={step.name}>
                <h3 className="name">{step.name}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Contact />
    </>
  )
}
