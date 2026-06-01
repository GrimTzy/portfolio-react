import Card from './Card'

export default function About() {
  return (
    <Card>
      <h2 className="card-title">
        <span className="card-icon" aria-hidden="true">◉</span> About
      </h2>
      <div className="card-body">
        <p>I am a 3rd-year Bachelor of Science in Information Technology student at STI San Jose Del Monte, passionate about building modern and user-centered digital experiences. I am currently focusing on web development and mobile application development.</p>
        <p>I enjoy solving real-world problems through technology — whether by developing systems that improve daily processes or by creating innovative ideas and turning them into functional applications. I am continuously learning, exploring new tools, and enhancing my skills to grow into a professional developer.</p>
      </div>
    </Card>
  )
}
