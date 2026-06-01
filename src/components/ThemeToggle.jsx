import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark')

  useEffect(() => {
    document.body.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <button
      className="theme-toggle"
      aria-label="Toggle dark mode"
      title="Toggle theme"
      onClick={() => setDark(d => !d)}
    >
      <span className="theme-icon-sun" aria-hidden="true">☀</span>
      <span className="theme-icon-moon" aria-hidden="true">☾</span>
    </button>
  )
}
