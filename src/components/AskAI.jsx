import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Sparkles, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const SUGGESTED = [
  'What is Piyush working on now?',
  'How did Travira get 2.2× faster?',
  'Explain MediQueue’s encryption',
  'Which résumé fits a backend role?',
];

function fallbackReply(query) {
  const q = query.toLowerCase();
  if (q.includes('kommonify') || q.includes('now') || q.includes('current')) {
    return 'At Kommonify Ventures (Sept 2026 – present) Piyush built the production AI résumé builder on Kommon School’s dashboard, used across partner colleges. He designed its one-page A4 pipeline — a lossless parser, a deterministic space planner, a single-call LLM writer that adds no new facts, and a client-side render-and-measure loop — and owns R&D for a voice-first CEFR English lab.';
  }
  if (q.includes('mediqueue') || q.includes('encrypt') || q.includes('aes') || q.includes('vault')) {
    return 'MediQueue’s Health-Vault uses AES-256-GCM envelope encryption: every file gets its own data key, wrapped by a master key, with record and file IDs bound as authenticated data so ciphertexts can’t be swapped. It’s verified by round-trip and tamper-rejection tests. The platform also has atomic queue counters (1,000/1,000 unique under concurrency) and indexed queries that are 93% faster.';
  }
  if (q.includes('travira') || q.includes('throughput') || q.includes('2.2') || q.includes('faster')) {
    return 'Profiling Travira’s FastAPI Random Forest service showed thread-pool overhead from n_jobs=-1 on single-row predictions. Switching to n_jobs=1 raised throughput 2.2× (22 → 49 req/s) and cut p95 latency 47% (549 → 289 ms), with identical outputs across 500 test inputs.';
  }
  if (q.includes('resume') || q.includes('résumé') || q.includes('backend') || q.includes('role')) {
    return 'There are three role-specific résumés: Full-Stack, Backend and AI / LLM. For a backend role, use the Backend résumé — it covers distributed APIs, Redis locks, atomic concurrency and CI/CD. You can download any of them from the “Résumé” button at the top of the page.';
  }
  return `Piyush is a backend, full-stack and AI engineer — currently an AI Development Trainee at Kommonify Ventures, previously an LLM post-training intern at Ethara AI, and a GSSoC 2025 top-1% contributor. You can reach him at ${PROFILE.email}.`;
}

export default function AskAI({ open, setOpen }) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hi! Ask me anything about Piyush — his projects, the benchmarks behind them, or which résumé fits your role.',
    },
  ]);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, loading]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
    const onKey = e => e.key === 'Escape' && setOpen(false);
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  const send = async text => {
    const trimmed = (text ?? input).trim();
    if (!trimmed || loading) return;
    const next = [...messages, { role: 'user', content: trimmed }];
    setMessages(next);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.slice(-10) }),
      });
      if (!res.ok) throw new Error('unavailable');
      const data = await res.json();
      if (!data.reply) throw new Error('empty');
      setMessages(m => [...m, { role: 'assistant', content: data.reply }]);
    } catch {
      setMessages(m => [...m, { role: 'assistant', content: fallbackReply(trimmed) }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        className={`ask-fab ${open ? 'is-hidden' : ''}`}
        onClick={() => setOpen(true)}
        aria-label="Ask AI about Piyush"
      >
        <Sparkles size={16} /> Ask about me
      </button>

      <div className={`ask ${open ? 'is-open' : ''}`} role="dialog" aria-label="Ask about Piyush" aria-hidden={!open}>
        <div className="ask__head">
          <span>
            <Sparkles size={15} /> Ask about Piyush
          </span>
          <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close chat">
            <X size={16} />
          </button>
        </div>

        <div className="ask__log">
          {messages.map((m, i) => (
            <div key={i} className={`msg msg--${m.role}`}>
              {m.content}
            </div>
          ))}
          {loading && (
            <div className="msg msg--assistant msg--typing" aria-label="Thinking">
              <i />
              <i />
              <i />
            </div>
          )}
          <div ref={endRef} />
        </div>

        {messages.length < 3 && (
          <div className="ask__suggest">
            {SUGGESTED.map(q => (
              <button key={q} onClick={() => send(q)}>
                {q}
              </button>
            ))}
          </div>
        )}

        <form
          className="ask__form"
          onSubmit={e => {
            e.preventDefault();
            send();
          }}
        >
          <input
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Ask a question…"
            tabIndex={open ? 0 : -1}
          />
          <button type="submit" disabled={loading || !input.trim()} aria-label="Send" tabIndex={open ? 0 : -1}>
            <ArrowUp size={16} />
          </button>
        </form>
        <p className="ask__foot mono">AI answers can be imperfect — the résumé is the source of truth.</p>
      </div>
    </>
  );
}
