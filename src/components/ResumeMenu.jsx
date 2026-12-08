import { useEffect, useRef, useState } from 'react';
import { ArrowDownToLine, ChevronDown } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ResumeMenu({ label = 'Download résumé', className = '', variant = 'solid' }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = e => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = e => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className={`resume-menu ${className}`} ref={ref}>
      <button
        className={`btn btn--${variant}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen(o => !o)}
      >
        {label} <ChevronDown size={15} className={open ? 'rot' : ''} />
      </button>
      {open && (
        <div className="resume-menu__pop" role="menu">
          <p className="resume-menu__hint">Pick the version for your role</p>
          {PROFILE.resumes.map(r => (
            <a
              key={r.id}
              role="menuitem"
              href={r.url}
              download={r.fileName}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
            >
              <span>
                <strong>{r.label}</strong>
                <small>{r.description}</small>
              </span>
              <ArrowDownToLine size={16} />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
