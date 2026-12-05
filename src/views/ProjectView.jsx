import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects, site } from '../data';

function ProjectIcon({ project }) {
  return project.icon
    ? <img className="project-icon project-icon-large" src={project.icon} alt={`${project.title} app icon`} width="64" height="64" loading="lazy" />
    : <span className="project-icon project-icon-large project-icon-fallback" role="img" aria-label={`${project.title} — ${site.copy.projectFallback}`}>{project.initial}</span>;
}

function ProjectField({ label, children }) {
  return <div className="project-field"><strong>{label}</strong><p>{children}</p></div>;
}

export default function ProjectView({ project, navigate }) {
  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  useEffect(() => {
    const focusHeading = window.setTimeout(() => document.querySelector('.view-project [data-view-heading]')?.focus({ preventScroll: true }), 0);
    return () => window.clearTimeout(focusHeading);
  }, []);

  return <section className="view view-project" aria-labelledby="view-heading">
    <div className="project-stub-panel" style={{ backgroundColor: project.color, color: project.onColor }}>
      <div className="project-topline">
        <a className="back-link" href="#/" onClick={(event) => { event.preventDefault(); navigate({ type: 'home' }); }}><ArrowLeft size={18} /> {site.copy.allProjects}</a>
        <div className="project-neighbours">
          <a href={`#/${previous.slug}`} onClick={(event) => { event.preventDefault(); navigate({ type: 'project', slug: previous.slug }); }}><ArrowLeft size={16} /> {previous.title}</a>
          <a href={`#/${next.slug}`} onClick={(event) => { event.preventDefault(); navigate({ type: 'project', slug: next.slug }); }}>{next.title} <ArrowRight size={16} /></a>
        </div>
      </div>
      <div className="project-stub-grid">
        <div className="project-stub-copy">
          <ProjectIcon project={project} />
          <p className="project-context">{project.context}</p>
          <h1 id="view-heading" data-view-heading tabIndex="-1">{project.title}</h1>
          <p className="project-lede">{project.oneLiner}</p>
          <div className="chip-row">{project.stack.map((tech) => <span className="chip" key={tech}>{tech}</span>)}</div>
          <div className="project-links">
            {project.links.github && <a className="text-link" href={project.links.github} target="_blank" rel="noreferrer">{site.copy.github} <ArrowUpRight size={18} /></a>}
            {project.links.demo && <a className="text-link" href={project.links.demo} target="_blank" rel="noreferrer">{site.copy.seeWork} <ArrowUpRight size={18} /></a>}
          </div>
        </div>
        <div className="project-stub-proof" aria-label={site.copy.projectFallback}>
          <span>{project.initial}</span>
          <p>{site.copy.projectFallback}</p>
        </div>
      </div>
      <div className="project-stub-details">
        <ProjectField label={site.copy.problem}>{project.problem}</ProjectField>
        <ProjectField label={site.copy.purpose}>{project.purpose}</ProjectField>
        <ProjectField label={site.copy.solution}>{project.solution}</ProjectField>
      </div>
    </div>
  </section>;
}
