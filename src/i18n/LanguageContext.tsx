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

export interface SiteSeoSettings {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  robots: string;
  googleSiteVerification: string;
  googleAnalyticsId: string;
  schemaOrgEnabled: boolean;
}

export interface SiteAiChatSettings {
  enabled: boolean;
  mascotName: string;
  mascotAvatar: string;
  welcomeMessage: {
    th: string;
    en: string;
    no: string;
    zh: string;
  };
}

export interface SiteChannelsSettings {
  lineOaEnabled: boolean;
  lineOaId: string;
  lineOaUrl: string;
  lineChannelAccessToken: string;
  lineNotifyOnInquiry: boolean;
  facebookEnabled: boolean;
  facebookPageName: string;
  facebookPageId: string;
  facebookPageUrl: string;
  facebookMessengerUrl: string;
  facebookVerifyToken: string;
}

export const DEFAULT_SITE_SEO: SiteSeoSettings = {
  metaTitle: 'KF Bangkok — Norwegian International School & Kindergarten (LK20 & ICDP)',
  metaDescription:
    'KF Bangkok brings Norway’s acclaimed LK20 curriculum & ICDP early childhood education to Bangkok. Ages 1–12, organic meals, PM2.5 safe classrooms, and a warm family community.',
  keywords: [
    'KF Bangkok',
    'Norwegian International School Bangkok',
    'LK20 curriculum Thailand',
    'ICDP kindergarten Bangkok',
    'Nordic school Bangkok',
    '曼谷挪威国际学校',
    'โรงเรียนนานาชาตินอร์เวย์ กรุงเทพ',
  ],
  canonicalUrl: 'https://kf-bangkok.sorachetkevin.workers.dev/',
  ogTitle: 'KF Bangkok — Norwegian International School & Kindergarten',
  ogDescription:
    'Norwegian LK20 curriculum & ICDP care in Bangkok for children ages 1–12. Book a campus visit today.',
  ogImage: '/images/hero-kids.png',
  robots: 'index, follow',
  googleSiteVerification: '',
  googleAnalyticsId: '',
  schemaOrgEnabled: true,
};

export const DEFAULT_SITE_AI_CHAT: SiteAiChatSettings = {
  enabled: true,
  mascotName: 'Wilhelm AI Mascot',
  mascotAvatar: '/images/mascot-wilhelm.webp',
  welcomeMessage: {
    th: 'สวัสดีครับ! ผมน้อง Wilhelm มาสคอต AI ของ KF Bangkok 🦒 ถามเรื่องหลักสูตรนอร์เวย์ LK20, เกณฑ์อายุ, อาหารออร์แกนิก หรือนัดเยี่ยมชมโรงเรียนได้เลยครับ!',
    en: 'Hei! I am Wilhelm, your KF Bangkok AI Mascot 🦒 Ask me about our Norwegian LK20 curriculum, ages 1–12 admissions, organic meals, PM2.5 safety, or booking a campus visit!',
    no: 'Hei! Jeg er Wilhelm, KF Bangkoks AI-maskot 🦒 Spør meg om norsk LK20-læreplan, opptak for 1–12 år, økologisk mat eller skolebesøk!',
    zh: '你好！我是 KF Bangkok 的 AI 吉祥物 Wilhelm 🦒 欢迎咨询挪威 LK20 课程、1–12 岁招生、有机餐食、PM2.5 防护或预约校园参观！',
  },
};

export const DEFAULT_SITE_CHANNELS: SiteChannelsSettings = {
  lineOaEnabled: true,
  lineOaId: '@KFBangkok',
  lineOaUrl: 'https://line.me/R/ti/p/@KFBangkok',
  lineChannelAccessToken: '',
  lineNotifyOnInquiry: false,
  facebookEnabled: true,
  facebookPageName: 'KF Bangkok International School',
  facebookPageId: 'kfbangkok',
  facebookPageUrl: 'https://www.facebook.com/kfbangkok',
  facebookMessengerUrl: 'https://m.me/kfbangkok',
  facebookVerifyToken: 'kf-bangkok-fb-verify-2026',
};

export interface SiteMailSettings {
  notifyEmail: string;
  fromEmail: string;
  autoReplyEnabled: boolean;
  resendApiKey: string;
}

export const DEFAULT_SITE_MAIL: SiteMailSettings = {
  notifyEmail: 'KFBangkok@nexusfellowship.com',
  fromEmail: 'KF Bangkok Admissions <onboarding@resend.dev>',
  autoReplyEnabled: true,
  resendApiKey: '',
};

export type EnabledLanguagesMap = Record<Language, boolean>;

export const DEFAULT_ENABLED_LANGUAGES: EnabledLanguagesMap = {
  en: true,
  zh: true,
  th: true,
  no: true,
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
  seo: SiteSeoSettings;
  aiChat: SiteAiChatSettings;
  channels: SiteChannelsSettings;
  mail: SiteMailSettings;
  enabledLanguages: EnabledLanguagesMap;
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
  seo: DEFAULT_SITE_SEO,
  aiChat: DEFAULT_SITE_AI_CHAT,
  channels: DEFAULT_SITE_CHANNELS,
  mail: DEFAULT_SITE_MAIL,
  enabledLanguages: DEFAULT_ENABLED_LANGUAGES,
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
          seo: {
            ...DEFAULT_SITE_SEO,
            ...(data.settings.seo || {}),
            keywords: Array.isArray(data.settings.seo?.keywords)
              ? data.settings.seo.keywords
              : DEFAULT_SITE_SEO.keywords,
          },
          aiChat: {
            ...DEFAULT_SITE_AI_CHAT,
            ...(data.settings.aiChat || {}),
            welcomeMessage: {
              ...DEFAULT_SITE_AI_CHAT.welcomeMessage,
              ...(data.settings.aiChat?.welcomeMessage || {}),
            },
          },
          channels: {
            ...DEFAULT_SITE_CHANNELS,
            ...(data.settings.channels || {}),
          },
          mail: {
            ...DEFAULT_SITE_MAIL,
            ...(data.settings.mail || {}),
          },
          enabledLanguages: {
            ...DEFAULT_ENABLED_LANGUAGES,
            ...(data.settings.enabledLanguages || {}),
          },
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

  // Auto-fallback if the active language is disabled by Admin
  useEffect(() => {
    const enabledMap = settings.enabledLanguages || DEFAULT_ENABLED_LANGUAGES;
    if (enabledMap[lang] === false) {
      const order: Language[] = ['en', 'zh', 'th', 'no'];
      const firstActive = order.find((code) => enabledMap[code] !== false) || 'en';
      if (firstActive !== lang) {
        setLangState(firstActive);
      }
    }
  }, [lang, settings.enabledLanguages]);

  const currentT = allContent[lang] || translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    const seo = settings.seo || DEFAULT_SITE_SEO;
    const resolvedTitle = seo.metaTitle?.trim() || currentT.meta.pageTitle;
    document.title = resolvedTitle;

    const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
      if (!content) return;
      let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    upsertMeta('name', 'description', seo.metaDescription || '');
    upsertMeta('name', 'keywords', (seo.keywords || []).join(', '));
    upsertMeta('name', 'robots', seo.robots || 'index, follow');
    upsertMeta('property', 'og:title', seo.ogTitle || resolvedTitle);
    upsertMeta('property', 'og:description', seo.ogDescription || seo.metaDescription || '');
    upsertMeta('property', 'og:type', 'website');
    if (seo.ogImage) {
      const ogImgUrl = seo.ogImage.startsWith('http')
        ? seo.ogImage
        : `${window.location.origin}${seo.ogImage}`;
      upsertMeta('property', 'og:image', ogImgUrl);
    }
    if (seo.googleSiteVerification) {
      upsertMeta('name', 'google-site-verification', seo.googleSiteVerification);
    }

    if (seo.canonicalUrl) {
      let linkEl = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!linkEl) {
        linkEl = document.createElement('link');
        linkEl.rel = 'canonical';
        document.head.appendChild(linkEl);
      }
      linkEl.href = seo.canonicalUrl;
    }

    const ldId = 'kf-bangkok-jsonld';
    const existingLd = document.getElementById(ldId);
    if (seo.schemaOrgEnabled) {
      const ldScript = (existingLd as HTMLScriptElement | null) || document.createElement('script');
      ldScript.id = ldId;
      ldScript.type = 'application/ld+json';
      const siteUrl = seo.canonicalUrl || window.location.origin;
      ldScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'School',
            '@id': `${siteUrl}#school`,
            name: 'KF Bangkok International School',
            description: seo.metaDescription,
            url: siteUrl,
            telephone: settings.contactPhone,
            email: settings.contactEmail,
            sameAs: [
              settings.channels?.facebookPageUrl,
              settings.channels?.lineOaUrl,
            ].filter(Boolean),
          },
          {
            '@type': 'WebSite',
            '@id': `${siteUrl}#website`,
            url: siteUrl,
            name: resolvedTitle,
            inLanguage: ['en', 'zh', 'th', 'no'],
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${siteUrl}#breadcrumb`,
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: siteUrl,
              },
            ],
          },
        ],
      });
      if (!existingLd) document.head.appendChild(ldScript);
    } else if (existingLd) {
      existingLd.remove();
    }
  }, [lang, currentT.meta.pageTitle, settings.seo, settings.contactPhone, settings.contactEmail, settings.channels]);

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
