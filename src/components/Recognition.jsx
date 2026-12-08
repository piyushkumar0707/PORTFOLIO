import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, BadgeCheck, ExternalLink, Maximize2, X } from 'lucide-react';
import { ACHIEVEMENTS, CERT_CATEGORIES, CERT_GALLERY } from '../data/portfolioData';
import { useRevealAll } from '../hooks';
import SectionHead from './SectionHead';

function Lightbox({ items, index, onClose, onStep }) {
  const item = items[index];

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, onStep]);

  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.title} onClick={onClose}>
      <div className="lightbox__bar" onClick={e => e.stopPropagation()}>
        <div>
          <h3>{item.title}</h3>
          <p>
            {item.issuer}
            {item.date && ` · ${item.date}`}
          </p>
        </div>
        <div className="lightbox__actions">
          {item.link && (
            <a className="btn btn--ghost btn--sm" href={item.link} target="_blank" rel="noreferrer">
              <BadgeCheck size={15} /> Verify
            </a>
          )}
          <a className="btn btn--ghost btn--sm hide-sm" href={`/certs/${item.id}.webp`} target="_blank" rel="noreferrer">
            Full size <ExternalLink size={14} />
          </a>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
      </div>
      <div className="lightbox__stage">
        <img key={item.id} src={`/certs/${item.id}.webp`} alt={`${item.title} — ${item.issuer}`} onClick={e => e.stopPropagation()} />
        {items.length > 1 && (
          <>
            <button
              className="lightbox__nav lightbox__nav--prev"
              aria-label="Previous certificate"
              onClick={e => {
                e.stopPropagation();
                onStep(-1);
              }}
            >
              <ArrowLeft size={18} />
            </button>
            <button
              className="lightbox__nav lightbox__nav--next"
              aria-label="Next certificate"
              onClick={e => {
                e.stopPropagation();
                onStep(1);
              }}
            >
              <ArrowRight size={18} />
            </button>
          </>
        )}
      </div>
      <p className="lightbox__count">
        {index + 1} / {items.length} · Use ← → to browse
      </p>
    </div>,
    document.body
  );
}

export default function Recognition() {
  const [cat, setCat] = useState('All');
  const [open, setOpen] = useState(null);
  useRevealAll();

  const items = CERT_GALLERY.filter(c => cat === 'All' || c.category === cat);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(d => setOpen(i => (i + d + items.length) % items.length), [items.length]);

  return (
    <section className="section section--alt" id="recognition">
      <div className="wrap">
        <SectionHead
          n="05"
          kicker="Recognition"
          title={
            <>
              A few milestones <em>along the way.</em>
            </>
          }
        />

        <ul className="awards">
          {ACHIEVEMENTS.map(a => (
            <li key={a.title} className="award" data-reveal>
              <span className="award__badge">{a.badge}</span>
              <div>
                <h3>{a.title}</h3>
                <p>{a.detail}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="gallery-head" id="certificates" data-reveal>
          <h3>Certificates &amp; proof</h3>
          <span className="mono">{CERT_GALLERY.length} documents · click to view</span>
        </div>

        <div className="cert-filters" role="tablist" aria-label="Filter certificates">
          {CERT_CATEGORIES.map(c => (
            <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? 'is-active' : ''} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>

        <div className="gallery">
          {items.map((c, i) => (
            <button key={c.id} className="cert-card spot" onClick={() => setOpen(i)} aria-label={`View ${c.title}`} data-reveal>
              <span className="cert-card__img">
                <img src={`/certs/${c.id}-thumb.webp`} alt="" width={c.w} height={c.h} loading="lazy" decoding="async" />
                <span className="cert-card__zoom">
                  <Maximize2 size={15} />
                </span>
              </span>
              <span className="cert-card__body">
                <span className="cert-card__title">{c.title}</span>
                <span className="cert-card__meta">
                  <span>{c.issuer}</span>
                  {c.link ? <b>Verifiable</b> : <span>{c.date}</span>}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {open != null && items[open] && <Lightbox items={items} index={open} onClose={close} onStep={step} />}
    </section>
  );
}
