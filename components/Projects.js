import Reveal from './Reveal';
import SectionHead from './SectionHead';
import Icon from './Icon';
import { projects } from '@/data/portfolio';

function ProjectCard({ project }) {
  const { title, status, role, description, stack, repo, theme, icon, accent } = project;
  return (
    <article className={`project-row theme-${theme}`} style={{ '--card-accent': accent }}>
      <div className="pc-top">
        <h3 className="pc-title decode-target">{title}</h3>
        <div className="pc-top-right">
          <span className="pc-icon" aria-hidden="true"><Icon name={icon} /></span>
          <div className="pc-status">{status}</div>
        </div>
      </div>
      <div className="pc-role">{role}</div>
      <p className="pc-desc">{description}</p>
      <div className="pc-stack">{stack.join(' · ')}</div>
      {repo && (
        <a className="pc-link" href={repo} target="_blank" rel="noopener noreferrer">
          View repository <span className="arrow">→</span>
        </a>
      )}
    </article>
  );
}

export default function Projects() {
  return (
    <Reveal id="projects">
      <SectionHead label="Selected Work" title="Projects" decode />
      <div className="projects">
        {projects.map((p) => <ProjectCard key={p.title} project={p} />)}
      </div>
    </Reveal>
  );
}
