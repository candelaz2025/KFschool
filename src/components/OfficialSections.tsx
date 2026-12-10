import React, { useState } from 'react';
import {
  BookOpen,
  CalendarHeart,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HeartHandshake,
  Leaf,
  Mail,
  Newspaper,
  Quote,
  ShieldCheck,
  Sparkles,
  Utensils,
  Wind,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { officialExtras } from '../data/officialContent';

export const WelcomeAndStorySection: React.FC = () => {
  const { lang } = useLanguage();
  const data = officialExtras[lang];

  return (
    <section id="welcome" className="bg-gradient-to-b from-white via-[#F7FCFF] to-[#E5F5FA]/60 py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Welcome Message */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-widest text-[#2397C8] bg-[#E5F5FA] px-4 py-1.5 rounded-full">
              {data.welcome.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1C538A] leading-tight">
              {data.welcome.heading}
            </h2>
            <p className="text-base font-bold text-[#00958C]">{data.welcome.salutation}</p>
            <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              {data.welcome.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <div className="pt-2 text-sm">
              <div className="italic text-slate-500">{data.welcome.signOff}</div>
              <div className="font-bold text-[#1C538A] text-base mt-0.5">{data.welcome.author}</div>
              <div className="text-xs font-semibold text-[#00958C]">{data.welcome.org}</div>
            </div>
          </div>

          {/* Bible Verse + KF Bangkok Story Card */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-[#1C538A] text-white p-7 shadow-xl relative overflow-hidden">
              <Quote className="w-8 h-8 text-[#FAA819] opacity-80 mb-3" />
              <p className="text-base sm:text-lg font-medium leading-relaxed text-sky-50 mb-3">
                {data.welcome.verse}
              </p>
              <div className="text-xs font-bold uppercase tracking-wider text-[#FAA819]">
                — {data.welcome.verseRef}
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-sky-100 p-6 shadow-sm">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#D91C5C] bg-[#D91C5C]/10 px-3 py-1 rounded-full mb-3">
                {data.story.eyebrow}
              </span>
              <h3 className="text-lg font-bold text-[#1C538A] mb-3">{data.story.heading}</h3>
              <div className="grid grid-cols-3 gap-2.5 mb-4">
                {data.story.milestones.map((m, idx) => (
                  <div key={idx} className="bg-[#FEF4E5] rounded-2xl p-3 text-center">
                    <div className="text-sm sm:text-base font-bold text-[#1C538A]">{m.value}</div>
                    <div className="text-[11px] text-slate-600 leading-snug mt-0.5">{m.label}</div>
                  </div>
                ))}
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {data.story.paragraphs[1]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const CareSafetyAndProgrammeSection: React.FC = () => {
  const { lang } = useLanguage();
  const data = officialExtras[lang];

  const cardIcons = {
    food: Utensils,
    air: Wind,
    hygiene: Sparkles,
    safeguarding: ShieldCheck,
  };

  return (
    <section id="care-safety" className="bg-white py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Nutrition & Safety + Child Safeguarding */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-widest text-[#00958C] bg-[#E5F3F2] px-4 py-1.5 rounded-full mb-3">
              {data.careAndSafety.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1C538A] mb-3">
              {data.careAndSafety.heading}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">{data.careAndSafety.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.careAndSafety.cards.map((card) => {
              const Icon = cardIcons[card.id];
              return (
                <div
                  key={card.id}
                  className="rounded-3xl bg-[#F8FCFF] border border-sky-100 p-7 shadow-2xs hover:shadow-md transition-all"
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#E5F5FA] text-[#2397C8] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#00958C] bg-[#E5F3F2] px-3 py-1 rounded-full">
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#1C538A] mb-3">{card.title}</h3>
                  <ul className="space-y-2">
                    {card.points.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-[#00958C] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Programme Deep Dive: Barnehage (K1-K3) & Barneskole (G1-G3, 8 Subjects) */}
        <div className="rounded-[2rem] bg-gradient-to-br from-[#E5F3F2] via-[#F2FAF9] to-[#E5F5FA] border border-[#00958C]/20 p-7 sm:p-10">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-[#1C538A] text-white px-4 py-1.5 rounded-full mb-3">
              <BookOpen className="w-3.5 h-3.5 text-[#FAA819]" />
              <span>{data.programmeDetails.lk20Badge}</span>
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Kindergarten (Barnehage) */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-7 shadow-sm border border-sky-100 flex flex-col justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#FAA819] mb-1">
                  “{data.programmeDetails.kindergartenGreeting}”
                </div>
                <h3 className="text-xl font-bold text-[#1C538A] mb-3">
                  {data.programmeDetails.kindergartenTitle}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {data.programmeDetails.kindergartenDesc}
                </p>
              </div>

              <div className="bg-[#FEF4E5] rounded-2xl p-4">
                <div className="text-xs font-bold text-[#1C538A] uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <Leaf className="w-4 h-4 text-[#00958C]" />
                  <span>{data.programmeDetails.themesTitle}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {data.programmeDetails.themes.map((theme, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-xl px-3 py-2 text-xs font-semibold text-[#1C538A] shadow-2xs"
                    >
                      {theme}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Primary (Barneskole - 8 Core Subjects) */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-7 shadow-sm border border-sky-100">
              <div className="text-xs font-bold uppercase tracking-wider text-[#00958C] mb-1">
                “{data.programmeDetails.primaryGreeting}”
              </div>
              <h3 className="text-xl font-bold text-[#1C538A] mb-2">
                {data.programmeDetails.primaryTitle}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                {data.programmeDetails.primaryDesc}
              </p>

              <div className="text-xs font-bold text-[#1C538A] uppercase tracking-wider mb-3">
                {data.programmeDetails.subjectsTitle}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {data.programmeDetails.subjects.map((subj, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-[#F8FCFF] border border-sky-100 px-4 py-3"
                  >
                    <div className="font-bold text-sm text-[#1C538A]">{subj.name}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{subj.summary}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const CommunityAndServeSection: React.FC = () => {
  const { lang } = useLanguage();
  const data = officialExtras[lang];
  const [showPrayers, setShowPrayers] = useState(false);

  return (
    <section id="community" className="bg-[#FEF4E5]/70 py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Community, News & Teacher Quote */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-widest text-[#D91C5C] bg-white px-4 py-1.5 rounded-full mb-3 shadow-2xs">
              {data.community.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1C538A]">
              {data.community.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Teacher Testimony */}
            <div className="lg:col-span-6 bg-[#1C538A] text-white rounded-3xl p-7 sm:p-8 shadow-lg flex flex-col justify-between">
              <div>
                <Quote className="w-8 h-8 text-[#FAA819] mb-4" />
                <p className="text-sm sm:text-base text-sky-50 leading-relaxed mb-6">
                  {data.community.quote}
                </p>
              </div>
              <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-bold text-white">{data.community.quoteAuthor}</div>
                  <div className="text-xs text-[#FAA819]">{data.community.quoteRole}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-sky-100 text-sm">{data.community.secondTeacher}</div>
                  <div className="text-xs text-sky-200/80">{data.community.secondTeacherRole}</div>
                </div>
              </div>
            </div>

            {/* News & Events */}
            <div className="lg:col-span-6 grid grid-cols-1 gap-5">
              <div className="bg-white rounded-3xl p-6 border border-amber-200/70 shadow-2xs">
                <h3 className="font-bold text-base text-[#1C538A] flex items-center gap-2 mb-3">
                  <Newspaper className="w-4 h-4 text-[#2397C8]" />
                  <span>{data.community.newsTitle}</span>
                </h3>
                <ul className="space-y-2">
                  {data.community.newsItems.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-sm text-slate-700">
                      <span className="w-2 h-2 rounded-full bg-[#FAA819] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-amber-200/70 shadow-2xs">
                <h3 className="font-bold text-base text-[#1C538A] flex items-center gap-2 mb-3">
                  <CalendarHeart className="w-4 h-4 text-[#D91C5C]" />
                  <span>{data.community.eventsTitle}</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {data.community.eventAlbums.map((ev, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center bg-[#E5F5FA] text-[#1C538A] text-xs font-bold px-3.5 py-1.5 rounded-full"
                    >
                      {ev}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Serve, Support & Prayer Requests */}
        <div id="serve" className="bg-white rounded-[2rem] border border-amber-200/80 p-7 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#00958C] bg-[#E5F3F2] px-3.5 py-1 rounded-full">
                <HeartHandshake className="w-4 h-4" />
                <span>{data.serveAndPray.eyebrow}</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1C538A]">
                {data.serveAndPray.serveTitle}
              </h2>
              <p className="text-sm font-semibold text-[#00958C]">
                {data.serveAndPray.serveSubtitle}
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                {data.serveAndPray.serveBody}
              </p>
              <a
                href="mailto:ruksit@nexusfellowship.com"
                className="inline-flex items-center gap-2 bg-[#1C538A] hover:bg-[#143d66] text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-full transition-colors"
              >
                <Mail className="w-4 h-4 text-[#FAA819]" />
                <span>{data.serveAndPray.serveContactLabel} ruksit@nexusfellowship.com</span>
              </a>
            </div>

            <div className="lg:col-span-5 bg-[#F8FCFF] rounded-2xl p-5 border border-sky-100 space-y-4">
              <h3 className="font-bold text-sm text-[#1C538A] uppercase tracking-wider">
                {data.serveAndPray.rolesTitle}
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {data.serveAndPray.teachingRoles.map((r, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#2397C8] font-bold">•</span>
                    <span>{r}</span>
                  </li>
                ))}
                {data.serveAndPray.volunteerRoles.map((r, i) => (
                  <li key={`v-${i}`} className="flex items-start gap-2">
                    <span className="text-[#FAA819] font-bold">•</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Expandable 8 Prayer Requests */}
          <div className="mt-8 pt-6 border-t border-slate-100">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-bold text-base text-[#1C538A]">
                🙏 {data.serveAndPray.prayerTitle}
              </h3>
              <button
                type="button"
                onClick={() => setShowPrayers((prev) => !prev)}
                className="inline-flex items-center gap-1.5 bg-[#FEF4E5] hover:bg-amber-100 text-[#1C538A] text-xs font-bold px-4 py-2 rounded-full cursor-pointer transition-colors"
              >
                <span>
                  {showPrayers
                    ? data.serveAndPray.togglePrayersClose
                    : data.serveAndPray.togglePrayersOpen}
                </span>
                {showPrayers ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>

            {showPrayers && (
              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
                {data.serveAndPray.prayers.map((pr, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-[#F8FCFF] border border-sky-100 p-4 text-xs sm:text-sm text-slate-700 flex items-start gap-3"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#1C538A] text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{pr}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
