import Card from './Card'

const TIMELINE = [
  { title: 'BS Information Technology — 3rd Year', year: '2024 – Present', sub: 'STI San Jose Del Monte', current: true },
  { title: 'Capstone Project Developer', year: '2026', sub: 'Enterprise ERP System (Laravel + PHP)' },
  { title: 'Hello World! 👋', year: '2024', sub: 'Started learning Java — 1st Year College' },
  { title: 'Computer Repair Technician', year: '2024', sub: 'Work Immersion — Computer Repair Shop' },
  { title: 'First Website Build', year: '2024', sub: 'Senior High School — Basic HTML, CSS & JavaScript' },
  { title: 'Customer Service Representative', year: '2023 – 2024', sub: 'ODIN Solutions — Onsite' },
]

export default function Experience() {
  return (
    <Card>
      <h2 className="card-title">
        <span className="card-icon" aria-hidden="true">▤</span> Experience
      </h2>
      <div className="timeline">
        {TIMELINE.map((item, i) => (
          <div className={`timeline-item${item.current ? ' current' : ''}`} key={i}>
            <div className="timeline-dot" />
            <div className="timeline-content">
              <div className="timeline-row">
                <div className="timeline-title">{item.title}</div>
                <div className="timeline-year">{item.year}</div>
              </div>
              <div className="timeline-sub">{item.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
