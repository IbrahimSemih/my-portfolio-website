import { useLang } from '../i18n';
import './About.css';

const facts = [
  {
    mark: 'CE',
    title: { en: 'Computer Engineering graduate', tr: 'Bilgisayar Mühendisliği mezunu' },
    text: {
      en: 'Computer Engineer, passionate about building real products.',
      tr: 'Gerçek ürünler geliştirmeyi seven bir bilgisayar mühendisiyim.',
    },
  },
  {
    mark: '{ }',
    title: { en: 'Clean architecture, fast apps', tr: 'Temiz mimari, hızlı uygulamalar' },
    text: {
      en: 'Cross-platform Flutter apps built on clean architecture.',
      tr: 'Temiz mimari üzerine kurulu, çok platformlu Flutter uygulamaları.',
    },
  },
  {
    mark: '→',
    title: { en: 'Phone and browser, end to end', tr: 'Telefondan tarayıcıya, uçtan uca' },
    text: {
      en: 'Expanding into React, Vite and Node.js for modern web apps.',
      tr: 'Modern web uygulamaları için React, Vite ve Node.js ile alanımı genişletiyorum.',
    },
  },
];

function About() {
  const { t } = useLang();

  return (
    <section id="about" className="about container" aria-labelledby="about-title">
      <h2 id="about-title" className="mono about-label" data-reveal>
        {t({ en: 'About', tr: 'Hakkımda' })}
      </h2>
      <ul className="about-grid">
        {facts.map(({ mark, title, text }, i) => (
          <li key={mark} className="about-item" data-reveal style={{ '--reveal-delay': `${i * 110}ms` }}>
            <div className="about-mark" aria-hidden="true">
              {mark}
            </div>
            <h3 className="about-title">{t(title)}</h3>
            <p className="about-text">{t(text)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default About;
