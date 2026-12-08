import { skills } from "../data/portfolioData";

export default function Skills() {
  return <section className="section-wrap content-section" id="skills">
    <div className="section-heading"><span>02 / TOOLKIT</span><h2>Skills &amp; <em>technologies</em></h2><p>Tools I use to transform ideas into practical solutions.</p></div>
    <div className="skill-grid">{skills.map((group, i) => <article className="glass-card skill-card" key={group.title}><div className="skill-number">0{i+1}</div><h3>{group.title}</h3><div className="tag-list">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
  </section>;
}