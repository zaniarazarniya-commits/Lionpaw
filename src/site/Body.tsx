import { useLang } from '../lib/i18n'
import { INSTAGRAM_URL } from '../lib/content'
import { Bands, ChapterHead, Contact, Film, Pic } from './parts'
import { i, useTitle } from './util'
import { useOrder } from './order'

const LABELS = [
  { src: '/media/label-damiana.webp', width: 474, height: 760, fill: false },
  { src: '/media/label-femina.jpg', width: 980, height: 1398, fill: true },
  { src: '/media/label-seamoss.jpg', width: 500, height: 500, fill: true },
]

export default function Body() {
  const { t } = useLang()
  const order = useOrder()
  useTitle(t.meta.body, t.body.lead)

  return (
    <>
      <ChapterHead tone="green" title="Body" lead={t.body.lead}>
        <Film className="chapter-pic" src="/media/stream.mp4" poster="/media/stream.jpg" label={t.body.heroAlt} />
      </ChapterHead>

      <section className="wrap sec grid" aria-labelledby="products-h">
        <div className="sec-head stack-l">
          <h2 id="products-h" className="head rv">
            {t.body.products.heading}
          </h2>
          <p className="lead measure rv" style={i(1)}>
            {t.body.products.text}
          </p>
        </div>
        {t.body.products.groups.map((g) => (
          <div className="cols-12 grid group" key={g.title}>
            <div className="side">
              <h3 className="head rv">{g.title}</h3>
            </div>
            <div className="cols-8">
              <Bands items={g.items} />
            </div>
          </div>
        ))}
      </section>

      <section className="wrap sec grid" aria-labelledby="labels-h">
        <div className="sec-head stack-l">
          <h2 id="labels-h" className="head rv">
            {t.body.labels.heading}
          </h2>
          <p className="measure rv" style={i(1)}>
            {t.body.labels.text}
          </p>
        </div>
        {LABELS.map((l, n) => (
          <Pic
            key={l.src}
            className={`cols-4 label-pic ${l.fill ? 'fill' : ''}`}
            src={l.src}
            alt={t.body.labels.alts[n]}
            width={l.width}
            height={l.height}
            style={i(n)}
          />
        ))}
      </section>

      <section className="wrap sec grid" aria-labelledby="order-h">
        <div className="tile green on-dark cols-7 stack-l">
          <h2 id="order-h" className="head rv">
            {t.body.order.heading}
          </h2>
          <p className="lead measure rv" style={i(1)}>
            {t.body.order.text}
          </p>
          <div className="actions rv" style={i(2)}>
            <button type="button" className="btn btn--paper" onClick={order.open}>
              {t.order.heading}
            </button>
            <a className="link" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              {t.contact.instagram}
            </a>
          </div>
          <p className="measure rv" style={i(3)}>
            {t.body.note}
          </p>
        </div>
        <div className="tile cols-5 stack-l">
          <h2 className="name rv">{t.body.training.heading}</h2>
          <p className="rv" style={i(1)}>
            {t.body.training.text}
          </p>
          <ul className="name">
            {t.body.training.items.map((item, n) => (
              <li key={item} className="rv" style={i(n)}>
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
