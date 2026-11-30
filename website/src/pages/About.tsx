import { useSite } from '../lib/content';
import SectionHead from '../components/SectionHead';
import Paragraphs from '../components/Paragraphs';
import { CtaBand } from './Home';

export default function About() {
  const a = useSite('about');
  const facts: [string, string][] = [
    ['Name', 'T-RoL, Technologies of Robot Learning'],
    ...(a.founderName ? [[a.founderRole || 'Founder', a.founderName] as [string, string]] : []),
    ...(a.location ? [['Location', a.location] as [string, string]] : []),
    ['Focus', 'Learning-based robotic manipulation'],
  ];
  return (
    <>
      <section className="section page-top">
        <div className="wrap split top">
          <div>
            <SectionHead label="About" title="Engineering first." />
            <div className="prose"><Paragraphs text={a.body} /></div>
            {a.linkedin && <p><a className="link" href={a.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></p>}
          </div>
          <dl className="facts">
            {facts.map(([k, v]) => (<div key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>))}
            {a.legalNote && <div><dt className="mono">Status</dt><dd>{a.legalNote}</dd></div>}
          </dl>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
