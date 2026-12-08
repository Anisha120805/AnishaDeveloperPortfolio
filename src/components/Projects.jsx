import { projects } from "../data/portfolioData";

export default function Projects() {
  return <section className="section-wrap content-section" id="projects">
    <div className="section-heading"><span>04 / SELECTED WORK</span><h2>Projects I’ve <em>built</em></h2><p>A few practical applications from my development journey.</p></div>
    <div className="project-grid">{projects.map((project, i) => <article className="glass-card project-card" key={project.name}><div className="project-image"><img src={project.image} alt={`${project.name} project preview`} /><span>0{i+1}</span></div><div className="project-body"><small>{project.type}</small><h3>{project.name}</h3><p>{project.description}</p><div className="tag-list">{project.stack.map(s => <span key={s}>{s}</span>)}</div><div className="project-links">{project.live && <a href={project.live} target="_blank" rel="noreferrer">Live Website ↗</a>}{project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>}</div></div></article>)}</div>
  </section>;
}