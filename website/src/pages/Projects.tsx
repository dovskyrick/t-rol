import { useSite } from '../lib/content';
import SectionHead from '../components/SectionHead';
import ProjectMedia from '../components/ProjectMedia';
import Paragraphs from '../components/Paragraphs';

export default function Projects() {
  const projects = useSite('projects').filter(p => p.published);
  return (
    <section className="section page-top">
      <div className="wrap">
        <SectionHead label="Projects" title="In-house projects." />
        <p className="lead narrow">Systems we design and build ourselves to develop and demonstrate our methods.</p>
        {projects.map(p => (
          <article key={p.id} className="project split">
            <div>
              <h2>{p.name}</h2>
              <p className="lead">{p.tagline}</p>
              {p.status && <p><span className="tag">{p.status}</span></p>}
              <Paragraphs text={p.body} />
            </div>
            <ProjectMedia project={p} />
          </article>
        ))}
      </div>
    </section>
  );
}
