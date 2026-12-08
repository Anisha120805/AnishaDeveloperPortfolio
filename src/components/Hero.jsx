import { profile } from "../data/portfolioData";

export default function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <span className="eyebrow"><span className="pulse-dot" /> HELLO, WELCOME TO MY UNIVERSE</span>
        <p className="hello">Hello, I’m</p>
        <h1>{profile.name}</h1>
        <h2>IT &amp; Software <span>Developer</span></h2>
        <p className="hero-tagline">{profile.tagline}</p>
        <p className="hero-description">M.Sc. Information Technology postgraduate<br className="desktop-break" /> passionate about web development and technology.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore My Work <span>↗</span></a>
          <a className="button button-outline" href="#contact">Contact Me <span>→</span></a>
        </div>
        <div className="social-links">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
          <a href="#contact" aria-label="Email">✉</a>
          <a href="#skills" aria-label="Skills">&lt;/&gt;</a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="portrait-orbit orbit-a" /><div className="portrait-orbit orbit-b" />
        <div className="portrait-glow" />
        <div className="portrait-frame"><img src="/images/anishaS.jpeg" alt="Portrait of Anisha S." /></div>
        <span className="floating-note note-top">Dream · Code · Create ✧</span>
        <span className="floating-note note-bottom">Learning. Building. Growing.</span>
        <div className="mini-planet" />
      </div>
    </section>
  );
}