import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <p className="mono contact__kicker" data-reveal>
          <span>05</span> Contact
        </p>
        <h2 className="contact__title" data-reveal>
          Have a hard problem? <br />
          <em>Let’s talk.</em>
        </h2>
        <p className="contact__lede" data-reveal>
          Open to SDE, backend and AI engineering roles for 2027 — and always happy to chat about interesting systems.
        </p>

        <div className="contact__mail" data-reveal>
          <a href={`mailto:${PROFILE.email}`} className="contact__email">
            {PROFILE.email}
            <ArrowUpRight size={28} />
          </a>
          <button className="btn btn--invert btn--sm" onClick={copy}>
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>

        <div className="contact__grid" data-reveal>
          <div>
            <p className="mono contact__label">Résumés</p>
            <ul className="contact__list">
              {PROFILE.resumes.map(r => (
                <li key={r.id}>
                  <a href={r.url} target="_blank" rel="noreferrer" download={r.fileName}>
                    {r.label} <ArrowUpRight size={15} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mono contact__label">Elsewhere</p>
            <ul className="contact__list">
              <li>
                <a href={PROFILE.links.github} target="_blank" rel="noreferrer">
                  <Github size={15} /> GitHub <ArrowUpRight size={15} />
                </a>
              </li>
              <li>
                <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={15} /> LinkedIn <ArrowUpRight size={15} />
                </a>
              </li>
              <li>
                <a href={PROFILE.links.leetcode} target="_blank" rel="noreferrer">
                  LeetCode <ArrowUpRight size={15} />
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="mono contact__label">Based in</p>
            <p className="contact__plain">
              {PROFILE.location}
              <br />
              <span>IST · UTC+5:30</span>
            </p>
          </div>
        </div>

        <footer className="footer mono">
          <span>© {new Date().getFullYear()} Piyush Kumar Singh</span>
          <span className="hide-sm">Designed & built by hand · React + Vite</span>
          <a href="#top">Back to top ↑</a>
        </footer>
      </div>
    </section>
  );
}
