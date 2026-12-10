import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Language, TranslationContent, translations } from './translations';

export interface SiteMedia {
  logoBlue: string;
  logoWhite: string;
  heroBg: string;
  mascotWilhelm: string;
  mascotWilma: string;
  norwayBanner: string;
  curriculumAnimals: string;
  teachersPosterA: string;
  teachersPosterB: string;
  empoweredBanner: string;
  mascotEnrolment: string;
  mascotSun: string;
  campusMap: string;
  partnerNormisjon: string;
  partnerNexus: string;
  partnerKfskolen: string;
  partnerNxbangkok: string;
  valCreativity: string;
  valQuality: string;
  valTruth: string;
  valGoodness: string;
  valForgiveness: string;
}

export const DEFAULT_SITE_MEDIA: SiteMedia = {
  logoBlue: '/images/logo-blue.png',
  logoWhite: '/images/logo-white.png',
  heroBg: '/images/hero-kids.png',
  mascotWilhelm: '/images/mascot-wilhelm.webp',
  mascotWilma: '/images/mascot-wilma.webp',
  norwayBanner: '/images/norway-to-thailand.jpg',
  curriculumAnimals: '/images/curriculum-animals.webp',
  teachersPosterA: '/images/teachers-a.png',
  teachersPosterB: '/images/teachers-b.png',
  empoweredBanner: '/images/classroom-music.jpg',
  mascotEnrolment: '/images/mascot-enrolment.png',
  mascotSun: '/images/mascot-sun.png',
  campusMap: '/images/campus-map.png',
  partnerNormisjon: '/images/partner-normisjon.png',
  partnerNexus: '/images/partner-nexus.png',
  partnerKfskolen: '/images/partner-kfskolen.png',
  partnerNxbangkok: '/images/partner-nxbangkok.png',
  valCreativity: '',
  valQuality: '',
  valTruth: '',
  valGoodness: '',
  valForgiveness: '',
};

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
  media: SiteMedia;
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
  media: DEFAULT_SITE_MEDIA,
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
    if (saved === 'en' || saved === 'zh' || saved === 'th' || saved === 'no') {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'en';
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
        setSettings({
          ...DEFAULT_SETTINGS,
          ...data.settings,
          media: { ...DEFAULT_SITE_MEDIA, ...(data.settings.media || {}) },
        });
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
