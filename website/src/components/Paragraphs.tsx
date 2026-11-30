export default function Paragraphs({ text }: { text: string }) {
  return <>{text.split(/\n\s*\n/).map((p, i) => p.trim() && <p key={i}>{p.trim()}</p>)}</>;
}
