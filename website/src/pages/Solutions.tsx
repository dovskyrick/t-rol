import { useSite } from '../lib/content';
import SectionHead from '../components/SectionHead';
import { CtaBand } from './Home';

export default function Solutions() {
  const solutions = useSite('solutions');
  return (
    <>
      <section className="section page-top">
        <div className="wrap">
          <SectionHead label="Solutions" title="Robot learning, end to end." />
          <p className="lead narrow">Each engagement is scoped individually and starts with a feasibility assessment. Services are available on request.</p>
          <div className="solution-list">
            {solutions.map((s, i) => (
              <article key={s.id} className="solution">
                <span className="mono accent">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.summary}</p>
                </div>
                <ul className="mono">{s.points.map(p => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
