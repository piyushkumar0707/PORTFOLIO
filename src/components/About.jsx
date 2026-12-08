import { ArrowUpRight } from 'lucide-react';
import { PROFILE, SKILL_GROUPS } from '../data/portfolioData';
import SectionHead from './SectionHead';
import NowCard from './NowCard';

const PROFILES = [
  { label: 'LeetCode', href: PROFILE.links.leetcode },
  { label: 'GeeksforGeeks', href: PROFILE.links.gfg },
  { label: 'Code360', href: PROFILE.links.codingNinjas },
  { label: 'Codolio', href: PROFILE.links.codolio },
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <SectionHead
          n="04"
          kicker="About"
          title={
            <>
              Curious about how things <em>connect</em> — and why they break.
            </>
          }
        />

        <div className="about">
          <div className="about__text" data-reveal>
            <p className="about__big">
              I started with C++ and data structures, fell for backend engineering through open source, and ended up
              building AI products that real students use every day.
            </p>
            <p>
              My favourite problems sit where correctness meets scale: a counter that has to stay unique under 1,000
              concurrent writes, a model that’s accurate but mysteriously slow, an LLM that has to fit a résumé on
              exactly one A4 page without inventing a single fact.
            </p>
            <p>
              I profile before I optimise, write the regression test before I call it fixed, and try to leave every
              codebase a little easier for the next person.
            </p>

            <div className="edu">
              <p className="mono edu__k">Education</p>
              <h3>{PROFILE.education.degree}</h3>
              <p>{PROFILE.education.institution}</p>
              <p className="mono edu__meta">
                <span>{PROFILE.education.period}</span>
                <span>CGPA {PROFILE.education.cgpa}</span>
              </p>
            </div>

            <div className="coding-profiles">
              <p className="mono edu__k">Problem solving · 630+ solved</p>
              <div>
                {PROFILES.map(p => (
                  <a key={p.label} href={p.href} target="_blank" rel="noreferrer">
                    {p.label} <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="about__side">
            <NowCard />
            <div className="toolkit" data-reveal>
              <p className="mono toolkit__k">Toolkit</p>
              {SKILL_GROUPS.map(g => (
                <div className="toolkit__group" key={g.title}>
                  <h4>{g.title}</h4>
                  <ul className="chips">
                    {g.items.map(i => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
