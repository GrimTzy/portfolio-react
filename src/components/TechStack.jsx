import Card from './Card'

const STACK = [
  {
    label: 'Frontend',
    pills: ['HTML', 'CSS', 'JavaScript', 'React (Vite)', 'Tailwind CSS'],
  },
  {
    label: 'Backend',
    pills: ['Laravel', 'PHP', 'Node.js', 'Express'],
  },
  {
    label: 'Databases',
    pills: ['MySQL', 'MS SQL Server', 'MongoDB'],
  },
  {
    label: 'Tools & Frameworks',
    pills: ['Git', 'GitHub', 'VS Code', 'Figma', 'Postman', 'Vite', 'Axios', 'TensorFlow'],
  },
  {
    label: 'Foundational Skills',
    pills: ['Python (Learning)', 'Java', 'C#', 'SQL', 'UI Design Basics', 'Hardware Troubleshooting', 'Responsive Web Design'],
  },
]

export default function TechStack() {
  return (
    <Card>
      <h2 className="card-title">
        <span className="card-icon" aria-hidden="true">⚗</span> Tech Stack
      </h2>
      <div className="card-body">
        {STACK.map(group => (
          <div className="stack-group" key={group.label}>
            <div className="stack-label">{group.label}</div>
            <div className="pills">
              {group.pills.map(pill => (
                <span className="pill" key={pill}>{pill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
