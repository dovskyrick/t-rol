// Line drawing of a 5-DOF desktop arm reaching for a target: the hero illustration.
export default function ArmMark({ className = '' }: { className?: string }) {
  return (
    <svg className={`arm ${className}`} viewBox="0 0 420 380" role="img" aria-label="Robot arm schematic">
      <defs>
        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="var(--line)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="420" height="380" fill="url(#grid)" />
      <line x1="20" y1="320" x2="400" y2="320" stroke="var(--fg)" strokeWidth="2" />
      {/* trajectory */}
      <path className="arm-path" d="M338 156 C 380 190, 370 250, 330 290" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="6 6" />
      <rect className="arm-target" x="318" y="290" width="24" height="30" fill="var(--accent)" />
      {/* base */}
      <rect x="140" y="296" width="100" height="24" fill="var(--fg)" />
      <rect x="168" y="272" width="44" height="26" fill="var(--fg)" />
      <g className="arm-links" stroke="var(--fg)" strokeLinecap="round" fill="none">
        <line x1="190" y1="272" x2="140" y2="150" strokeWidth="18" />
        <line x1="140" y1="150" x2="290" y2="104" strokeWidth="14" />
        <line x1="290" y1="104" x2="330" y2="140" strokeWidth="10" />
      </g>
      {/* gripper */}
      <g stroke="var(--fg)" strokeWidth="6" strokeLinecap="round">
        <line x1="330" y1="140" x2="350" y2="150" />
        <line x1="330" y1="140" x2="328" y2="164" />
      </g>
      {[[190, 272, 13], [140, 150, 12], [290, 104, 10], [330, 140, 8]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="var(--bg)" stroke="var(--fg)" strokeWidth="4" />
      ))}
      <g className="mono" fontSize="12" fill="var(--muted)">
        <text x="208" y="262">J1</text>
        <text x="104" y="140">J2</text>
        <text x="286" y="86">J3</text>
        <text x="352" y="132">J4</text>
        <text x="358" y="232" textAnchor="end" fill="var(--accent)">π(a | o)</text>
        <text x="24" y="40">T-RoL / MANIPULATION</text>
        <text x="24" y="58">obs → policy → action</text>
      </g>
    </svg>
  );
}
