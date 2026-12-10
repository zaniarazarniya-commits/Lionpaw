import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { useLang } from '../lib/i18n'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, PHONE_DISPLAY, PHONE_DISPLAY_INTL, PHONE_TEL } from '../lib/content'
import OrderModal from '../components/OrderModal'
import PoweredByBand from '../components/PoweredByBand'
import { OrderContext } from './order'

/** Lets each part of a page rise into place the first time it is scrolled into view. */
function useReveal(key: string) {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const root = document.documentElement
    const items = Array.from(document.querySelectorAll<HTMLElement>('.rv:not(.in), .pic:not(.in)'))
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            io.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )
    items.forEach((el) => io.observe(el))
    root.classList.add('js')
    return () => io.disconnect()
  }, [key])
}

export default function Layout() {
  const { t, lang, setLang } = useLang()
  const { pathname } = useLocation()
  const [orderOpen, setOrderOpen] = useState(false)
  const openOrder = useCallback(() => setOrderOpen(true), [])
  const closeOrder = useCallback(() => setOrderOpen(false), [])
  const order = useMemo(() => ({ open: openOrder }), [openOrder])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  useReveal(pathname)

  const phone = lang === 'en' ? PHONE_DISPLAY_INTL : PHONE_DISPLAY
  const links = [
    { to: '/mind', label: 'Mind' },
    { to: '/body', label: 'Body' },
    { to: '/spirit', label: 'Spirit' },
    { to: '/jonas', label: t.nav.founder },
  ]

  return (
    <OrderContext.Provider value={order}>
      <a className="skip" href="#main">
        {lang === 'en' ? 'Skip to content' : 'Hoppa till innehållet'}
      </a>

      <header className="wrap grid bar">
        <Link to="/" className="bar-logo" aria-label={t.nav.home}>
          <img src="/media/logo.webp" alt="" width={44} height={44} />
          <span>Lion Paw</span>
        </Link>
        <nav className="bar-links" aria-label={t.nav.menu}>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to}>
              {l.label}
            </NavLink>
          ))}
          <button
            type="button"
            className="bar-lang"
            lang={lang === 'en' ? 'sv' : 'en'}
            aria-label={t.nav.otherLabel}
            onClick={() => setLang(lang === 'en' ? 'sv' : 'en')}
          >
            {t.nav.other}
          </button>
        </nav>
        <button type="button" className="btn bar-order" onClick={openOrder}>
          {t.nav.order}
        </button>
      </header>

      <main id="main">
        <Outlet />
      </main>

      <footer className="foot on-dark">
        <div className="wrap grid foot-top">
          <div className="foot-col">
            <p className="name">{t.footer.tagline}</p>
            <p>{t.footer.place}</p>
          </div>
          <ul className="foot-col">
            {links.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <ul className="foot-col">
            <li>
              <a href={`tel:${PHONE_TEL}`}>{phone}</a>
            </li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                Instagram {INSTAGRAM_HANDLE}
              </a>
            </li>
          </ul>
          <div className="foot-col small">
            <p>{t.footer.credits}</p>
            <p>
              © {new Date().getFullYear()} {t.footer.rights}
            </p>
          </div>
        </div>
        <p className="wrap foot-word" aria-hidden="true">
          Lion Paw
        </p>
      </footer>
      <PoweredByBand />

      <OrderModal open={orderOpen} onClose={closeOrder} />
    </OrderContext.Provider>
  )
}
