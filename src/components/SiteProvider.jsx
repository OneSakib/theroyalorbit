'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { dict } from '@/lib/content';

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [lang, setLangState] = useState('en');
  const [theme, setThemeState] = useState('light');

  // Read saved choices after mount (the theme is already applied by an inline script in layout).
  useEffect(() => {
    try {
      const l = localStorage.getItem('lang');
      if (l === 'hi' || l === 'en') setLangState(l);
    } catch {}
    setThemeState(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = useCallback(() => {
    setLangState((cur) => {
      const next = cur === 'en' ? 'hi' : 'en';
      try { localStorage.setItem('lang', next); } catch {}
      return next;
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((cur) => {
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch {}
      return next;
    });
  }, []);

  const value = useMemo(() => ({ lang, theme, t: dict[lang], toggleLang, toggleTheme }), [lang, theme, toggleLang, toggleTheme]);
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export const useSite = () => useContext(SiteContext);
