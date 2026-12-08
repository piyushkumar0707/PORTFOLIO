import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Download, ExternalLink, Mail, Search, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function CommandPalette({ open, onClose, onAsk }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const inputRef = useRef(null);

  const go = id => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const link = url => () => window.open(url, '_blank', 'noopener');

  const items = useMemo(
    () => [
      { group: 'Go to', label: 'Work', icon: ArrowRight, run: go('work') },
      { group: 'Go to', label: 'GitHub activity', icon: ArrowRight, run: go('github') },
      { group: 'Go to', label: 'Experience', icon: ArrowRight, run: go('experience') },
      { group: 'Go to', label: 'About', icon: ArrowRight, run: go('about') },
      { group: 'Go to', label: 'Recognition', icon: ArrowRight, run: go('recognition') },
      { group: 'Go to', label: 'Certificates', icon: ArrowRight, run: go('certificates') },
      { group: 'Go to', label: 'Contact', icon: ArrowRight, run: go('contact') },
      ...PROFILE.resumes.map(r => ({
        group: 'Résumés',
        label: `${r.label} résumé`,
        icon: Download,
        run: link(r.url),
      })),
      { group: 'Actions', label: 'Ask AI about Piyush', icon: Sparkles, run: onAsk },
      { group: 'Actions', label: 'Email Piyush', icon: Mail, run: () => (window.location.href = `mailto:${PROFILE.email}`) },
      { group: 'Links', label: 'GitHub', icon: ExternalLink, run: link(PROFILE.links.github) },
      { group: 'Links', label: 'LinkedIn', icon: ExternalLink, run: link(PROFILE.links.linkedin) },
      { group: 'Links', label: 'LeetCode', icon: ExternalLink, run: link(PROFILE.links.leetcode) },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [onAsk]
  );

  const filtered = items.filter(i => i.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    if (open) {
      setQ('');
      setSel(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => setSel(0), [q]);

  if (!open) return null;

  const run = item => {
    onClose();
    setTimeout(item.run, 10);
  };

  const onKey = e => {
    if (e.key === 'Escape') onClose();
    else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSel(s => Math.min(s + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSel(s => Math.max(s - 1, 0));
    } else if (e.key === 'Enter' && filtered[sel]) run(filtered[sel]);
  };

  let lastGroup = null;
  return (
    <div className="cmdk" onMouseDown={onClose}>
      <div className="cmdk__box" role="dialog" aria-label="Command menu" onMouseDown={e => e.stopPropagation()} onKeyDown={onKey}>
        <div className="cmdk__search">
          <Search size={16} />
          <input autoFocus ref={inputRef} value={q} onChange={e => setQ(e.target.value)} placeholder="Jump to a section, grab a résumé…" />
          <kbd>esc</kbd>
        </div>
        <ul className="cmdk__list">
          {filtered.length === 0 && <li className="cmdk__empty">Nothing matches “{q}”.</li>}
          {filtered.map((item, i) => {
            const header = item.group !== lastGroup ? item.group : null;
            lastGroup = item.group;
            const Icon = item.icon;
            return (
              <li key={item.label}>
                {header && <p className="cmdk__group mono">{header}</p>}
                <button className={i === sel ? 'is-sel' : ''} onMouseEnter={() => setSel(i)} onClick={() => run(item)}>
                  <Icon size={15} />
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
