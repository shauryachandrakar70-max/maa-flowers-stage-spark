import { createContext, useContext, useState, type ReactNode } from 'react';
import { strings, type Lang, type Strings } from '@/i18n/content';

interface LangCtx {
  lang: Lang;
  t: Strings;
  setLang: (l: Lang) => void;
}

const LanguageContext = createContext<LangCtx>({
  lang: 'en',
  t: strings.en,
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');
  return (
    <LanguageContext.Provider value={{ lang, t: strings[lang], setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);
