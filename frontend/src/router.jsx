// A tiny router built on the browser's own History API, so no extra package is needed.
//   usePath()   → the current address path, e.g. "/modules/scoping/scoping-roles"
//   navigate()  → go to another path without reloading the page
//   <Link to>   → a normal link that uses navigate()
import { useEffect, useState } from 'react'

export function navigate(to) {
  window.history.pushState({}, '', to)
  // pushState doesn't announce itself, so tell usePath() the address changed
  window.dispatchEvent(new PopStateEvent('popstate'))
}

export function usePath() {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const update = () => setPath(window.location.pathname)
    window.addEventListener('popstate', update) // also fires on the back/forward buttons
    return () => window.removeEventListener('popstate', update)
  }, [])

  return path
}

export function Link({ to, onClick, ...props }) {
  function handleClick(e) {
    onClick?.(e)
    // Let the browser handle ctrl/cmd-click, middle-click, etc. (open in new tab)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to)
  }
  return <a href={to} onClick={handleClick} {...props} />
}
