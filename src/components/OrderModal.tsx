import { useEffect, useRef } from 'react'
import { useLang } from '../lib/i18n'
import { PHONE_DISPLAY, PHONE_DISPLAY_INTL, PHONE_TEL } from '../lib/content'

interface OrderModalProps {
  open: boolean
  onClose: () => void
}

/** Ordering is by phone. The dialog shows the number as one large button. */
export default function OrderModal({ open, onClose }: OrderModalProps) {
  const { t, lang } = useLang()
  const callRef = useRef<HTMLAnchorElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const before = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    callRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') {
        // Two things can take focus: keep the Tab key between them.
        const first = callRef.current
        const last = closeRef.current
        if (!first || !last) return
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      before?.focus()
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="dialog-back" onClick={onClose}>
      <div
        className="dialog stack"
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-heading"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="stripes" aria-hidden="true">
          <span className="gold" />
          <span className="green" />
          <span className="red" />
        </div>
        <h2 id="order-heading" className="name">
          {t.order.heading}
        </h2>
        <p>{t.order.body}</p>
        <p>
          <a ref={callRef} href={`tel:${PHONE_TEL}`} className="btn" style={{ width: '100%' }}>
            {lang === 'en' ? PHONE_DISPLAY_INTL : PHONE_DISPLAY}
          </a>
        </p>
        <p className="small">{t.order.hint}</p>
        <button ref={closeRef} type="button" className="dialog-close" aria-label={t.order.close} onClick={onClose}>
          ×
        </button>
      </div>
    </div>
  )
}
