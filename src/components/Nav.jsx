import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useActiveSection } from '../hooks';
import ResumeMenu from './ResumeMenu';

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export default function Nav({ theme, onToggleTheme, onOpenPalette }) {
  const active = useActiveSection(LINKS.map(l => l.id));
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="nav__inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)} aria-label="Piyush Kumar Singh, home">
          <span className="brand__mark">p<i /></span>
          <span className="brand__name">Piyush Kumar Singh</span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {LINKS.map(l => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={active === l.id ? 'is-active' : ''}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <button className="kbd-btn" onClick={onOpenPalette} aria-label="Open command menu">
            <kbd>{isMac ? '⌘' : 'Ctrl'}</kbd>
            <kbd>K</kbd>
          </button>
          <button className="icon-btn" onClick={onToggleTheme} aria-label="Toggle colour theme">
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <ResumeMenu className="nav__resume" label="Résumé" />
          <button className="icon-btn nav__burger" onClick={() => setOpen(o => !o)} aria-label="Toggle menu">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
