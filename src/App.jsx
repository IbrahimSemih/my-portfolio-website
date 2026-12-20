import Navbar from './components/Navbar';
import Home from './pages/Home';
import Projects from './pages/Projects';
import About from './pages/About';
import Contact from './pages/Contact';
import { useReveal } from './hooks/useReveal';
import { useLang } from './i18n';

function App() {
  useReveal();
  const { t } = useLang();

  return (
    <>
      <a href="#main" className="skip-link mono">
        {t({ en: 'Skip to content', tr: 'İçeriğe geç' })}
      </a>
      <Navbar />
      <main id="main">
        <Home />
        <Projects />
        <About />
      </main>
      <Contact />
    </>
  );
}

export default App;
