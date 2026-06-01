import Card from './Card'

const LEARNING = [
  { name: 'Cyber Security', org: 'Exploring ethical hacking, network security & threat analysis' },
  { name: 'Mobile App Development', org: 'Building Android apps using Android Studio & Java/Kotlin' },
  { name: 'Always Learning...', org: 'Continuously expanding skills through projects & self-study' },
]

export default function CurrentlyLearning() {
  return (
    <Card>
      <h2 className="card-title">
        <span className="card-icon" aria-hidden="true">◉</span> Currently Learning
      </h2>
      <div className="cert-list">
        {LEARNING.map(item => (
          <div className="cert-item" key={item.name}>
            <div className="cert-name">{item.name}</div>
            <div className="cert-org">{item.org}</div>
          </div>
        ))}
      </div>
    </Card>
  )
}
