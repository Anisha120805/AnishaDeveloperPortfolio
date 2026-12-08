import { profile } from "../data/portfolioData";
export default function Footer() {
  return <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">✦</span>Ani<span className="brand-light">Verse</span></a><p>Designed &amp; developed by {profile.name}</p><span>© {new Date().getFullYear()} · Made with curiosity and code.</span></footer>;
}