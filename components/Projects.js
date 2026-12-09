import SectionHead from './SectionHead';
import Icon from './Icon';
import { projects } from '@/data/portfolio';

function Chips({ items }) {
  return <ul className="chips" aria-label="Tech stack">{items.map((s) => <li key={s}>{s}</li>)}</ul>;
}

function RepoLink({ repo }) {
  if (!repo) return <span className="private-note">Private repository</span>;
  return (
    <a className="repo-link" href={repo} target="_blank" rel="noopener noreferrer">
      View repository<Icon name="arrow" />
    </a>
  );
}

function LeadProject({ p }) {
  return (
    <article className="lead chamfer">
      <header className="lead-head">
        <span className="lead-icon"><Icon name={p.icon} /></span>
        <div>
          <h3 className="lead-title">{p.title}</h3>
          <p className="lead-sub">{p.tagline}</p>
        </div>
      </header>
      <div className="lead-body">
        <p className="lead-role"><span className="lamp" aria-hidden="true" />{p.role} · {p.status}</p>
        <p className="lead-desc">{p.description}</p>
        <Chips items={p.stack} />
        <RepoLink repo={p.repo} />
      </div>
    </article>
  );
}

function PastProject({ p }) {
  return (
    <article className="log-item chamfer">
      <div>
        <h3 className="log-title">{p.title}</h3>
        <p className="log-meta">
          <span>{p.tagline}</span>
          <span className="status">{p.role} · {p.status}</span>
        </p>
      </div>
      <div>
        <p className="log-desc">{p.description}</p>
        <div className="log-foot">
          <Chips items={p.stack} />
          <RepoLink repo={p.repo} />
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const current = projects.filter((p) => p.current);
  const past = projects.filter((p) => !p.current);
  return (
    <>
      <section id="projects" className="section" aria-labelledby="h-current">
        <SectionHead id="h-current" title="What I'm building now" note="Active work, updated as it ships." />
        <div className="lead-grid">
          {current.map((p) => <LeadProject key={p.title} p={p} />)}
        </div>
      </section>
      <section className="section" aria-labelledby="h-past">
        <SectionHead id="h-past" title="Earlier projects" />
        <div className="log">
          {past.map((p) => <PastProject key={p.title} p={p} />)}
        </div>
      </section>
    </>
  );
}
