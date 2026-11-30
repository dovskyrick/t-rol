import { useSite } from '../lib/content';
import ArmMark from '../components/ArmMark';
import SectionHead from '../components/SectionHead';
import ProjectMedia from '../components/ProjectMedia';

export default function Home() {
  const home = useSite('home');
  const solutions = useSite('solutions');
  const flagship = useSite('projects').find(p => p.published);
  const steps = home.approach.map(l => { const [t, ...rest] = l.split('|'); return { title: t.trim(), text: rest.join('|').trim() }; });

  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-text">
            <p className="eyebrow mono"><span className="accent">T-RoL</span> / Technologies of Robot Learning</p>
            <h1>{home.headline}</h1>
            <p className="lead">{home.intro}</p>
            <div className="actions">
              <a className="btn" href="#contact">Discuss a project</a>
              <a className="btn ghost" href="#solutions">Our solutions</a>
            </div>
          </div>
          <ArmMark className="hero-art" />
        </div>
      </section>

      <div className="strip mono">
        <div className="wrap strip-inner">
          {home.capabilities.map(c => <span key={c}>{c}</span>)}
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <SectionHead index="01" label="Solutions" title="From demonstration to deployment." />
          <div className="grid cards">
            {solutions.map((s, i) => (
              <a key={s.id} className="card" href="#solutions">
                <span className="mono muted">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {flagship && (
        <section className="section alt">
          <div className="wrap split">
            <div>
              <SectionHead index="02" label="Flagship project" title={flagship.name} />
              <p className="lead">{flagship.tagline}</p>
              <p><span className="tag">{flagship.status}</span></p>
              <a className="btn ghost" href="#projects">Read more</a>
            </div>
            <ProjectMedia project={flagship} />
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <SectionHead index="03" label="How we work" title="Small scope. Clear criteria. Real hardware." />
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={i}>
                <span className="mono accent">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p className="muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

export function CtaBand() {
  return (
    <section className="cta">
      <div className="wrap cta-inner">
        <h2>Have a manipulation task in mind?</h2>
        <a className="btn invert" href="#contact">Get in touch</a>
      </div>
    </section>
  );
}
