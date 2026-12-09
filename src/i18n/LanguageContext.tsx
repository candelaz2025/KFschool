import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Language, TranslationContent, translations } from './translations';

export interface SiteSettings {
  snowEnabledDefault: boolean;
  show3DKids: boolean;
  announcementEnabled: boolean;
  announcementText: {
    th: string;
    en: string;
    no: string;
    zh: string;
  };
  contactPhone: string;
  contactLine: string;
  contactEmail: string;
}

const DEFAULT_SETTINGS: SiteSettings = {
  snowEnabledDefault: true,
  show3DKids: true,
  announcementEnabled: false,
  announcementText: {
    th: '',
    en: '',
    no: '',
    zh: '',
  },
  contactPhone: '+66 97 345 2525',
  contactLine: '@KFBangkok',
  contactEmail: 'KFBangkok@nexusfellowship.com',
};

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationContent;
  allContent: Record<Language, TranslationContent>;
  settings: SiteSettings;
  cmsOnline: boolean;
  refreshCms: () => Promise<void>;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = 'kf-bangkok-lang';

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'th' || saved === 'en' || saved === 'no' || saved === 'zh') {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'th';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);
  const [allContent, setAllContent] = useState<Record<Language, TranslationContent>>(translations);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [cmsOnline, setCmsOnline] = useState(false);

  const refreshCms = useCallback(async () => {
    try {
      const res = await fetch('/api/cms');
      if (!res.ok) return;
      const data = await res.json();
      if (data?.content) {
        setAllContent({
          th: { ...translations.th, ...(data.content.th || {}) },
          en: { ...translations.en, ...(data.content.en || {}) },
          no: { ...translations.no, ...(data.content.no || {}) },
          zh: { ...translations.zh, ...(data.content.zh || {}) },
        });
      }
      if (data?.settings) {
        setSettings({ ...DEFAULT_SETTINGS, ...data.settings });
      }
      setCmsOnline(true);
    } catch {
      setCmsOnline(false);
    }
  }, []);

  useEffect(() => {
    refreshCms();
  }, [refreshCms]);

  const setLang = (nextLang: Language) => {
    setLangState(nextLang);
    try {
      localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // ignore storage errors
    }
  };

  const currentT = allContent[lang] || translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = currentT.meta.pageTitle;
  }, [lang, currentT.meta.pageTitle]);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        t: currentT,
        allContent,
        settings,
        cmsOnline,
        refreshCms,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
