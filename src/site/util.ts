import { useEffect, type CSSProperties } from 'react'

/** Stagger position for the entrance of a part: 0 comes first. */
export function i(n: number): CSSProperties {
  return { '--i': n } as CSSProperties
}

/** Sets the browser tab's title and the page description for the current page. */
export function useTitle(title: string, description: string) {
  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}
