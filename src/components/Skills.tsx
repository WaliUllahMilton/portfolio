import './Section.css'

const SKILL_CATEGORIES = [
  {
    title: 'Frontend',
    icon: '◈',
    color: 'cyan',
    skills: ['React', 'TypeScript', 'Next.js', 'Vue.js', 'Tailwind CSS', 'Three.js'],
  },
  {
    title: 'Backend',
    icon: '◈',
    color: 'green',
    skills: ['Node.js', 'Python', 'Rust', 'PostgreSQL', 'Redis', 'GraphQL'],
  },
  {
    title: 'DevOps & Tools',
    icon: '◈',
    color: 'purple',
    skills: ['Docker', 'AWS', 'CI/CD', 'Git', 'Linux', 'Terraform'],
  },
]

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-header">
        <span className="section-prompt">$</span>
        <span className="section-cmd">ls skills/</span>
      </div>
      
      <div className="section-content">
        <div className="skills-grid">
          {SKILL_CATEGORIES.map(category => (
            <div key={category.title} className="skill-category">
              <h3 className="category-title">
                <span className={`category-icon color-${category.color}`}>{category.icon}</span>
                {category.title}
              </h3>
              <div className="skill-tags">
                {category.skills.map(skill => (
                  <span key={skill} className={`skill-tag color-${category.color}`}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills-bar">
          <h3 className="bar-title">Proficiency Level</h3>
          <div className="progress-bars">
            <ProgressBar label="TypeScript / JavaScript" value={95} color="green" />
            <ProgressBar label="React / Next.js" value={90} color="cyan" />
            <ProgressBar label="Node.js / Express" value={88} color="green" />
            <ProgressBar label="Python" value={82} color="purple" />
            <ProgressBar label="DevOps / Cloud" value={78} color="purple" />
          </div>
        </div>
      </div>
    </section>
  )
}

function ProgressBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="progress-item">
      <div className="progress-header">
        <span className="progress-label">{label}</span>
        <span className={`progress-value color-${color}`}>{value}%</span>
      </div>
      <div className="progress-track">
        <div className={`progress-fill color-${color}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}
