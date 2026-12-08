import { certifications } from "../data/portfolioData";

export default function Certifications() {
  return <section className="section-wrap content-section" id="certifications">
    <div className="section-heading"><span>05 / CONTINUOUS LEARNING</span><h2>Certifications &amp; <em>coursework</em></h2><p>Learning beyond the classroom.</p></div>
    <div className="cert-list">{certifications.map((c, i) => <article className="glass-card cert-item" key={c.name}><span className="cert-icon">✦</span><div><h3>{c.name}</h3><p>{c.detail}</p></div>{c.date && <time>{c.date}</time>}</article>)}</div>
  </section>;
}