import { useSite } from '../lib/content';
import Logo from './Logo';

export default function Footer() {
  const about = useSite('about');
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div>
          <Logo />
          <p className="muted">Technologies of Robot Learning</p>
        </div>
        <nav className="footer-links">
          <a href="#solutions">Solutions</a>
          <a href="#projects">Projects</a>
          <a href="#roadmap">Roadmap</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="#privacy">Privacy</a>
        </nav>
      </div>
      <div className="wrap footer-base mono">
        <span>© {new Date().getFullYear()} T-RoL</span>
        {about.legalNote && <span>{about.legalNote}</span>}
      </div>
    </footer>
  );
}
