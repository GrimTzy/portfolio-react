import { useTypingEffect } from '../hooks/useTypingEffect'

const TITLES = [
  'BSIT Student',
  'Full-Stack Developer in Training',
  'Laravel Developer',
  'React Developer',
  'Problem Solver',
]

export default function Header() {
  const typed = useTypingEffect(TITLES)

  return (
    <header className="profile-header">
      <div className="profile-photo">
        <img src="/profile.gif" alt="Rhalf Valencia profile photo" />
      </div>
      <div className="profile-info">
        <h1 className="profile-name">
          Valencia, Rhalf
          <span className="verified" title="Verified" aria-label="Verified">✓</span>
        </h1>
        <p className="profile-location">
          <span className="icon" aria-hidden="true">◎</span> SJDM, Bulacan, Philippines
        </p>
        <p className="profile-title">
          {typed}
          <span className="typing-cursor" aria-hidden="true" />
        </p>
        <div className="profile-actions">
          <a href="/Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-dark">
            <span className="icon" aria-hidden="true">▤</span> View Resume
          </a>
          <a href="mailto:ValenciaRhalf@gmail.com" className="btn-light">
            <span className="icon" aria-hidden="true">✉</span> Send Email
          </a>
        </div>
      </div>
    </header>
  )
}
