import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Baby,
  Calculator,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  FileCheck2,
  GraduationCap,
  HeartHandshake,
  MessageCircleHeart,
  School,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const AdmissionAndAgeRange: React.FC = () => {
  const { t } = useLanguage();
  const [birthDate, setBirthDate] = useState<string>('');

  const stepIcons = [
    School,
    ClipboardList,
    MessageCircleHeart,
    FileCheck2,
    CreditCard,
    HeartHandshake,
  ];

  const matchedPlacement = useMemo(() => {
    if (!birthDate) return null;
    const match = t.ageRange.rows.find(
      (row) => birthDate >= row.startDate && birthDate <= row.endDate
    );
    if (match) return { type: 'match' as const, row: match };
    if (birthDate > '2022-07-31') return { type: 'too-young' as const };
    return { type: 'too-old' as const };
  }, [birthDate, t.ageRange.rows]);

  return (
    <>
      {/* ADMISSION 6-STEP JOURNEY */}
      <section id="admission" className="bg-[#E5F3F2] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-widest text-[#00958C] bg-white px-4 py-1.5 rounded-full mb-4 shadow-2xs">
              {t.admission.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1C538A] mb-4">
              {t.admission.heading}
            </h2>
            <p className="text-base sm:text-lg text-slate-600">{t.admission.subtitle}</p>
          </div>

          {/* 6-Step Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {t.admission.steps.map((step, idx) => {
              const Icon = stepIcons[idx % stepIcons.length];
              return (
                <div
                  key={step.step}
                  className="relative bg-white rounded-3xl p-7 shadow-sm border border-[#00958C]/15 hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-[#00958C] text-white flex items-center justify-center shadow-sm">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#00958C] bg-[#E5F3F2] px-3 py-1 rounded-full">
                      STEP 0{step.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#1C538A] mb-1.5">{step.title}</h3>
                  <p className="text-sm font-semibold text-[#00958C] mb-2.5">{step.summary}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.details}</p>
                </div>
              );
            })}
          </div>

          {/* CTA Banner */}
          <div className="rounded-3xl bg-gradient-to-r from-[#00958C] to-[#2397C8] p-7 sm:p-9 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-1.5">
                {t.admission.ctaBannerTitle}
              </h3>
              <p className="text-sky-50/90 text-sm sm:text-base">{t.admission.ctaBannerDesc}</p>
            </div>
            <a
              href="#inquiry-form"
              className="shrink-0 inline-flex items-center gap-2 bg-[#FAA819] hover:bg-[#e5960b] text-white font-semibold px-7 py-3.5 rounded-full shadow-md transition-all"
            >
              <span>{t.admission.ctaBannerBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* AGE RANGE + INTERACTIVE PLACEMENT CALCULATOR */}
      <section id="age-range" className="bg-[#FEF4E5] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-widest text-[#D91C5C] bg-white px-4 py-1.5 rounded-full mb-4 shadow-2xs">
              {t.ageRange.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1C538A] mb-2">
              {t.ageRange.heading}
            </h2>
            <p className="text-base font-semibold text-[#00958C]">
              {t.ageRange.academicYear} • [{t.ageRange.periodLabel}]
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Interactive Age/Grade Finder */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-7 shadow-sm border border-amber-200/80">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-2xl bg-[#FAA819]/15 text-[#FAA819] flex items-center justify-center">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1C538A]">{t.ageRange.calculatorTitle}</h3>
                </div>
              </div>
              <p className="text-sm text-slate-600 mb-5 leading-relaxed">
                {t.ageRange.calculatorSubtitle}
              </p>

              <label
                htmlFor="child-dob"
                className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2"
              >
                {t.ageRange.dobLabel}
              </label>
              <input
                id="child-dob"
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                min="2014-01-01"
                max="2025-12-31"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base font-medium text-[#1C538A] focus:outline-none focus:ring-2 focus:ring-[#2397C8] focus:bg-white transition-all mb-4"
              />

              {/* Result Box */}
              {matchedPlacement && (
                <div
                  className={`rounded-2xl p-4 border text-sm leading-relaxed ${
                    matchedPlacement.type === 'match'
                      ? 'bg-[#E5F3F2] border-[#00958C]/30 text-[#1F5B58]'
                      : 'bg-amber-50 border-amber-200 text-amber-900'
                  }`}
                >
                  {matchedPlacement.type === 'match' ? (
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#00958C] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#00958C]">
                          {t.ageRange.resultPrefix}
                        </div>
                        <div className="text-lg font-bold text-[#1C538A] mt-0.5">
                          {matchedPlacement.row.level}
                        </div>
                        <div className="text-xs text-slate-600 mt-1">
                          {matchedPlacement.row.dateRangeLabel} ({matchedPlacement.row.ageLabel})
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start gap-2.5">
                      <Sparkles className="w-5 h-5 text-[#FAA819] shrink-0 mt-0.5" />
                      <p>
                        {matchedPlacement.type === 'too-young'
                          ? t.ageRange.resultOutOfRangeYoung
                          : t.ageRange.resultOutOfRangeOld}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right: Age Range Table (Reversed Grade 3 -> K1 or K1 -> Grade 3 cleanly grouped) */}
            <div className="lg:col-span-7 space-y-3">
              {[...t.ageRange.rows].reverse().map((row) => {
                const isHighlighted =
                  matchedPlacement?.type === 'match' && matchedPlacement.row.id === row.id;
                const isPrimary = row.category === 'primary';
                return (
                  <div
                    key={row.id}
                    style={
                      isHighlighted
                        ? { backgroundColor: '#00958C', borderColor: '#00958C' }
                        : undefined
                    }
                    className={`rounded-2xl px-5 py-4 border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                      isHighlighted
                        ? 'text-white shadow-md scale-[1.01]'
                        : 'bg-white text-slate-700 border-amber-200/70 hover:border-[#2397C8]/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          isHighlighted
                            ? 'bg-white/20 text-white'
                            : isPrimary
                            ? 'bg-[#E5F5FA] text-[#2397C8]'
                            : 'bg-[#FEF4E5] text-[#FAA819]'
                        }`}
                      >
                        {isPrimary ? (
                          <GraduationCap className="w-5 h-5" />
                        ) : (
                          <Baby className="w-5 h-5" />
                        )}
                      </div>
                      <div>
                        <div
                          className={`font-bold text-base ${
                            isHighlighted ? 'text-white' : 'text-[#1C538A]'
                          }`}
                        >
                          {row.level}
                        </div>
                        <div
                          className={`text-xs ${
                            isHighlighted ? 'text-teal-50' : 'text-slate-500'
                          }`}
                        >
                          {row.dateRangeLabel}
                        </div>
                      </div>
                    </div>

                    <span
                      className={`self-start sm:self-center inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold ${
                        isHighlighted
                          ? 'bg-[#FAA819] text-white'
                          : isPrimary
                          ? 'bg-[#E5F5FA] text-[#1C538A]'
                          : 'bg-[#E5F3F2] text-[#00958C]'
                      }`}
                    >
                      {row.ageLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
