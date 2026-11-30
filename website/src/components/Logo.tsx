export default function Logo() {
  return (
    <span className="logo" aria-label="T-RoL">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <rect width="100" height="100" rx="18" fill="currentColor" />
        <path d="M26 30h48v12H56v36H44V42H26z" fill="var(--bg)" />
        <rect x="62" y="66" width="12" height="12" fill="var(--accent)" />
      </svg>
      <span>T-RoL</span>
    </span>
  );
}
