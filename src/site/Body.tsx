import { useLang } from '../lib/i18n'
import { INSTAGRAM_URL } from '../lib/content'
import { Bands, ChapterHead, Film, Pic } from './parts'
import { i, useTitle } from './util'
import { useOrder } from './order'

// The label that belongs to each group of products, where Lion Paw has one.
const GROUP_LABELS = [
  { src: '/media/label-damiana.webp', width: 474, height: 760, alt: 0 },
  null,
  { src: '/media/label-seamoss.jpg', width: 500, height: 500, alt: 2 },
] as const

export default function Body() {
  const { t } = useLang()
  const order = useOrder()
  useTitle(t.meta.body, t.body.lead)

  return (
    <>
      <ChapterHead tone="green" title="Body" lead={t.body.lead}>
        <Pic
          className="chapter-pic"
          src="/media/label-femina.jpg"
          alt={t.body.labels.alts[1]}
          width={980}
          height={1398}
          eager
          cover="var(--green)"
        />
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
        {t.body.products.groups.map((g, k) => {
          const label = GROUP_LABELS[k]
          return (
            <div className="cols-12 grid group" key={k}>
              <div className="side">
                <h3 className="head rv">{g.title}</h3>
                {label && (
                  <Pic
                    className="label-pic group-label"
                    src={label.src}
                    alt={t.body.labels.alts[label.alt]}
                    width={label.width}
                    height={label.height}
                  />
                )}
              </div>
              <div className="cols-8">
                <Bands items={g.items} level={4} />
              </div>
            </div>
          )
        })}
      </section>

      <section className="wrap sec grid" aria-labelledby="order-h">
        <div className="tile green on-dark cols-7 order-text">
          <div className="stack-l">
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
          </div>
          <p className="measure rv" style={i(3)}>
            {t.body.note}
          </p>
        </div>
        <Film
          className="cols-5 order-film"
          src="/media/stream.mp4"
          poster="/media/stream.jpg"
          label={t.pics.stream}
          cover="var(--green)"
        />
      </section>
    </>
  )
}
