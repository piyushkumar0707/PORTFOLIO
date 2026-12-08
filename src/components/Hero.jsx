import { ArrowDown, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';
import { useClock } from '../hooks';
import ResumeMenu from './ResumeMenu';

const NOW = [
  { k: 'Role', v: 'AI Development Trainee', s: 'Kommonify Ventures' },
  { k: 'Shipping', v: 'AI résumé builder', s: 'Live across partner colleges' },
  { k: 'Exploring', v: 'Voice-first assessments', s: 'CEFR English lab · Versant-style tests' },
  { k: 'Next', v: 'SDE & AI engineering roles', s: 'Graduating 2027' },
];

export default function Hero() {
  const time = useClock();

  return (
    <section className="hero" id="top">
      <span className="hero__glow hero__glow--a" aria-hidden="true" />
      <span className="hero__glow hero__glow--b" aria-hidden="true" />
      <span className="hero__glow hero__glow--c" aria-hidden="true" />
      <div className="wrap">
        <div className="hero__meta mono">
          <span>Portfolio — 2026 edition</span>
          <span className="hide-sm">
            {PROFILE.location} · {time} IST
          </span>
          <span className="status">
            <i className="pulse" /> Open to 2027 roles
          </span>
        </div>

        <div className="hero__grid">
          <div className="hero__copy">
            <h1 className="hero__title">
              <span className="line" style={{ '--d': 0 }}>Backends that</span>
              <span className="line" style={{ '--d': 1 }}>
                <em>hold up</em> under load,
              </span>
              <span className="line" style={{ '--d': 2 }}>
                and AI that <em className="accent">ships.</em>
              </span>
            </h1>

            <p className="hero__lede fade-up" style={{ '--d': 3 }}>
              I’m <strong>Piyush Kumar Singh</strong> — a backend, full-stack and AI engineer. Right now I build
              production LLM tools at Kommonify Ventures while finishing my B.Tech at MITS Gwalior. I like race
              conditions, honest benchmarks, and software people quietly depend on.
            </p>

            <div className="hero__cta fade-up" style={{ '--d': 4 }}>
              <a href="#work" className="btn btn--solid">
                See the work <ArrowDown size={16} />
              </a>
              <ResumeMenu variant="ghost" />
              <div className="hero__social">
                <a href={PROFILE.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <Github size={18} />
                </a>
                <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </div>

          <aside className="now spot fade-up" style={{ '--d': 3 }} aria-label="What I'm doing now">
            <div className="now__head mono">
              <span>/now</span>
              <span>Updated Dec 2026</span>
            </div>
            <ul>
              {NOW.map(item => (
                <li key={item.k}>
                  <span className="mono now__k">{item.k}</span>
                  <span>
                    <strong>{item.v}</strong>
                    <small>{item.s}</small>
                  </span>
                </li>
              ))}
            </ul>
            <a className="now__foot mono" href="#experience">
              Full timeline <ArrowUpRight size={14} />
            </a>
          </aside>
        </div>

        <dl className="metrics">
          {HERO_METRICS.map((m, i) => (
            <div key={m.label} className="metric fade-up" style={{ '--d': 5 + i * 0.5 }}>
              <dt className="mono">{m.label}</dt>
              <dd>
                <strong>{m.value}</strong>
                <span>{m.detail}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
