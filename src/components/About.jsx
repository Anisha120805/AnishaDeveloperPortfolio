import { profile, strengths } from "../data/portfolioData";

export default function About() {
  return (
    <section className="section-wrap section-card" id="about">
      <div className="section-heading"><span>01 / ABOUT</span><h2>A little <em>about me</em></h2><p>Curious mind. Creative builder. Lifelong learner.</p></div>
      <div className="about-grid">
        <div className="about-copy"><h3>Hi, I’m <em>Anisha!</em></h3><p>{profile.about}</p><div className="strength-list">{strengths.map((s, i) => <span key={s}>{["✦","⌁","◎","✉","◇"][i]} {s}</span>)}</div></div>
        <div className="about-info"><div><span>⌖</span><p><b>Location</b>{profile.location}</p></div><div><span>✉</span><p><b>Email</b><a href={`mailto:${profile.email}`}>{profile.email}</a></p></div><div><span>▣</span><p><b>Education</b>M.Sc. Information Technology</p></div><div><span>⌁</span><p><b>Career Interest</b>Software Development</p></div></div>
        <blockquote>{profile.quote}<span>♡</span></blockquote>
      </div>
    </section>
  );
}