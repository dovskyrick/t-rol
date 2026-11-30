export default function SectionHead({ index, label, title }: { index?: string; label: string; title?: string }) {
  return (
    <div className="section-head">
      <p className="eyebrow mono">{index && <span className="accent">{index}</span>}{index && ' / '}{label}</p>
      {title && <h2>{title}</h2>}
    </div>
  );
}
