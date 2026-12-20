import { createContext, useContext } from 'react';

export const LANGS = ['en', 'tr'];
export const DEFAULT_LANG = 'en';

export const LangContext = createContext({ lang: DEFAULT_LANG, setLang: () => {} });

/* Text written as { en, tr } resolves to the current language; anything else passes through. */
export function useLang() {
  const { lang, setLang } = useContext(LangContext);
  const t = (value) =>
    value && typeof value === 'object' && !Array.isArray(value) && lang in value ? value[lang] : value;
  return { lang, setLang, t };
}
