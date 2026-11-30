import { useState } from 'react';
import type { Page } from '../lib/route';
import Logo from './Logo';

const LINKS: [Page, string][] = [
  ['solutions', 'Solutions'],
  ['projects', 'Projects'],
  ['roadmap', 'Roadmap'],
  ['about', 'About'],
];

export default function Nav({ page }: { page: Page }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a href="#home" className="nav-home" onClick={() => setOpen(false)}><Logo /></a>
        <button className="nav-toggle" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(o => !o)}>
          <span /><span />
        </button>
        <nav className={open ? 'open' : ''}>
          {LINKS.map(([p, label]) => (
            <a key={p} href={`#${p}`} className={page === p ? 'active' : ''} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a href="#contact" className="btn small" onClick={() => setOpen(false)}>Contact</a>
        </nav>
      </div>
    </header>
  );
}
