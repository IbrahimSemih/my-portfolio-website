import { useEffect, useState } from 'react';
import { DEFAULT_LANG, LANGS, LangContext } from '../i18n';

const STORAGE_KEY = 'lang';

const meta = {
  en: {
    title: 'İbrahim Semih Bakır — Mobile & Web Developer',
    description: 'Mobile and web developer in İzmir. Flutter apps on Google Play, websites and tools.',
  },
  tr: {
    title: 'İbrahim Semih Bakır — Mobil ve Web Geliştirici',
    description: "İzmir'de mobil ve web geliştirici. Google Play'de Flutter uygulamaları, web siteleri ve araçlar.",
  },
};

// English unless the visitor picked Turkish on an earlier visit.
function savedLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return LANGS.includes(saved) ? saved : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

function LangProvider({ children }) {
  const [lang, setLangState] = useState(savedLang);

  useEffect(() => {
    // Also makes CSS uppercase use Turkish rules (i → İ).
    document.documentElement.lang = lang;
    document.title = meta[lang].title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta[lang].description);
  }, [lang]);

  const setLang = (next) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be blocked; the choice then lasts for this visit only.
    }
  };

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export default LangProvider;
