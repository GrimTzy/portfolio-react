import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Card({ children, className = '' }) {
  const ref = useScrollReveal()
  return (
    <section ref={ref} className={`card ${className}`}>
      {children}
    </section>
  )
}
