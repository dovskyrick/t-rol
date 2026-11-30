import { useSite } from '../lib/content';
import SectionHead from '../components/SectionHead';

export default function Roadmap() {
  const phases = useSite('roadmap');
  return (
    <section className="section page-top">
      <div className="wrap">
        <SectionHead label="Roadmap" title="Where we are going." />
        <p className="lead narrow">A living document. Phases describe intent, not guarantees.</p>
        <ol className="timeline">
          {phases.map(p => (
            <li key={p.id} className={p.status ? `st-${p.status.replace(' ', '-')}` : 'st-none'}>
              <div className="timeline-head">
                <h3>{p.heading}</h3>
                {p.status && <span className="tag">{p.status}</span>}
              </div>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
