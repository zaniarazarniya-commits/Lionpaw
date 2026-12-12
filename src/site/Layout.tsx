import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigationType } from 'react-router'
import { useLang } from '../lib/i18n'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, PHONE_DISPLAY, PHONE_DISPLAY_INTL, PHONE_TEL } from '../lib/content'
import PoweredByBand from '../components/PoweredByBand'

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


  const phone = lang === 'en' ? PHONE_DISPLAY_INTL : PHONE_DISPLAY
  const links = [
    { to: '/mind', label: 'Mind' },
    { to: '/spirit', label: 'Spirit' },
    { to: '/jonas', label: t.nav.founder },
  ]

  return (
    <>
      <a className="skip" href="#main">
        {lang === 'en' ? 'Skip to content' : 'Hoppa till innehållet'}
      </a>

      <header className="wrap grid bar">
        <Link to="/zen" className="bar-logo" aria-label={t.nav.home}>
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
        {/* Roots & Herbs is the earlier site, a page of its own: an ordinary link. */}
        <a className="btn bar-order" href="/roots">
          Roots &amp; Herbs
        </a>
      </header>

      <main id="main">
        <Outlet />
      </main>

      <footer className="foot on-dark">
        <div className="wrap grid foot-top">
          <div className="foot-col">
            <p className="name">Lion Paw</p>
            <p>{t.footer.tagline}</p>
            <p>{t.footer.place}</p>
          </div>
          <ul className="foot-col">
            {links.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
            <li>
              <a href="/roots">Roots &amp; Herbs</a>
            </li>
            <li>
              <Link to="/">{t.nav.start}</Link>
            </li>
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
      </footer>
      <PoweredByBand />
    </>
  )
}
