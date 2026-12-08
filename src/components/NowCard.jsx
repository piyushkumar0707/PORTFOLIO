import { ArrowUpRight } from 'lucide-react';

const NOW = [
  { k: 'Role', v: 'AI Development Trainee', s: 'Kommonify Ventures' },
  { k: 'Shipping', v: 'AI résumé builder', s: 'Live across partner colleges' },
  { k: 'Exploring', v: 'Voice-first assessments', s: 'CEFR English lab · Versant-style tests' },
  { k: 'Next', v: 'SDE & AI engineering roles', s: 'Graduating 2027' },
];

export default function NowCard() {
  return (
    <aside className="now spot" data-reveal aria-label="What I'm doing now">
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
  );
}
