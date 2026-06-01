import { useState, useEffect } from 'react'

export function useTypingEffect(strings, { typeSpeed = 80, deleteSpeed = 40, pauseDelay = 1800 } = {}) {
  const [displayed, setDisplayed] = useState('')
  const [index, setIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (!strings.length) return

    const current = strings[index % strings.length]

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayed(current.slice(0, displayed.length + 1))
        if (displayed.length + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), pauseDelay)
        }
      } else {
        setDisplayed(current.slice(0, displayed.length - 1))
        if (displayed.length - 1 === 0) {
          setIsDeleting(false)
          setIndex(i => i + 1)
        }
      }
    }, isDeleting ? deleteSpeed : typeSpeed)

    return () => clearTimeout(timeout)
  }, [displayed, isDeleting, index, strings, typeSpeed, deleteSpeed, pauseDelay])

  return displayed
}
