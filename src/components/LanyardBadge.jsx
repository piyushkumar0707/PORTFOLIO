import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

/*
  A hanging ID badge on a lanyard.
  The strap is a Verlet rope (a chain of points held at fixed distances); the badge hangs
  from its last point and turns to follow the last link. Visitors can grab and fling it.
  No physics library: about 100 lines of maths, drawn into an SVG path and a CSS transform.
*/

const N = 12; // rope points
const GRAVITY = 1500; // px/s²
const DT = 1 / 60;
const DAMPING = 0.986;
const CARD_WEIGHT = 0.35; // lower = heavier badge, the rope gives way before it does

export default function LanyardBadge() {
  const rigRef = useRef(null);
  const cardRef = useRef(null);
  const pathRef = useRef(null);
  const bandRef = useRef(null);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const rig = rigRef.current;
    const card = cardRef.current;
    const path = pathRef.current;
    const band = bandRef.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let pts = [];
    let cfg = null;
    let seg = 0;
    let angle = 0;
    let drag = null;
    let raf = 0;
    let t = 0;
    let visible = true;

    const setup = () => {
      const narrow = window.innerWidth < 1020;
      // On desktop the strap starts far above the column so it appears to hang from the top of the page.
      cfg = { ax: rig.clientWidth / 2, ay: narrow ? 0 : -300, len: narrow ? 120 : 400 };
      seg = cfg.len / (N - 1);
      pts = Array.from({ length: N }, (_, i) => {
        const x = cfg.ax;
        const y = cfg.ay + i * seg;
        return { x, y, px: x, py: y };
      });
      // start with a little sideways push so it swings in
      if (!reduce) pts[N - 1].px += 16;
    };

    const step = () => {
      t += DT;
      for (let i = 1; i < N; i++) {
        const p = pts[i];
        if (i === N - 1 && drag) continue;
        const vx = (p.x - p.px) * DAMPING;
        const vy = (p.y - p.py) * DAMPING;
        p.px = p.x;
        p.py = p.y;
        p.x += vx;
        p.y += vy + GRAVITY * DT * DT;
      }
      const end = pts[N - 1];
      if (drag) {
        end.px = end.x;
        end.py = end.y;
        // keep the target within reach of the rope
        let dx = drag.tx - cfg.ax;
        let dy = drag.ty - cfg.ay;
        const d = Math.hypot(dx, dy);
        const max = cfg.len * 0.985;
        if (d > max) {
          dx *= max / d;
          dy *= max / d;
        }
        end.x = cfg.ax + dx;
        end.y = cfg.ay + dy;
      } else {
        // a faint breeze so it never looks frozen
        end.x += Math.sin(t * 0.8) * 0.045;
      }

      for (let k = 0; k < 18; k++) {
        for (let i = 0; i < N - 1; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 0.0001;
          const diff = (d - seg) / d;
          const wa = i === 0 ? 0 : 1;
          const wb = i + 1 === N - 1 ? (drag ? 0 : CARD_WEIGHT) : 1;
          const sum = wa + wb;
          if (!sum) continue;
          a.x += dx * diff * (wa / sum);
          a.y += dy * diff * (wa / sum);
          b.x -= dx * diff * (wb / sum);
          b.y -= dy * diff * (wb / sum);
        }
      }
    };

    const render = () => {
      const a = pts[N - 2];
      const b = pts[N - 1];
      const target = (-Math.atan2(b.x - a.x, b.y - a.y) * 180) / Math.PI;
      angle += (target - angle) * 0.22;
      const w = card.offsetWidth;
      card.style.transform = `translate3d(${b.x - w / 2}px, ${b.y}px, 0) rotate(${angle}deg)`;
      card.style.setProperty('--tilt', angle.toFixed(2));

      let d = `M ${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < N - 1; i++) {
        const mx = (pts[i].x + pts[i + 1].x) / 2;
        const my = (pts[i].y + pts[i + 1].y) / 2;
        d += ` Q ${pts[i].x} ${pts[i].y} ${mx} ${my}`;
      }
      d += ` L ${b.x} ${b.y}`;
      path.setAttribute('d', d);
      band.setAttribute('d', d);
    };

    const loop = () => {
      step();
      render();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!raf && visible && !document.hidden && !reduce) raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    setup();
    render();
    start();

    // pointer: grab and fling
    const toLocal = e => {
      const r = rig.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onDown = e => {
      if (reduce) return;
      e.preventDefault();
      const p = toLocal(e);
      const end = pts[N - 1];
      drag = { ox: p.x - end.x, oy: p.y - end.y, tx: end.x, ty: end.y };
      card.setPointerCapture?.(e.pointerId);
      card.classList.add('is-dragging');
      setTouched(true);
      start();
    };
    const onMove = e => {
      if (!drag) return;
      const p = toLocal(e);
      drag.tx = p.x - drag.ox;
      drag.ty = p.y - drag.oy;
    };
    const onUp = () => {
      if (!drag) return;
      drag = null;
      card.classList.remove('is-dragging');
    };
    card.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);

    // pause when off-screen or the tab is hidden
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      visible ? start() : stop();
    });
    io.observe(rig);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);

    let lastW = window.innerWidth;
    const ro = new ResizeObserver(() => {
      if (Math.abs(window.innerWidth - lastW) < 2 && cfg) {
        cfg.ax = rig.clientWidth / 2;
        pts[0].x = pts[0].px = cfg.ax;
        return;
      }
      lastW = window.innerWidth;
      setup();
      render();
    });
    ro.observe(rig);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      card.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, []);

  const strapText = ' PIYUSH KUMAR SINGH ✦ ENGINEER ✦ 2026 ✦'.repeat(4);

  return (
    <div className="lanyard" ref={rigRef}>
      <svg className="lanyard__strap" aria-hidden="true">
        <path id="strap-path" ref={pathRef} className="lanyard__edge" />
        <path ref={bandRef} className="lanyard__band" />
        <text className="lanyard__text" dy="3.5">
          <textPath href="#strap-path" startOffset="6">
            {strapText}
          </textPath>
        </text>
      </svg>

      <div className="badge" ref={cardRef} role="img" aria-label={`ID badge: ${PROFILE.name}, AI Development Trainee at Kommonify Ventures`}>
        <span className="badge__clip" aria-hidden="true">
          <i />
        </span>
        <div className="badge__card">
          <div className="badge__band">
            <span className="badge__slot" />
            <span className="badge__pass">Engineer pass</span>
            <span className="badge__live">
              <i /> Active
            </span>
          </div>
          <div className="badge__photo">
            <img src="/piyush.webp" alt="" width="560" height="700" draggable="false" />
          </div>
          <div className="badge__info">
            <p className="badge__name">
              Piyush
              <br />
              Kumar Singh
            </p>
            <p className="badge__role">
              AI Development Trainee
              <span>Kommonify Ventures</span>
            </p>
            <div className="badge__meta">
              <span>
                <small>ID</small>PKS-027
              </span>
              <span>
                <small>Class</small>2027
              </span>
              <span>
                <small>Base</small>Gwalior
              </span>
            </div>
            <div className="badge__code">
              <i className="badge__bars" />
              <span>piyush-singh.dev</span>
            </div>
          </div>
          <span className="badge__shine" aria-hidden="true" />
        </div>
      </div>

      <p className={`lanyard__hint ${touched ? 'is-gone' : ''}`} aria-hidden="true">
        ↖ grab the badge
      </p>
    </div>
  );
}
