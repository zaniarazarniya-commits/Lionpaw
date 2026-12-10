import { useEffect, type CSSProperties } from 'react'
import { useLocation } from 'react-router'

const SITE = 'https://www.lionpaw.se'

/** Stagger position for the entrance of a part: 0 comes first. */
export function i(n: number): CSSProperties {
  return { '--i': n } as CSSProperties
}

function setMeta(selector: string, make: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector)
  if (!el) {
    el = make()
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

function property(name: string) {
  return () => {
    const el = document.createElement('meta')
    el.setAttribute('property', name)
    return el
  }
}

/** Sets the tab's title, the description and the page's own address for search and sharing. */
export function useTitle(title: string, description: string) {
  const { pathname } = useLocation()
  useEffect(() => {
    const url = SITE + pathname
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    setMeta(
      'link[rel="canonical"]',
      () => {
        const el = document.createElement('link')
        el.setAttribute('rel', 'canonical')
        return el
      },
      'href',
      url,
    )
    setMeta('meta[property="og:url"]', property('og:url'), 'content', url)
    setMeta('meta[property="og:title"]', property('og:title'), 'content', title)
    setMeta('meta[property="og:description"]', property('og:description'), 'content', description)
  }, [title, description, pathname])
}
