import './Section.css'

const PROJECTS = [
  {
    title: 'AI Code Assistant',
    description: 'An intelligent coding assistant powered by large language models, featuring real-time suggestions and code review.',
    tags: ['TypeScript', 'AI/ML', 'VS Code'],
    status: 'production',
    link: '#',
    stars: 1200,
  },
  {
    title: 'Cloud Infrastructure Dashboard',
    description: 'Real-time monitoring and management platform for multi-cloud deployments with automated scaling.',
    tags: ['React', 'Go', 'Terraform'],
    status: 'production',
    link: '#',
    stars: 850,
  },
  {
    title: 'Web3 DeFi Protocol',
    description: 'Decentralized exchange with automated market making and yield optimization strategies.',
    tags: ['Solidity', 'React', 'Web3'],
    status: 'beta',
    link: '#',
    stars: 620,
  },
  {
    title: 'Design System Library',
    description: 'Comprehensive component library with accessibility-first approach and theme customization.',
    tags: ['React', 'Storybook', 'CSS'],
    status: 'production',
    link: '#',
    stars: 2100,
  },
]

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-header">
        <span className="section-prompt">$</span>
        <span className="section-cmd">git log --oneline projects/</span>
      </div>
      
      <div className="section-content">
        <div className="projects-grid">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index }: { project: typeof PROJECTS[0]; index: number }) {
  return (
    <a href={project.link} className="project-card" target="_blank" rel="noopener noreferrer">
      <div className="project-header">
        <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
        <span className={`project-status status-${project.status}`}>{project.status}</span>
      </div>
      
      <h3 className="project-title">{project.title}</h3>
      <p className="project-desc">{project.description}</p>
      
      <div className="project-footer">
        <div className="project-tags">
          {project.tags.map(tag => (
            <span key={tag} className="project-tag">{tag}</span>
          ))}
        </div>
        <span className="project-stars">
          <span className="star-icon">★</span> {project.stars.toLocaleString()}
        </span>
      </div>
    </a>
  )
}
