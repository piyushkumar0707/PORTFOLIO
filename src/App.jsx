import { useEffect, useState } from 'react';
import { useRevealAll, useTheme } from './hooks';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Work from './components/Work';
import Experience from './components/Experience';
import About from './components/About';
import Recognition from './components/Recognition';
import Contact from './components/Contact';
import AskAI from './components/AskAI';
import CommandPalette from './components/CommandPalette';

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  useRevealAll();

  useEffect(() => {
    const onKey = e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen(o => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav theme={theme} onToggleTheme={toggleTheme} onOpenPalette={() => setPaletteOpen(true)} />
      <main id="main">
        <Hero />
        <Work />
        <Experience />
        <About />
        <Recognition />
        <Contact />
      </main>
      <AskAI open={askOpen} setOpen={setAskOpen} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onToggleTheme={toggleTheme}
        onAsk={() => setAskOpen(true)}
      />
    </>
  );
}
