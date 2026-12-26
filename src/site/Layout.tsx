import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigationType } from 'react-router'
import { useLang } from '../lib/i18n'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../lib/content'
import PoweredByBand from '../components/PoweredByBand'

/** Pages whose first screen is all picture: the top bar lies on it. */
const OVER = ['/zen', '/massage']

export default function Layout() {
  const { t, lang, setLang } = useLang()
  const { pathname, hash } = useLocation()
  const arrival = useNavigationType()

  // A link to a part of a page (/mind#kurs) goes to that part. Any other new page starts
  // at the top, and going back or forward leaves the scroll position to the browser.
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target) {
        target.scrollIntoView()
        return
      }
    }
    if (arrival !== 'POP') window.scrollTo(0, 0)
  }, [pathname, hash, arrival])

  // The menu on a phone: the browser's own dialog keeps the focus inside and closes on Escape.
  // It closes by itself when the visitor has moved to another page.
  const menu = useRef<HTMLDialogElement>(null)
  useEffect(() => menu.current?.close(), [pathname, hash])

  const links = [
    { to: '/mind', label: t.nav.mind },
    { to: '/massage', label: t.nav.massage },
    { to: '/spirit', label: 'Spirit' },
    { to: '/jonas', label: t.nav.founder },
  ]
  const other = lang === 'en' ? 'sv' : 'en'
  const over = OVER.includes(pathname.replace(/\/$/, ''))

  return (
    <>
      <a className="skip" href="#main">
        {t.nav.skip}
      </a>

      <header className={`bar ${over ? 'bar--over' : ''}`}>
        <Link to="/zen" className="bar-logo" aria-label={t.nav.home}>
          <img src="/media/logo.webp" alt="" width={52} height={52} />
          <span>Lion Paw</span>
        </Link>
        <nav className="bar-links" aria-label={t.nav.menu}>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to}>
              {l.label}
            </NavLink>
          ))}
          <button type="button" className="bar-lang" lang={other} aria-label={t.nav.otherLabel} onClick={() => setLang(other)}>
            {t.nav.other}
          </button>
          {/* Roots & Herbs is the earlier site, a page of its own: an ordinary link. */}
          <a href="/roots">Roots &amp; Herbs</a>
        </nav>
        <button type="button" className="menu-open" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
          {t.nav.menu}
        </button>
      </header>

      <dialog ref={menu} className="menu on-dark" aria-label={t.nav.menu}>
        <div className="menu-top">
          <button type="button" className="menu-close" onClick={() => menu.current?.close()}>
            {t.nav.close}
          </button>
        </div>
        <nav className="menu-list" aria-label={t.nav.menu}>
          <NavLink to="/zen" onClick={() => menu.current?.close()}>
            Zen
          </NavLink>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} onClick={() => menu.current?.close()}>
              {l.label}
            </NavLink>
          ))}
          <a href="/roots">Roots &amp; Herbs</a>
          <button
            type="button"
            lang={other}
            aria-label={t.nav.otherLabel}
            onClick={() => {
              setLang(other)
              menu.current?.close()
            }}
          >
            {t.nav.other}
          </button>
        </nav>
      </dialog>

      <main id="main">
        <Outlet />
      </main>

      <footer className="foot on-dark">
        <div className="foot-links">
          <span>Lion Paw, {t.footer.place}</span>
          {links.map((l) => (
            <Link key={l.to} to={l.to}>
              {l.label}
            </Link>
          ))}
          <a href="/roots">Roots &amp; Herbs</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            {INSTAGRAM_HANDLE}
          </a>
        </div>
        <div className="foot-small small">
          <Link to="/">{t.nav.start}</Link>
          <span>{t.footer.credits}</span>
          <span>
            © {new Date().getFullYear()} {t.footer.rights}
          </span>
        </div>
      </footer>
      <PoweredByBand />
    </>
  )
}
