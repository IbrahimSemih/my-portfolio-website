import { useEffect, useState } from 'react';
import { observeActiveSection } from '../hooks/useReveal';
import { LANGS, useLang } from '../i18n';
import './Navbar.css';

const links = [
  { id: 'work', label: { en: 'Work', tr: 'İşler' } },
  { id: 'about', label: { en: 'About', tr: 'Hakkımda' } },
  { id: 'contact', label: { en: 'Contact', tr: 'İletişim' } },
];

const langNames = { en: 'English', tr: 'Türkçe' };

function LangSwitch() {
  const { lang, setLang, t } = useLang();
  return (
    <div className="lang-switch mono" role="group" aria-label={t({ en: 'Language', tr: 'Dil' })}>
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={langNames[code]}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
        >
          {code}
        </button>
      ))}
    </div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(null);
  const { t } = useLang();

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
        <a href="#top" className="navbar-logo" aria-label={t({ en: 'İbrahim Semih Bakır — back to top', tr: 'İbrahim Semih Bakır — başa dön' })}>
          isb<span className="accent">.</span>
        </a>
        <div className="navbar-end">
          <nav className="navbar-links mono" aria-label={t({ en: 'Main', tr: 'Ana menü' })}>
            {links.map(({ id, label }) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
                <span className="link-grow">{t(label)}</span>
              </a>
            ))}
          </nav>
          <LangSwitch />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
