import profilePic from '../assets/profile1.jpeg';
import './Home.css';

const stack = ['Flutter', 'Dart', 'Riverpod', 'Firebase', 'SQLite', 'React', 'Vite', 'Node.js', 'Python'];

function StackRow({ hidden }) {
  return (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {stack.map((item) => (
        <li key={item}>
          {item}
          <span className="accent" aria-hidden="true">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
}

function Home() {
  return (
    <>
      <section id="top" className="hero container" aria-labelledby="hero-title">
        <div className="hero-text">
          <div className="hero-status mono hero-in" style={{ '--i': 0 }}>
            <span className="hero-dot" aria-hidden="true" />
            Open to remote work
          </div>
          <h1 id="hero-title" className="hero-title">
            <span className="hero-line hero-in" style={{ '--i': 1 }}>
              Semih
            </span>{' '}
            <span className="hero-line hero-in" style={{ '--i': 2 }}>
              builds apps
            </span>{' '}
            <span className="hero-line hero-in" style={{ '--i': 3 }}>
              <span className="accent hero-amp">&amp;</span> sites.
            </span>
          </h1>
          <p className="hero-sub mono hero-in" style={{ '--i': 4 }}>
            Mobile &amp; web developer — İzmir, TR
          </p>
          <div className="hero-actions hero-in" style={{ '--i': 5 }}>
            <a href="#work" className="btn btn--ink">
              See my work
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M12 5v14M6 13l6 6 6-6" />
              </svg>
            </a>
            <a href="#contact" className="btn btn--ghost">
              Get in touch
            </a>
          </div>
        </div>

        <div className="hero-photo-wrap hero-in hero-in--photo" style={{ '--i': 2 }}>
          <img
            src={profilePic}
            alt="Portrait of İbrahim Semih Bakır"
            className="hero-photo"
            width="880"
            height="1134"
            fetchPriority="high"
            decoding="async"
          />
          <div className="hero-sticker">2 apps live on Play</div>
        </div>
      </section>

      <div className="stack-band">
        <h2 className="sr-only">Tech stack</h2>
        <div className="marquee">
          <div className="marquee-track">
            <StackRow />
            <StackRow hidden />
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
