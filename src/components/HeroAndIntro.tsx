import React, { useEffect, useState } from 'react';
import { ArrowRight, Sparkles, ShieldCheck, HeartHandshake, Award } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useSectionParallax } from '../hooks/useParallax';

export const HeroAndIntro: React.FC = () => {
  const { t, settings } = useLanguage();
  const [scrollY, setScrollY] = useState(0);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });
  const introParallax = useSectionParallax(0.18);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => setScrollY(window.scrollY));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseTilt({ x: nx, y: ny });
  };

  const introIcons = [Award, ShieldCheck, HeartHandshake];
  const heroBgOffset = Math.min(scrollY * 0.35, 160);

  return (
    <>
      {/* HERO SECTION WITH PARALLAX */}
      <section
        id="top"
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={() => setMouseTilt({ x: 0, y: 0 })}
        className="relative pt-24 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28 overflow-hidden bg-[#1C538A]"
      >
        {/* Background Photo with Scroll + Mouse Parallax */}
        <div
          className="absolute inset-0 will-change-transform"
          style={{
            transform: `translate3d(${mouseTilt.x * -14}px, ${heroBgOffset + mouseTilt.y * -10}px, 0) scale(1.12)`,
            transition: 'transform 120ms ease-out',
          }}
        >
          <img
            src={settings.media.heroBg}
            alt="KF Bangkok children holding K and F letters"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#133B63]/92 via-[#1C538A]/80 to-[#1C538A]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#133B63]/75 via-transparent to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl lg:max-w-3xl">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs sm:text-sm font-medium px-4 py-1.5 rounded-full mb-5">
              <Sparkles className="w-4 h-4 text-[#FAA819] shrink-0" />
              <span>{t.hero.badge}</span>
            </div>

            {/* Authentic Norwegian Greeting */}
            <p className="text-[#FAA819] font-semibold text-base sm:text-lg md:text-xl tracking-wide mb-3 drop-shadow-xs">
              “{t.hero.norwegianGreeting}”
            </p>

            {/* Main Display Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-bold text-white leading-[1.15] tracking-tight mb-5">
              {t.hero.headline}
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-sky-50/95 leading-relaxed max-w-2xl mb-8">
              {t.hero.subheading}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-12">
              <a
                href="#inquiry-form"
                className="inline-flex items-center gap-2 bg-[#FAA819] hover:bg-[#e5960b] text-white font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-amber-900/20 hover:-translate-y-0.5 transition-all"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#curriculum"
                className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/35 text-white font-semibold px-6 py-3.5 rounded-full transition-all"
              >
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>

            {/* Quick Highlights Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-2xl">
              {t.hero.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white/12 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3.5"
                >
                  <div className="text-xl sm:text-2xl font-bold text-[#FAA819]">{item.value}</div>
                  <div className="text-xs sm:text-sm text-sky-50/90 mt-0.5">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Soft Wave Divider into Intro */}
        <div className="absolute bottom-0 inset-x-0 leading-none pointer-events-none">
          <svg
            viewBox="0 0 1440 72"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-8 sm:h-12 md:h-14"
            preserveAspectRatio="none"
          >
            <path
              d="M0 32C240 78 480 78 720 42C960 6 1200 6 1440 42V72H0V32Z"
              fill="#E5F5FA"
            />
          </svg>
        </div>
      </section>

      {/* INTRO SECTION WITH PARALLAX WILHELM & WILMA MASCOTS */}
      <section
        ref={introParallax.ref}
        className="relative bg-[#E5F5FA] pt-12 pb-20 sm:pt-16 sm:pb-24 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-6">
            {/* Wilhelm Mascot (Left) with Parallax */}
            <div
              className="hidden lg:flex flex-col items-center shrink-0 w-40 xl:w-48 will-change-transform"
              style={{ transform: `translate3d(0, ${introParallax.offset * -0.85}px, 0)` }}
            >
              <img
                src={settings.media.mascotWilhelm}
                alt="Wilhelm mascot"
                className="w-36 xl:w-44 h-auto drop-shadow-md animate-float-slow"
              />
            </div>

            {/* Center Content */}
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-widest text-[#2397C8] bg-white/80 px-4 py-1.5 rounded-full mb-4 shadow-2xs">
                {t.intro.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#1C538A] leading-tight mb-5">
                {t.intro.heading}
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-10">
                {t.intro.body}
              </p>

              {/* Mobile Mascot Pair */}
              <div className="flex lg:hidden items-end justify-center gap-8 mb-10">
                <img
                  src={settings.media.mascotWilhelm}
                  alt="Wilhelm mascot"
                  className="w-24 sm:w-28 h-auto animate-float-slow"
                />
                <img
                  src={settings.media.mascotWilma}
                  alt="Wilma mascot"
                  className="w-24 sm:w-28 h-auto animate-float-gentle"
                />
              </div>

              {/* 3 Value Pillars */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
                {t.intro.stats.map((stat, idx) => {
                  const Icon = introIcons[idx % introIcons.length];
                  return (
                    <div
                      key={idx}
                      className="bg-white/95 rounded-2xl p-6 shadow-sm border border-sky-100 hover:shadow-md hover:-translate-y-0.5 transition-all"
                    >
                      <div className="w-11 h-11 rounded-xl bg-[#E5F5FA] text-[#2397C8] flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg font-bold text-[#1C538A] mb-2">{stat.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{stat.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Wilma Mascot (Right) with Opposite Parallax */}
            <div
              className="hidden lg:flex flex-col items-center shrink-0 w-40 xl:w-48 will-change-transform"
              style={{ transform: `translate3d(0, ${introParallax.offset * 0.85}px, 0)` }}
            >
              <img
                src={settings.media.mascotWilma}
                alt="Wilma mascot"
                className="w-36 xl:w-44 h-auto drop-shadow-md animate-float-gentle"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
