import ThemeToggle from './components/ThemeToggle'
import Header from './components/Header'
import About from './components/About'
import TechStack from './components/TechStack'
import Experience from './components/Experience'
import Projects from './components/Projects'
import CurrentlyLearning from './components/CurrentlyLearning'
import FooterCard from './components/FooterCard'
import Gallery from './components/Gallery'

export default function App() {
  return (
    <div className="page">
      <ThemeToggle />

      <Header />

      <main className="main-grid">
        <div className="col-left">
          <About />
          <TechStack />
        </div>
        <div className="col-right">
          <Experience />
        </div>
      </main>

      <div className="two-col-grid">
        <Projects />
        <CurrentlyLearning />
      </div>

      <FooterCard />

      <Gallery />

      <footer className="page-footer">
        © 2026 Valencia, Rhalf — All rights reserved.
      </footer>
    </div>
  )
}
