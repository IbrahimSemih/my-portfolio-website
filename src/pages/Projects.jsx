import { useRef, useState, useSyncExternalStore } from 'react';
import ScreenshotGallery from '../components/ScreenshotGallery';
import packmixerMixer from '../assets/projects/packmixer/mixer.webp';
import packmixerPicker from '../assets/projects/packmixer/texture-picker.webp';
import packmixerHome from '../assets/projects/packmixer/home.webp';
import './Projects.css';

/* ---------- Card artwork ---------- */

function IbanArt() {
  return (
    <div className="art art-iban art--cobalt">
      <div className="art-phone">
        <div className="art-block art-block--ink" />
        <div className="art-block art-block--soft" />
        <div className="art-block art-block--soft" />
      </div>
    </div>
  );
}

function StockArt() {
  return (
    <div className="art art-stock art--sun">
      {[60, 85, 40, 100, 25].map((h, i) => (
        <div key={i} className={`art-bar${i === 3 ? ' art-bar--light' : ''}`} style={{ height: `${h}%` }} />
      ))}
    </div>
  );
}

function DocArt() {
  return (
    <div className="art art-doc art--ink">
      <div className="art-paper">
        <span style={{ width: '70%' }} />
        <span />
        <span className="art-paper-hl" />
        <span style={{ width: '60%' }} />
      </div>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
      <pre className="art-json">{'{ "type":\n  "transfer",\n  "gpa": 3.42 }'}</pre>
    </div>
  );
}

function SiteArt() {
  return (
    <div className="art art-site art--stone">
      <div className="art-site-win">
        <div className="art-site-pill" />
        <div className="art-site-line" style={{ width: '78%' }} />
        <div className="art-site-line" style={{ width: '58%' }} />
        <div className="art-site-line art-site-line--accent" style={{ width: '40%' }} />
        <div className="art-site-foot" />
      </div>
    </div>
  );
}

/* ---------- Idle illustrations ---------- */

function PhonesIdle() {
  return (
    <div className="idle">
      <div className="idle-phone idle-phone--back idle-phone--left" />
      <div className="idle-phone idle-phone--front">
        <div className="art-block art-block--ink" />
        <div className="art-block art-block--stone" />
        <div className="art-block art-block--stone" />
      </div>
      <div className="idle-phone idle-phone--back idle-phone--right" />
    </div>
  );
}

function BrowserIdle() {
  return (
    <div className="idle">
      <div className="idle-browser">
        <div className="idle-browser-shadow" />
        <div className="idle-browser-win">
          <div className="idle-browser-bar">
            <span />
            <span />
            <span className="accent-dot" />
          </div>
          <div className="idle-browser-body">
            <div className="idle-line idle-line--title" />
            <div className="idle-line" style={{ width: '85%' }} />
            <div className="idle-line" style={{ width: '70%' }} />
            <div className="idle-cta" />
          </div>
        </div>
        <svg className="idle-cursor" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 3l14 7-6 2-2 6z" fill="#EFEDE7" stroke="#121210" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

/* ---------- Data ---------- */

const sides = [
  {
    id: 'mobile',
    index: '01',
    title: 'Mobile',
    hint: '2 apps on Google Play',
    stack: 'Flutter · Dart · Riverpod · Firebase',
    idle: PhonesIdle,
    projects: [
      {
        id: 'iban',
        title: 'IBAN Cüzdanım',
        desc: 'Every IBAN in one pocket.',
        features: [
          'Store IBANs from every bank in one place',
          'Add a new IBAN by scanning a QR code',
          'Pin favourites for quick sharing',
          'Edit and organise in a couple of taps',
        ],
        tags: ['Flutter', 'Riverpod'],
        store: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.ibrahim.iban_wallet',
        art: IbanArt,
      },
      {
        id: 'smartstock',
        title: 'SmartStock',
        desc: 'Stock tracking for small shops.',
        features: [
          'Barcode scanning for fast stock entry',
          'Low-stock alerts before shelves run empty',
          'Secure sign-in with Firebase Auth',
          'Export business reports to PDF and Excel',
        ],
        tags: ['Flutter', 'Firebase', 'SQLite'],
        store: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.devisb.stock_management',
        art: StockArt,
      },
    ],
  },
  {
    id: 'web',
    index: '02',
    title: 'Web',
    hint: 'Sites & tools',
    stack: 'React · TypeScript · Vite · Node.js · Python',
    idle: BrowserIdle,
    projects: [
      {
        id: 'packmixer',
        title: 'PackMixer',
        desc: 'Mix the best parts of your favourite Minecraft texture packs into one, right in the browser.',
        features: [
          'Packs split into 18 categories: take the sword from one, the armour from another, or pick texture by texture',
          'Mixing runs on your own device with no file uploads, and a game-like scene previews every change live',
          'Converts packs between Minecraft Java 1.8.9 and 1.21+ to match the version you choose',
          'Premium plan with a cloud library, payments in 5 currencies and 8 languages, including right-to-left Arabic',
        ],
        tags: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Web Workers', 'Cloudflare Workers', 'Supabase', 'Polar', 'Vitest'],
        store: 'packmixer.net',
        url: 'https://packmixer.net',
        featured: true,
        // The first screenshot is also the card cover.
        shots: [
          {
            src: packmixerHome,
            width: 2000,
            height: 1125,
            caption: 'Home page and pack upload',
            alt: 'PackMixer home page with a drop area for texture pack zip files and folders',
          },
          {
            src: packmixerMixer,
            width: 2000,
            height: 1125,
            caption: 'Mixer with live preview',
            alt: 'PackMixer editor: a game-like scene previews the mixed pack next to the recipe and export options',
          },
          {
            src: packmixerPicker,
            width: 2000,
            height: 1125,
            caption: 'Texture-by-texture picker',
            alt: 'PackMixer block picker comparing cobblestone, dirt, grass, planks and stone textures from three packs',
          },
        ],
      },
      {
        id: 'documatch',
        title: 'DocuMatch',
        desc: 'PDF in, clean data out.',
        features: [
          'Turns academic PDFs into text with OCR',
          'Classifies documents with NLP',
          'Pulls out key fields such as GPA',
          'Returns everything as structured JSON',
        ],
        tags: ['Python', 'OCR', 'NLP', 'OpenAI'],
        art: DocArt,
      },
      {
        id: 'portfolio',
        title: 'This portfolio',
        desc: 'React + Vite, built from scratch.',
        features: [
          'Hand-written CSS, no UI library',
          'Keyboard and screen-reader friendly',
          'Respects reduced-motion settings',
          'Responsive down to small phones',
        ],
        tags: ['React', 'Vite', 'CSS'],
        store: 'GitHub',
        url: 'https://github.com/IbrahimSemih/my-portfolio-website',
        art: SiteArt,
      },
    ],
  },
];

/* ---------- Helpers ---------- */

function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Project card ---------- */

function ProjectCard({ id, title, desc, features, tags, store, url, art, shots, featured, order }) {
  const [open, setOpen] = useState(false);
  const Art = art;
  const detailsId = `proj-${id}-details`;

  return (
    <article className={`proj${featured ? ' proj--featured' : ''}${open ? ' proj--open' : ''}`} style={{ '--order': order }}>
      {shots ? (
        <div className="art-wrap">
          <img className="art art-shot" src={shots[0].src} alt={shots[0].alt} width={shots[0].width} height={shots[0].height} />
        </div>
      ) : (
        <div className="art-wrap" aria-hidden="true">
          <Art />
        </div>
      )}

      <h3 className="proj-title">
        <button
          type="button"
          className="proj-toggle"
          aria-expanded={open}
          aria-controls={detailsId}
          onClick={() => setOpen((o) => !o)}
        >
          <span>{title}</span>
          <span className="proj-plus" aria-hidden="true" />
          <span className="sr-only">{open ? ' — hide details' : ' — show details'}</span>
        </button>
      </h3>
      <p className="proj-desc">{desc}</p>

      <div id={detailsId} className="proj-details" inert={!open}>
        <div className="proj-details-inner">
          <ul className="proj-features">
            {features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          {shots?.length > 1 && <ScreenshotGallery title={title} shots={shots} />}
        </div>
      </div>

      <div className="proj-foot">
        <ul className="proj-tags mono" aria-label="Built with">
          {tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {url && (
          <a className="proj-store mono" href={url} target="_blank" rel="noopener noreferrer">
            {store}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
              <path d="M7 17L17 7M8 7h9v9" />
            </svg>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  );
}

function ProjectList({ projects }) {
  return (
    <div className="pane-projects">
      {projects.map((p, i) => (
        <ProjectCard key={p.id} {...p} order={i} />
      ))}
    </div>
  );
}

/* ---------- Desktop: two panes that expand ---------- */

function PaneSplit() {
  const [open, setOpen] = useState(null);
  const toggle = (id) => setOpen((cur) => (cur === id ? null : id));

  return (
    <div className="panes">
      {sides.map(({ id, index, title, hint, stack, idle, projects }) => {
        const Idle = idle;
        const isOpen = open === id;
        const state = isOpen ? 'open' : open ? 'shrunk' : 'idle';
        const regionId = `pane-${id}-projects`;
        return (
          <div key={id} className={`pane pane--${id} pane--${state}`}>
            <button
              type="button"
              className="pane-toggle"
              onClick={() => toggle(id)}
              aria-expanded={isOpen}
              aria-controls={regionId}
            >
              <span className="mono pane-hint">
                {index} · {isOpen ? 'Close' : hint}
              </span>
              <span className="pane-title">
                {title}{' '}
                <span className="pane-title-arrow" aria-hidden="true">
                  ↗
                </span>
              </span>
              <span className="sr-only">{isOpen ? ` — hide ${title.toLowerCase()} projects` : ` — show ${title.toLowerCase()} projects`}</span>
            </button>

            <div id={regionId} className="pane-body">
              {isOpen ? (
                <ProjectList projects={projects} />
              ) : (
                <div className="idle-wrap" aria-hidden="true">
                  <Idle />
                </div>
              )}
            </div>

            <div className="mono pane-stack">{stack}</div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Phone: segmented tabs + swipe ---------- */

function PaneTabs() {
  const [active, setActive] = useState(sides[0].id);
  const [dir, setDir] = useState(0);
  const tabRefs = useRef({});
  const listRef = useRef(null);
  const panelRef = useRef(null);
  const touch = useRef(null);

  const activeIndex = sides.findIndex((s) => s.id === active);
  const side = sides[activeIndex];

  const select = (id, { focus = false } = {}) => {
    if (!id || id === active) return;
    const nextIndex = sides.findIndex((s) => s.id === id);
    setDir(nextIndex > activeIndex ? 1 : -1);
    setActive(id);
    if (focus) tabRefs.current[id]?.focus();

    // If the user has scrolled into the cards, bring the new panel's start back into view.
    const panel = panelRef.current;
    const list = listRef.current;
    if (panel && list) {
      const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 0;
      const offset = headerH + list.offsetHeight + 16;
      const top = panel.getBoundingClientRect().top;
      if (top < offset - 1) {
        window.scrollTo({
          top: window.scrollY + top - offset,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        });
      }
    }
  };

  const onKeyDown = (e) => {
    const last = sides.length - 1;
    let next = null;
    if (e.key === 'ArrowRight') next = activeIndex === last ? 0 : activeIndex + 1;
    else if (e.key === 'ArrowLeft') next = activeIndex === 0 ? last : activeIndex - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    if (next === null) return;
    e.preventDefault();
    select(sides[next].id, { focus: true });
  };

  const onTouchStart = (e) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch.current.x;
    const dy = t.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    select(sides[activeIndex + (dx < 0 ? 1 : -1)]?.id);
  };

  return (
    <div className="ptabs">
      <div
        ref={listRef}
        className={`ptabs-list ptabs-list--${active}`}
        role="tablist"
        aria-label="Project type"
        onKeyDown={onKeyDown}
      >
        <span className="ptabs-indicator" aria-hidden="true" />
        {sides.map(({ id, title, projects }) => (
          <button
            key={id}
            ref={(el) => {
              tabRefs.current[id] = el;
            }}
            type="button"
            role="tab"
            id={`ptab-${id}`}
            className="ptabs-tab"
            aria-selected={active === id}
            aria-controls="ptab-panel"
            tabIndex={active === id ? 0 : -1}
            onClick={() => select(id)}
          >
            {title}
            <span className="ptabs-count" aria-hidden="true">
              {projects.length}
            </span>
            <span className="sr-only">, {projects.length} projects</span>
          </button>
        ))}
      </div>

      <div
        key={active}
        ref={panelRef}
        id="ptab-panel"
        role="tabpanel"
        aria-labelledby={`ptab-${active}`}
        tabIndex={0}
        className={`pane pane--${active} pane--open pane--tab`}
        data-dir={dir}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="pane-head" aria-hidden="true">
          <span className="mono pane-hint">
            {side.index} · {side.hint}
          </span>
          <span className="pane-title">
            {side.title} <span className="pane-title-arrow">↗</span>
          </span>
        </div>
        <ProjectList projects={side.projects} />
        <div className="mono pane-stack">{side.stack}</div>
      </div>

    </div>
  );
}

/* ---------- Section ---------- */

function Projects() {
  const narrow = useMediaQuery('(max-width: 760px)');

  return (
    <section id="work" className="work container" aria-labelledby="work-title">
      <div className="work-head" data-reveal>
        <h2 id="work-title">Pick a side</h2>
        <span className="mono work-hint">{narrow ? 'Tap or swipe' : 'Click a side to open'}</span>
      </div>

      <div data-reveal style={{ '--reveal-delay': '120ms' }}>
        {narrow ? <PaneTabs /> : <PaneSplit />}
      </div>
    </section>
  );
}

export default Projects;
