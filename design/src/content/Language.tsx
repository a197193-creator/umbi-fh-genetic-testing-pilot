import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { locales, type Language } from './site';

const storageKey = 'umbi-fh-language';
const LanguageContext = createContext({ language: 'en' as Language, setLanguage: (_language: Language) => {} });

export function useLanguage() {
  return useContext(LanguageContext);
}

export function useSite() {
  return locales[useLanguage().language];
}

function getPageOffset() {
  const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 0;
  const anchorOffset = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  return Math.max(headerHeight, anchorOffset);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, updateLanguage] = useState<Language>('en');
  const position = useRef<{ section: HTMLElement; fraction: number } | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === 'ms' || saved === 'en') updateLanguage(saved);
    } catch {
      // The switcher still works if browser storage is unavailable.
    }
  }, []);

  useLayoutEffect(() => {
    const { meta } = locales[language];
    document.documentElement.lang = language;
    document.title = meta.title;
    document.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]').forEach((tag) => {
      tag.setAttribute('content', meta.description);
    });
    document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]').forEach((tag) => {
      tag.setAttribute('content', meta.title);
    });

    if (position.current) {
      const { section, fraction } = position.current;
      const bounds = section.getBoundingClientRect();
      window.scrollBy({ top: bounds.top + bounds.height * fraction - getPageOffset(), behavior: 'instant' });
      position.current = null;
    }
  }, [language]);

  function setLanguage(next: Language) {
    if (next === language) return;

    const offset = getPageOffset();
    const section = [...document.querySelectorAll<HTMLElement>('main > section, footer')].find((element) => {
      const bounds = element.getBoundingClientRect();
      return bounds.top <= offset + 1 && bounds.bottom > offset;
    });
    if (section) {
      const { top, height } = section.getBoundingClientRect();
      position.current = { section, fraction: Math.max(0, offset - top) / height };
    }

    try {
      localStorage.setItem(storageKey, next);
    } catch {
      // Keep the language selected for the rest of this visit.
    }
    updateLanguage(next);
  }

  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}
