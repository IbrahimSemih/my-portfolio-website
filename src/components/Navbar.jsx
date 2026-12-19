import { useEffect, useState } from 'react';
import { observeActiveSection } from '../hooks/useReveal';
import './Navbar.css';

const links = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => observeActiveSection(['top', ...links.map((l) => l.id)], setActive), []);

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#top" className="navbar-logo" aria-label="İbrahim Semih Bakır — back to top">
          isb<span className="accent">.</span>
        </a>
        <nav className="navbar-links mono" aria-label="Main">
          {links.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
              <span className="link-grow">{label}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
