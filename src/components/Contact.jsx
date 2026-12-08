import { profile } from "../data/portfolioData";

export default function Contact() {
  return <section className="section-wrap content-section contact-section" id="contact">
    <div className="section-heading"><span>06 / SAY HELLO</span><h2>Let’s create something <em>meaningful</em></h2><p>Have an opportunity or an idea? I’d be happy to connect.</p></div>
    <div className="contact-card glass-card"><div><small>GET IN TOUCH</small><h3>Let’s start a conversation.</h3><p>Feel free to reach out for opportunities, collaborations or a friendly hello.</p></div><div className="contact-details"><a href={`mailto:${profile.email}`}><span>✉</span>{profile.email}</a><a href={`tel:${profile.phone.replaceAll(" ","")}`}><span>⌕</span>{profile.phone}</a><a href={profile.github} target="_blank" rel="noreferrer"><span>GH</span>GitHub Profile ↗</a></div></div>
  </section>;
}