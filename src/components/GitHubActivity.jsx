import { useEffect, useState } from 'react';
import { ArrowUpRight, GitFork, Star } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

// Use the portfolio's own subtitle when a repo has no GitHub description.
const SUBTITLES = Object.fromEntries(
  PROJECTS.map(p => [p.github.split('/').pop().toLowerCase(), p.subtitle])
);
SUBTITLES.travira = SUBTITLES.travira || PROJECTS.find(p => p.id === 'travira')?.subtitle;
import { useInView, useRevealAll } from '../hooks';
import SectionHead from './SectionHead';

const USER = PROFILE.handle;
const LANG_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  'C++': '#f34b7d',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Kotlin: '#A97BFF',
  Java: '#b07219',
  'Jupyter Notebook': '#DA5B0B',
};

function timeAgo(iso) {
  const days = Math.floor((Date.now() - new Date(iso)) / 86400000);
  if (days < 1) return 'today';
  if (days < 30) return `${days}d ago`;
  if (days < 365) return `${Math.floor(days / 30)}mo ago`;
  return `${Math.floor(days / 365)}y ago`;
}

/** Fetches once per session; cached in sessionStorage to stay well under GitHub's rate limit. */
async function cachedJson(key, url) {
  try {
    const hit = sessionStorage.getItem(key);
    if (hit) return JSON.parse(hit);
  } catch {
    /* ignore */
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error(String(res.status));
  const data = await res.json();
  try {
    sessionStorage.setItem(key, JSON.stringify(data));
  } catch {
    /* ignore */
  }
  return data;
}

export default function GitHubActivity() {
  const [cal, setCal] = useState(null);
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState(null);
  const [failed, setFailed] = useState(false);
  const [ref, inView] = useInView({ threshold: 0.2 });
  useRevealAll();

  useEffect(() => {
    cachedJson('gh-cal', `https://github-contributions-api.jogruber.de/v4/${USER}?y=last`)
      .then(setCal)
      .catch(() => setFailed(true));
    cachedJson('gh-user', `https://api.github.com/users/${USER}`).then(setUser).catch(() => {});
    cachedJson('gh-repos', `https://api.github.com/users/${USER}/repos?sort=pushed&per_page=100`)
      .then(list =>
        setRepos(
          list
            .filter(r => !r.fork && r.name.toLowerCase() !== USER.toLowerCase())
            .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at))
            .slice(0, 6)
        )
      )
      .catch(() => setRepos([]));
  }, []);

  const days = cal?.contributions ?? [];
  // pad the front so the first column starts on Sunday, like GitHub's own graph
  const lead = days.length ? new Date(days[0].date).getDay() : 0;
  const total = cal?.total?.lastYear;
  const activeDays = days.filter(d => d.count > 0).length;
  const best = days.reduce((m, d) => Math.max(m, d.count), 0);

  return (
    <section className="section" id="github">
      <div className="wrap">
        <SectionHead
          n="02"
          kicker="GitHub activity"
          title={
            <>
              Shipping <em>every week</em>, in public.
            </>
          }
          aside={
            <a className="btn btn--ghost btn--sm" href={PROFILE.links.github} target="_blank" rel="noreferrer">
              @{USER} <ArrowUpRight size={14} />
            </a>
          }
        />

        <div className="gh">
          <div className={`gh__panel spot ${inView ? 'is-in' : ''}`} ref={ref}>
            <div className="gh__top">
              <p className="gh__big">
                {total != null ? total.toLocaleString('en-IN') : failed ? '1,000+' : '—'}
                <small>Contributions in the last 12 months</small>
              </p>
              <div className="gh__stats">
                <div>
                  <strong>{days.length ? activeDays : '—'}</strong>
                  <span>Active days</span>
                </div>
                <div>
                  <strong>{days.length ? best : '—'}</strong>
                  <span>Best day</span>
                </div>
                <div>
                  <strong>{user?.public_repos ?? '60+'}</strong>
                  <span>Public repos</span>
                </div>
                <div>
                  <strong>48+</strong>
                  <span>Merged OSS PRs</span>
                </div>
              </div>
            </div>

            {failed ? (
              <p className="mono" style={{ color: 'var(--ink-3)' }}>
                Couldn’t load the live graph right now —{' '}
                <a href={PROFILE.links.github} target="_blank" rel="noreferrer" style={{ color: 'var(--ink)' }}>
                  see it on GitHub ↗
                </a>
              </p>
            ) : (
              <div className="gh__scroll">
                <div className={`heat ${days.length ? '' : 'heat--skeleton'}`} role="img" aria-label={`${total ?? ''} GitHub contributions in the last year`}>
                  {days.length
                    ? [
                        ...Array.from({ length: lead }, (_, i) => <i key={`pad${i}`} style={{ visibility: 'hidden' }} />),
                        ...days.map((d, i) => (
                          <i
                            key={d.date}
                            data-l={d.level}
                            style={{ '--c': Math.floor((i + lead) / 7) }}
                            title={`${d.count} contribution${d.count === 1 ? '' : 's'} on ${new Date(d.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}`}
                          />
                        )),
                      ]
                    : Array.from({ length: 371 }, (_, i) => <i key={i} style={{ '--c': 0 }} />)}
                </div>
              </div>
            )}
            <div className="gh__legend mono">
              <span>Live from GitHub</span>
              <span>
                Less <i style={{ background: 'rgba(255,255,255,.05)' }} />
                <i style={{ background: 'rgba(255,90,31,.3)' }} />
                <i style={{ background: 'rgba(255,75,90,.55)' }} />
                <i style={{ background: 'rgba(255,61,127,.8)' }} />
                <i style={{ background: '#ff3d7f' }} /> More
              </span>
            </div>
          </div>

          {repos && repos.length > 0 && (
            <div className="repos">
              {repos.map(r => (
                <a key={r.id} className="repo spot" href={r.html_url} target="_blank" rel="noreferrer" data-reveal>
                  <span className="repo__name">
                    {r.name}
                    <ArrowUpRight size={16} />
                  </span>
                  <p>{r.description || SUBTITLES[r.name.toLowerCase()] || `${r.language || 'Code'} project`}</p>
                  <span className="repo__meta">
                    {r.language && (
                      <span>
                        <i className="repo__dot" style={{ background: LANG_COLORS[r.language] || '#999' }} />
                        {r.language}
                      </span>
                    )}
                    <span>
                      <Star size={12} /> {r.stargazers_count}
                    </span>
                    {r.forks_count > 0 && (
                      <span>
                        <GitFork size={12} /> {r.forks_count}
                      </span>
                    )}
                    <span>{timeAgo(r.pushed_at)}</span>
                  </span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
