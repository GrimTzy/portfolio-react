import Card from './Card'

const PROJECTS = [
  {
    name: 'Enterprise ERP System',
    desc: 'Full-scale ERP for a real client — HRIS, Inventory, CRM, BI + AI, Geofencing & GPS.',
    link: null,
    linkLabel: 'in progress',
  },
  {
    name: 'Portfolio Website',
    desc: 'My personal portfolio.',
    link: 'https://rv-dev-website-portfolio.vercel.app',
    linkLabel: 'rv.dev ↗',
  },
  {
    name: 'More Coming Soon...',
    desc: 'Currently building new projects. Stay tuned!',
    link: null,
    linkLabel: 'in the works',
    muted: true,
  },
]

export default function Projects() {
  return (
    <Card>
      <h2 className="card-title">
        <span className="card-icon" aria-hidden="true">▦</span> Recent Projects
      </h2>
      <div className="proj-grid">
        {PROJECTS.map(proj => (
          <div className={`proj-item${proj.muted ? ' proj-item--muted' : ''}`} key={proj.name}>
            <div className="proj-name">{proj.name}</div>
            <div className="proj-desc">{proj.desc}</div>
            {proj.link
              ? <a href={proj.link} target="_blank" rel="noopener" className="proj-link">{proj.linkLabel}</a>
              : <span className="proj-link">{proj.linkLabel}</span>
            }
          </div>
        ))}
      </div>
    </Card>
  )
}
