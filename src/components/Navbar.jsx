import { useState } from "react";

const links = ["Home", "About", "Skills", "Education", "Projects", "Certifications", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar">
      <a className="brand" href="#home" onClick={() => setOpen(false)}><span className="brand-mark">✦</span><span>Ani<span className="brand-light">Verse</span></span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
      <nav className={open ? "nav-links open" : "nav-links"}>
        {links.map((link, i) => <a key={link} className={i === 0 ? "nav-active" : ""} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>{link}</a>)}
      </nav>
      <a className="nav-connect" href="#contact">Let’s Connect <span>↗</span></a>
    </header>
  );
}