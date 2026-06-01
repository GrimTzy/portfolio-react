import Card from './Card'

export default function FooterCard() {
  return (
    <Card className="footer-card">
      <div className="footer-grid">

        <div className="footer-col">
          <h3 className="footer-title">
            <span className="card-icon" aria-hidden="true">◎</span> Goals
          </h3>
          <p className="goal-item">Grow and build a strong career in IT through continuous learning and hands-on experience.</p>
          <p className="goal-item">Improve my skills in software development and contribute to real-world impactful projects.</p>
        </div>

        <div className="footer-col">
          <h3 className="footer-title">
            <span className="card-icon" aria-hidden="true">⚯</span> Social Links
          </h3>
          <a href="https://github.com/GrimTzy" target="_blank" rel="noopener" className="social-link">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" width="18" height="18" alt="GitHub" /> GitHub
          </a>
          <a href="https://www.instagram.com/ryoooheiii_/" target="_blank" rel="noopener" className="social-link">
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" width="18" height="18" alt="Instagram" /> Instagram
          </a>
          <a href="https://www.facebook.com/share/1AxND1hb1Z/" target="_blank" rel="noopener" className="social-link">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b9/2023_Facebook_icon.svg" width="18" height="18" alt="Facebook" /> Facebook
          </a>
        </div>

        <div className="footer-col">
          <h3 className="footer-title">
            <span className="card-icon" aria-hidden="true">✎</span> Contact
          </h3>
          <p className="goal-item">Actively seeking freelance opportunities.</p>
          <a href="mailto:ValenciaRhalf@gmail.com" className="contact-link">Get in touch →</a>
        </div>

        <div className="footer-col contact-cards">
          <div className="contact-card">
            <div className="contact-icon">
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg" width="24" height="24" alt="Gmail" />
            </div>
            <div>
              <div className="contact-label">Email</div>
              <div className="contact-value">rhalfgigi12345678@gmail.com</div>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" fill="#25D366"/>
              </svg>
            </div>
            <div>
              <div className="contact-label">Let's Talk</div>
              <div className="contact-value">0916-625-0633</div>
            </div>
          </div>

          <a href="https://www.facebook.com/share/1AxND1hb1Z/" target="_blank" rel="noopener" className="contact-card contact-card--link">
            <div className="contact-icon">
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/be/Facebook_Messenger_logo_2020.svg" width="24" height="24" alt="Messenger" />
            </div>
            <div>
              <div className="contact-label">Messenger</div>
              <div className="contact-value">Chat with me</div>
            </div>
          </a>
        </div>

      </div>
    </Card>
  )
}
