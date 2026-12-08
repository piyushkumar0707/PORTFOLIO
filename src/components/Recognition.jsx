import { ArrowUpRight } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolioData';
import SectionHead from './SectionHead';

export default function Recognition() {
  return (
    <section className="section section--alt" id="recognition">
      <div className="wrap">
        <SectionHead
          n="04"
          kicker="Recognition"
          title={
            <>
              A few milestones <em>along the way.</em>
            </>
          }
        />

        <ul className="awards">
          {ACHIEVEMENTS.map(a => (
            <li key={a.title} className="award" data-reveal>
              <span className="award__badge">{a.badge}</span>
              <div>
                <h3>{a.title}</h3>
                <p>{a.detail}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="certs" data-reveal>
          <p className="mono certs__k">Certifications</p>
          <ul>
            {CERTIFICATIONS.map(c => {
              const inner = (
                <>
                  <span className="certs__title">{c.title}</span>
                  <span className="mono certs__meta">
                    {c.issuer} · {c.date}
                  </span>
                  {c.link && <ArrowUpRight size={15} className="certs__arrow" />}
                </>
              );
              return (
                <li key={c.title}>
                  {c.link ? (
                    <a href={c.link} target="_blank" rel="noreferrer">
                      {inner}
                    </a>
                  ) : (
                    <div>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
