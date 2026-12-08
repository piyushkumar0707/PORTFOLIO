import { useState } from 'react';
import { ArrowUpRight, Github, Plus } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { useInView, useRevealAll } from '../hooks';
import SectionHead from './SectionHead';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'backend', label: 'Backend' },
  { id: 'fullstack', label: 'Full-stack' },
  { id: 'ai', label: 'AI / ML' },
];

function Bench({ item }) {
  const [ref, inView] = useInView({ threshold: 0.5 });
  const max = Math.max(item.before, item.after);
  const pct = v => `${Math.max(4, (v / max) * 100)}%`;
  return (
    <div className={`bench ${inView ? 'is-in' : ''}`} ref={ref}>
      <div className="bench__top">
        <span className="mono">{item.label}</span>
        <strong className="bench__delta">{item.delta}</strong>
      </div>
      <div className="bench__row">
        <span className="mono">Before</span>
        <div className="bench__track">
          <div className="bench__bar bench__bar--before" style={{ '--w': pct(item.before) }} />
        </div>
        <span className="mono bench__val">
          {item.before} {item.unit}
        </span>
      </div>
      <div className="bench__row">
        <span className="mono">After</span>
        <div className="bench__track">
          <div className="bench__bar bench__bar--after" style={{ '--w': pct(item.after) }} />
        </div>
        <span className="mono bench__val">
          {item.after} {item.unit}
        </span>
      </div>
      <p className="bench__note mono">{item.higher ? 'Higher is better' : 'Lower is better'}</p>
    </div>
  );
}

function CaseStudy({ project, index }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="case spot" data-reveal>
      <header className="case__head">
        <span className="mono case__idx">{String(index + 1).padStart(2, '0')}</span>
        <div>
          <p className="mono case__sub">{project.subtitle}</p>
          <h3 className="case__title">{project.title}</h3>
        </div>
        <div className="case__links">
          <a className="btn btn--ghost btn--sm" href={project.live} target="_blank" rel="noreferrer">
            Live <ArrowUpRight size={14} />
          </a>
          <a className="icon-btn" href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}>
            <Github size={17} />
          </a>
        </div>
      </header>

      <div className="case__body">
        <div className="case__text">
          <p className="case__summary">{project.summary}</p>
          <ul className="chips">
            {project.tech.map(t => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        <div className="case__data">
          {project.bench?.map(b => (
            <Bench key={b.label} item={b} />
          ))}
          <dl className="case__metrics">
            {project.metrics.map(m => (
              <div key={m.label}>
                <dt>{m.value}</dt>
                <dd>{m.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className={`notes ${open ? 'notes--open' : ''}`}>
        <button className="notes__toggle" onClick={() => setOpen(o => !o)} aria-expanded={open}>
          <Plus size={16} />
          <span>{open ? 'Hide' : 'Read'} the engineering notes</span>
        </button>
        <div className="notes__panel">
          <div className="notes__inner">
            <div>
              <h4 className="mono">What I built</h4>
              <ul className="notes__list">
                {project.highlights.map(h => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
            {project.architecture && (
              <div>
                <h4 className="mono">Key decisions</h4>
                <div className="decisions">
                  {project.architecture.decisions.map(d => (
                    <div key={d.area} className="decision">
                      <strong>{d.area}</strong>
                      <p>{d.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function SmallProject({ project, index }) {
  return (
    <article className="mini spot" data-reveal>
      <div className="mini__top">
        <span className="mono">{String(index + 1).padStart(2, '0')}</span>
        <div className="mini__links">
          <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}>
            <Github size={16} />
          </a>
          <a href={project.live} target="_blank" rel="noreferrer" aria-label={`${project.title} live`}>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
      <h3>{project.title}</h3>
      <p className="mono mini__sub">{project.subtitle}</p>
      <p>{project.summary}</p>
      <ul className="mini__tags">
        {project.metrics.map(m => (
          <li key={m.label} title={m.label}>
            {m.value}
          </li>
        ))}
      </ul>
      <ul className="chips chips--quiet">
        {project.tech.slice(0, 5).map(t => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </article>
  );
}

export default function Work() {
  const [filter, setFilter] = useState('all');
  useRevealAll();
  const visible = PROJECTS.filter(p => filter === 'all' || p.tracks.includes(filter));
  const featured = visible.filter(p => p.featured);
  const rest = visible.filter(p => !p.featured);
  const idx = p => PROJECTS.findIndex(x => x.id === p.id);

  return (
    <section className="section" id="work">
      <div className="wrap">
        <SectionHead
          n="01"
          kicker="Selected work"
          title={
            <>
              Systems I’ve built, <em>measured</em>, and made faster.
            </>
          }
          aside={
            <div className="filters" role="tablist" aria-label="Filter projects">
              {FILTERS.map(f => (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={filter === f.id}
                  className={filter === f.id ? 'is-active' : ''}
                  onClick={() => setFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          }
        />

        <div className="cases">
          {featured.map(p => (
            <CaseStudy key={p.id} project={p} index={idx(p)} />
          ))}
        </div>

        {rest.length > 0 && (
          <div className="minis">
            {rest.map(p => (
              <SmallProject key={p.id} project={p} index={idx(p)} />
            ))}
          </div>
        )}

        <a className="more-link mono" href="https://github.com/piyushkumar0707" target="_blank" rel="noreferrer">
          More on GitHub <ArrowUpRight size={14} />
        </a>
      </div>
    </section>
  );
}
