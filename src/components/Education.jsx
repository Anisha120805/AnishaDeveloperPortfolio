import { education } from "../data/portfolioData";

export default function Education() {
  return <section className="section-wrap content-section" id="education">
    <div className="section-heading"><span>03 / LEARNING PATH</span><h2>My <em>education</em></h2><p>The foundation behind my technology journey.</p></div>
    <div className="timeline">{education.map((item, i) => <article className="timeline-item" key={item.degree}><div className="timeline-dot">{i+1}</div><div className="glass-card education-card"><div className="education-top"><h3>{item.degree}</h3><span>{item.year}</span></div><p>{item.school}</p><b>{item.score}</b></div></article>)}</div>
  </section>;
}