import { projects } from '../data/portfolio'

export default function Projects() {
  return (
    <section id="projects" className="section projects" aria-label="精选项目">
      <div className="container">
        <div className="section-label"><span>02</span><p>SELECTED WORK</p></div>
        <div className="section-heading"><h2>精选项目</h2><p>从结构概念到可制造模型，聚焦真正影响装配效率与仿真稳定性的工程细节。</p></div>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project-card" data-testid="project-card" key={project.number}>
              <div className="project-media"><img className={project.imageClass || ''} src={project.image} alt={project.alt} /><span>{project.number}</span></div>
              <div className="project-body">
                <p className="eyebrow">{project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.details && <ol className="project-details">{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ol>}
                <ul>{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
        <p className="project-note">当前为基础版本视觉素材 · 后续可直接替换为项目渲染图、工程图与装配动画</p>
      </div>
    </section>
  )
}
