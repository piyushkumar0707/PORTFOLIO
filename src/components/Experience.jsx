import { EXPERIENCES } from '../data/portfolioData';
import SectionHead from './SectionHead';

export default function Experience() {
  return (
    <section className="section section--alt" id="experience">
      <div className="wrap">
        <SectionHead
          n="03"
          kicker="Experience"
          title={
            <>
              Learning by <em>shipping</em> to real users.
            </>
          }
        />
        <ol className="timeline">
          {EXPERIENCES.map((e, i) => (
            <li key={e.id} className="job" data-reveal>
              <div className="job__when mono">
                {i === 0 && <i className="pulse" />}
                {e.period}
              </div>
              <div className="job__main">
                <div className="job__head">
                  <h3>
                    {e.role} <span className="job__at">at {e.company}</span>
                  </h3>
                  <span className="tag">{e.badge}</span>
                </div>
                <p className="job__summary">{e.summary}</p>
                <ul className="job__bullets">
                  {e.bullets.map(b => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <ul className="chips chips--quiet">
                  {e.skills.map(s => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
