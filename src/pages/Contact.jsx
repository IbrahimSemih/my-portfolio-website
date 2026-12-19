import { useEffect, useRef, useState } from 'react';
import './Contact.css';

const EMAIL = 'ibrahimsemihbakr@gmail.com';

const socials = [
  { label: 'GitHub', url: 'https://github.com/IbrahimSemih' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/ibrahim-semih-bak%C4%B1r-928568236/' },
  { label: 'Instagram', url: 'https://www.instagram.com/i.semih35/' },
];

function CopyEmail() {
  const [status, setStatus] = useState('idle'); // idle | copied | failed
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus('idle'), 2200);
  };

  const label = status === 'copied' ? 'Copied ✓' : status === 'failed' ? 'Copy failed' : 'Copy';

  return (
    <>
      <button type="button" className={`copy-btn mono copy-btn--${status}`} onClick={copy}>
        {label}
        <span className="sr-only"> email address</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {status === 'copied' ? 'Email address copied to clipboard' : status === 'failed' ? 'Could not copy the email address' : ''}
      </span>
    </>
  );
}

function Contact() {
  return (
    <footer id="contact" className="contact" aria-labelledby="contact-title">
      <div className="container contact-inner">
        <h2 id="contact-title" className="mono contact-label" data-reveal>
          Got an idea?
        </h2>
        <a href={`mailto:${EMAIL}`} className="contact-big" data-reveal style={{ '--reveal-delay': '100ms' }}>
          Say hi{' '}
          <span className="contact-big-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
        <div className="contact-bar">
          <div className="contact-email-row">
            <a href={`mailto:${EMAIL}`} className="contact-email">
              {EMAIL}
            </a>
            <CopyEmail />
          </div>
          <ul className="contact-socials mono">
            {socials.map(({ label, url }) => (
              <li key={label}>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  <span className="link-grow">{label}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mono contact-copy">© 2026 İbrahim Semih Bakır</p>
      </div>
    </footer>
  );
}

export default Contact;
