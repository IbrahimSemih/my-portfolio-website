import Navbar from './components/Navbar';
import Home from './pages/Home';
import Projects from './pages/Projects';
import About from './pages/About';
import Contact from './pages/Contact';
import { useReveal } from './hooks/useReveal';

function App() {
  useReveal();

  return (
    <>
      <a href="#main" className="skip-link mono">
        Skip to content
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
