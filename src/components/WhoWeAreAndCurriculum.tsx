import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, Heart, Leaf, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useSectionParallax } from '../hooks/useParallax';

export const WhoWeAreAndCurriculum: React.FC = () => {
  const { t, lang, settings } = useLanguage();
  const [wordIndex, setWordIndex] = useState(0);
  const bannerParallax = useSectionParallax(0.24);

  useEffect(() => {
    setWordIndex(0);
  }, [lang]);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % t.whoWeAre.animatedWords.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [t.whoWeAre.animatedWords.length]);

  const pillarIcons = [Sparkles, Heart, Leaf, Compass];

  return (
    <>
      {/* NORWAY TO THAILAND BRIDGE BANNER WITH PARALLAX */}
      <section
        ref={bannerParallax.ref}
        className="relative h-56 sm:h-72 md:h-80 overflow-hidden bg-[#1C538A]"
      >
        <img
          src={settings.media.norwayBanner}
          alt="From KF Skolen Norway to KF Bangkok Thailand"
          style={{ transform: `translate3d(0, ${bannerParallax.offset}px, 0) scale(1.22)` }}
          className="w-full h-full object-cover object-center will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C538A]/75 via-[#1C538A]/35 to-[#00958C]/75" />
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 bg-white/15 backdrop-blur-md border border-white/30 px-6 py-4 rounded-3xl shadow-xl">
            <span className="text-white font-bold text-base sm:text-xl tracking-wide">
              🇳🇴 {t.whoWeAre.bannerFrom}
            </span>
            <span className="w-9 h-9 rounded-full bg-[#FAA819] text-white flex items-center justify-center shadow-md rotate-90 sm:rotate-0">
              <ArrowRight className="w-5 h-5" />
            </span>
            <span className="text-white font-bold text-base sm:text-xl tracking-wide">
              🇹🇭 {t.whoWeAre.bannerTo}
            </span>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section id="about" className="bg-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-widest text-[#D91C5C] bg-[#D91C5C]/10 px-4 py-1.5 rounded-full mb-4">
                {t.whoWeAre.eyebrow}
              </span>

              <h2 className="text-2xl sm:text-4xl font-bold text-[#1C538A] leading-snug mb-6">
                {t.whoWeAre.prefix}{' '}
                <span
                  key={`${lang}-${wordIndex}`}
                  className="inline-block text-[#D91C5C] underline decoration-[#FAA819] decoration-4 underline-offset-4 animate-word-swap"
                >
                  {t.whoWeAre.animatedWords[wordIndex]}
                </span>
              </h2>

              <div className="space-y-4 text-base sm:text-lg text-slate-600 leading-relaxed mb-7">
                <p>{t.whoWeAre.bodyPrimary}</p>
                <p>{t.whoWeAre.bodySecondary}</p>
              </div>

              <div className="inline-flex items-center gap-2.5 text-[#00958C] font-bold text-base sm:text-lg">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>{t.whoWeAre.ctaLine}</span>
              </div>
            </div>

            {/* ICDP Feature Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl bg-gradient-to-br from-[#1C538A] to-[#2397C8] p-7 sm:p-8 text-white shadow-xl overflow-hidden">
                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10 blur-xl" />
                <div className="absolute -bottom-12 -left-12 w-44 h-44 rounded-full bg-[#FAA819]/20 blur-xl" />

                <div className="relative">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider bg-[#FAA819] text-white px-3.5 py-1 rounded-full mb-4">
                    {t.whoWeAre.icdpBadge}
                  </span>
                  <h3 className="text-2xl font-bold mb-3">{t.whoWeAre.icdpTitle}</h3>
                  <p className="text-sky-50/90 text-sm sm:text-base leading-relaxed mb-6">
                    {t.whoWeAre.icdpDesc}
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/20 text-xs sm:text-sm text-sky-100">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FAA819]" />
                    <span>International Child Development Programme • Norway</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NORWEGIAN CURRICULUM (BARNEHAGE) */}
      <section id="curriculum" className="bg-[#E5F3F2] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14">
            {/* Left Illustration */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="bg-white/85 rounded-3xl p-6 sm:p-8 shadow-sm border border-[#00958C]/15 max-w-md w-full">
                <img
                  src={settings.media.curriculumAnimals}
                  alt="KF Bangkok Norwegian Curriculum Mascots"
                  className="w-full h-auto object-contain mx-auto animate-float-slow"
                />
              </div>
            </div>

            {/* Right Copy */}
            <div className="lg:col-span-7">
              <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-widest text-[#00958C] bg-white/90 px-4 py-1.5 rounded-full mb-4">
                {t.curriculum.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#1F5B58] leading-tight mb-5">
                {t.curriculum.heading}
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                {t.curriculum.body}
              </p>
            </div>
          </div>

          {/* 4 Holistic Development Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.curriculum.pillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx % pillarIcons.length];
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 shadow-xs border border-[#00958C]/15 hover:shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#E5F3F2] text-[#00958C] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[#1F5B58] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
