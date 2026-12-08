const STACK = [
  'Node.js',
  'FastAPI',
  'React',
  'Redis',
  'MongoDB',
  'Socket.io',
  'Docker',
  'LLM pipelines',
  'RAG',
  'AES-256-GCM',
  'scikit-learn',
  'GitHub Actions',
];

export default function Marquee() {
  // Two identical copies so the -50% loop is seamless; the second is hidden from screen readers.
  return (
    <div className="marquee" aria-label="Tech I work with">
      <div className="marquee__track">
        {[0, 1].flatMap(copy =>
          STACK.map(t => (
            <span key={`${copy}-${t}`} aria-hidden={copy === 1 || undefined}>
              {t}
            </span>
          ))
        )}
      </div>
    </div>
  );
}
