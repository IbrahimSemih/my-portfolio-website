import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n';
import './Contact.css';

const EMAIL = 'ibrahimsemihbakr@gmail.com';

/* Brand marks, drawn in the text colour so they follow the footer's ink */
const icons = {
  GitHub: (
    <path
      fill="currentColor"
      d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
    />
  ),
  LinkedIn: (
    <path
      fill="currentColor"
      d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"
    />
  ),
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2.2">
      <rect x="2" y="2" width="20" height="20" rx="5.5" />
      <circle cx="12" cy="12" r="4.6" />
      <circle cx="17.6" cy="6.4" r="0.6" fill="currentColor" />
    </g>
  ),
};

const socials = [
  { label: 'GitHub', url: 'https://github.com/IbrahimSemih' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/ibrahim-semih-bak%C4%B1r-928568236/' },
  { label: 'Instagram', url: 'https://www.instagram.com/i.semih35/' },
];

function CopyEmail() {
  const [status, setStatus] = useState('idle'); // idle | copied | failed
  const timer = useRef();
  const { t } = useLang();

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

  const label = {
    idle: { en: 'Copy', tr: 'Kopyala' },
    copied: { en: 'Copied ✓', tr: 'Kopyalandı ✓' },
    failed: { en: 'Copy failed', tr: 'Kopyalanamadı' },
  }[status];
  const announcement = {
    idle: '',
    copied: { en: 'Email address copied to clipboard', tr: 'E-posta adresi panoya kopyalandı' },
    failed: { en: 'Could not copy the email address', tr: 'E-posta adresi kopyalanamadı' },
  }[status];

  return (
    <>
      <button type="button" className={`copy-btn mono copy-btn--${status}`} onClick={copy}>
        {t(label)}
        <span className="sr-only">{t({ en: ' email address', tr: ' (e-posta adresi)' })}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {t(announcement)}
      </span>
    </>
  );
}

function Contact() {
  const { t } = useLang();

  return (
    <footer id="contact" className="contact" aria-labelledby="contact-title">
      <div className="container contact-inner">
        <h2 id="contact-title" className="mono contact-label" data-reveal>
          {t({ en: 'Got an idea?', tr: 'Aklında bir fikir mi var?' })}
        </h2>
        <a href={`mailto:${EMAIL}`} className="contact-big" data-reveal style={{ '--reveal-delay': '100ms' }}>
          {t({ en: 'Say hi', tr: 'Bana yaz' })}{' '}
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
                  <svg className="social-icon" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                    {icons[label]}
                  </svg>
                  <span className="link-grow" lang="en">
                    {label}
                  </span>
                  <span className="sr-only">{t({ en: ' (opens in a new tab)', tr: ' (yeni sekmede açılır)' })}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mono contact-copy" lang="tr">© 2026 İbrahim Semih Bakır</p>
      </div>
    </footer>
  );
}

export default Contact;
