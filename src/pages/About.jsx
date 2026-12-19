import './About.css';

const facts = [
  {
    mark: 'CE',
    title: 'Computer Engineering graduate',
    text: 'Computer Engineer, passionate about building real products.',
  },
  {
    mark: '{ }',
    title: 'Clean architecture, fast apps',
    text: 'Cross-platform Flutter apps built on clean architecture.',
  },
  {
    mark: '→',
    title: 'Phone and browser, end to end',
    text: 'Expanding into React, Vite and Node.js for modern web apps.',
  },
];

function About() {
  return (
    <section id="about" className="about container" aria-labelledby="about-title">
      <h2 id="about-title" className="mono about-label" data-reveal>
        About
      </h2>
      <ul className="about-grid">
        {facts.map(({ mark, title, text }, i) => (
          <li key={title} className="about-item" data-reveal style={{ '--reveal-delay': `${i * 110}ms` }}>
            <div className="about-mark" aria-hidden="true">
              {mark}
            </div>
            <h3 className="about-title">{title}</h3>
            <p className="about-text">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default About;
