import React, { useEffect, useState } from 'react';
import { Menu, X, CalendarCheck, Globe, User, Settings } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Language } from '../i18n/translations';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  onOpenMember: () => void;
  onOpenAdminCms: () => void;
}

const LANGUAGES: { code: Language; label: string; flag: string; full: string }[] = [
  { code: 'en', label: 'EN', flag: '🇬🇧', full: 'English (Primary)' },
  { code: 'zh', label: '中文', flag: '🇨🇳', full: '中文 (Chinese)' },
  { code: 'th', label: 'TH', flag: '🇹🇭', full: 'ไทย' },
  { code: 'no', label: 'NO', flag: '🇳🇴', full: 'Norsk' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenMember, onOpenAdminCms }) => {
  const { lang, setLang, t, settings } = useLanguage();
  const { user } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: t.nav.about },
    { href: '#curriculum', label: t.nav.curriculum },
    { href: '#values', label: t.nav.values },
    { href: '#teachers', label: t.nav.teachers },
    { href: '#admission', label: t.nav.admission },
    { href: '#calendar', label: t.nav.calendar },
    { href: '#contact', label: t.nav.contact },
  ];

  const visibleLanguages = LANGUAGES.filter(
    (item) => settings.enabledLanguages?.[item.code] !== false
  );
  const activeLanguages = visibleLanguages.length > 0 ? visibleLanguages : [LANGUAGES[0]];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-sky-100 py-2.5'
          : 'bg-[#E5F5FA]/90 backdrop-blur-md py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a href="#top" className="flex items-center gap-2.5 shrink-0 group">
          <img
            src={settings.media.logoBlue}
            alt="KF Bangkok"
            className="h-9 sm:h-10 w-auto transition-transform duration-200 group-hover:scale-[1.03]"
          />
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden xl:flex items-center gap-0.5">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-2.5 py-2 rounded-full text-sm font-medium text-[#1C538A] hover:text-[#00958C] hover:bg-sky-50/90 transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: 3-Language Switcher + CTA */}
        <div className="flex items-center gap-2.5">
          {/* Language Pill Switcher (filtered by Admin enabledLanguages) */}
          {activeLanguages.length > 1 && (
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center bg-white/90 border border-sky-200/80 rounded-full p-1 shadow-xs"
            >
              {activeLanguages.map((item) => {
                const active = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLang(item.code)}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#1C538A] text-white shadow-xs'
                        : 'text-slate-600 hover:text-[#1C538A] hover:bg-sky-50'
                    }`}
                    title={item.full}
                  >
                    <span aria-hidden="true">{item.flag}</span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Admin CMS Shortcut (when admin is logged in) */}
          {user?.role === 'admin' && (
            <button
              type="button"
              onClick={onOpenAdminCms}
              className="hidden md:inline-flex items-center gap-1.5 bg-[#1C538A] hover:bg-[#143d66] text-white font-semibold text-xs px-3.5 py-2 rounded-full shadow-xs transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5 text-[#FAA819]" />
              <span>CMS</span>
            </button>
          )}

          {/* Member / Sign In Button */}
          <button
            type="button"
            onClick={onOpenMember}
            className="inline-flex items-center gap-1.5 bg-white hover:bg-sky-50 text-[#1C538A] border border-sky-200 font-semibold text-xs px-3 py-2 rounded-full shadow-2xs transition-all whitespace-nowrap shrink-0 cursor-pointer"
            title={user ? user.full_name : 'Member Sign In'}
          >
            <User className="w-3.5 h-3.5 text-[#2397C8]" />
            <span className="hidden sm:inline">
              {user ? user.full_name.split(' ')[0] : lang === 'th' ? 'สมาชิก' : 'Member'}
            </span>
          </button>

          {/* Primary CTA (Desktop) */}
          <a
            href="#inquiry-form"
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#FAA819] hover:bg-[#e8960c] text-white font-semibold text-sm px-4 py-2 rounded-full shadow-sm hover:shadow transition-all whitespace-nowrap shrink-0"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>{t.nav.bookVisit}</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden p-2 rounded-xl text-[#1C538A] hover:bg-sky-100/70 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-sky-100 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2.5 rounded-xl text-base font-medium text-[#1C538A] hover:bg-sky-50 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col gap-3">
              <div className="flex items-center justify-between px-2">
                <span className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5" /> Language
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeLanguages.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setLang(item.code)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer ${
                        lang === item.code
                          ? 'bg-[#1C538A] text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {item.flag} {item.full}
                    </button>
                  ))}
                </div>
              </div>
              <a
                href="#inquiry-form"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 bg-[#FAA819] hover:bg-[#e8960c] text-white font-semibold py-3 rounded-xl shadow-xs"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>{t.nav.bookVisit}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
