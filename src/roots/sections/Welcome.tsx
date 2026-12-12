import { useRef } from 'react'
import { useLang } from '../lib/i18n'

export default function Welcome() {
  const { t } = useLang()
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  const stripeRef = useRef<HTMLDivElement>(null)

  return (
    <section
      id="welcome"
      ref={sectionRef}
      className="section-padding"
      style={{
        background: '#F0E8D8',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Parchment texture overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/images/parchment-texture.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.06,
          mixBlendMode: 'multiply',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 800, margin: '0 auto', textAlign: 'center', padding: '0 24px' }}>
        <span
          ref={labelRef}
          className="text-label"
          style={{ color: '#C9A227', display: 'block', marginBottom: 24 }}
        >
          {t.welcome.label}
        </span>

        <h2
          ref={headingRef}
          className="text-section-heading"
          style={{ color: '#6B4423', marginBottom: 32, wordBreak: 'keep-all', overflowWrap: 'break-word', fontSize: 'clamp(1.8rem, 6vw, 5rem)' }}
        >
          {t.welcome.heading}
        </h2>

        <div ref={bodyRef}>
          <p className="text-body" style={{ color: 'rgba(107, 68, 35, 0.8)', maxWidth: 640, margin: '0 auto 24px', willChange: 'transform, opacity' }}>
            {t.welcome.body}
          </p>
        </div>

        {/* Rasta stripe */}
        <div
          ref={stripeRef}
          className="rasta-stripe"
          style={{ margin: '24px auto 0', alignItems: 'center' }}
        >
          <span />
          <span />
          <span />
        </div>
      </div>
    </section>
  )
}
