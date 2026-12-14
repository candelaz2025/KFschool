import React, { useState } from 'react';
import {
  ArrowUp,
  CalendarDays,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  X,
  ZoomIn,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useSectionParallax } from '../hooks/useParallax';
import { useAuth } from '../context/AuthContext';

export const CalendarAndContact: React.FC = () => {
  const { t, settings } = useLanguage();
  const { token, user } = useAuth();
  const [mapZoomed, setMapZoomed] = useState(false);
  const empoweredParallax = useSectionParallax(0.24);

  // Inquiry Form State
  const [parentName, setParentName] = useState('');
  const [phoneOrLine, setPhoneOrLine] = useState('');
  const [email, setEmail] = useState('');
  const [childAgeIdx, setChildAgeIdx] = useState(0);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [inboxMailId, setInboxMailId] = useState<number | null>(null);

  React.useEffect(() => {
    if (user) {
      setParentName((prev) => prev || user.full_name || '');
      setPhoneOrLine((prev) => prev || user.phone || '');
      setEmail((prev) => prev || user.email || '');
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !parentName.trim() || !phoneOrLine.trim()) return;
    setSubmitting(true);
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (token) headers.Authorization = `Bearer ${token}`;
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          parent_name: parentName,
          phone_or_line: phoneOrLine,
          email,
          child_age: t.contact.childAgeOptions[childAgeIdx] || '',
          message,
        }),
      });
      if (res.ok) {
        const data = await res.json().catch(() => null);
        if (data?.inboxMailId) setInboxMailId(Number(data.inboxMailId));
      }
    } catch {
      // fallback silently if offline
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  const resetForm = () => {
    setParentName('');
    setPhoneOrLine('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
  };

  const partners = [
    {
      name: 'Normisjon',
      href: 'https://www.normisjon.no/',
      img: settings.media.partnerNormisjon,
    },
    {
      name: 'Nexus Foundation',
      href: 'https://www.nexusthailand.org/en/',
      img: settings.media.partnerNexus,
    },
    {
      name: 'KF Skolen',
      href: 'https://kfskolen.no/',
      img: settings.media.partnerKfskolen,
    },
    {
      name: 'Nexus Christian Church Bangkok',
      href: 'https://www.facebook.com/NexusBangkok',
      img: settings.media.partnerNxbangkok,
    },
  ];

  const googleMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=77+Ramindra+51+Alley+Tha+Raeng+Bang+Khen+Bangkok+10230';

  return (
    <>
      {/* EVERY CHILD EMPOWERED BANNER WITH PARALLAX */}
      <section
        ref={empoweredParallax.ref}
        className="relative h-64 sm:h-80 md:h-96 overflow-hidden bg-[#1C538A]"
      >
        <img
          src={settings.media.empoweredBanner}
          alt="Every Child Empowered at KF Bangkok"
          style={{ transform: `translate3d(0, ${empoweredParallax.offset}px, 0) scale(1.22)` }}
          className="w-full h-full object-cover object-center will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#133B63]/85 via-[#1C538A]/45 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div className="max-w-3xl">
            <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FAA819] bg-black/25 backdrop-blur-xs px-4 py-1.5 rounded-full mb-3">
              {t.empowered.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white drop-shadow-sm mb-3">
              {t.empowered.heading}
            </h2>
            <p className="text-sky-50/95 text-base sm:text-lg max-w-2xl mx-auto">
              {t.empowered.subheading}
            </p>
          </div>
        </div>
      </section>

      {/* ACADEMIC CALENDAR 2025/2026 */}
      <section id="calendar" className="bg-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
            <div className="text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#2397C8] bg-[#E5F5FA] px-4 py-1.5 rounded-full mb-3">
                <CalendarDays className="w-4 h-4" />
                <span>{t.calendar.eyebrow}</span>
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#1C538A] mb-1">
                {t.calendar.heading}
              </h2>
              <p className="text-sm sm:text-base font-medium text-slate-500">
                [{t.calendar.periodLabel}]
              </p>
            </div>

            {/* Mascots Badge */}
            <div className="flex items-center gap-4 bg-[#FEF4E5] border border-amber-200/80 rounded-3xl px-5 py-3 shadow-xs">
              <img
                src={settings.media.mascotEnrolment}
                alt="Enrolment Now Open"
                className="w-16 h-16 object-contain"
              />
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#D91C5C]">
                  {t.calendar.enrolmentBubble}
                </div>
                <div className="text-sm font-bold text-[#1C538A]">
                  {t.calendar.academicYear}
                </div>
              </div>
              <img
                src={settings.media.mascotSun}
                alt="Sun mascot"
                className="w-12 h-12 object-contain animate-float-slow"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.calendar.periods.map((period) => (
              <div
                key={period.id}
                className="rounded-3xl bg-[#FEF4E5]/65 border border-amber-200/70 p-7 flex flex-col justify-between hover:shadow-md transition-all"
              >
                <div>
                  <span
                    className="inline-block text-xs font-bold uppercase tracking-wider text-white px-3.5 py-1 rounded-full mb-4"
                    style={{ backgroundColor: period.accent }}
                  >
                    {period.badge}
                  </span>
                  <h3 className="text-2xl font-bold text-[#1C538A]">{period.title}</h3>
                  {period.subtitle && (
                    <p className="text-sm font-medium text-slate-500 mt-0.5">{period.subtitle}</p>
                  )}
                </div>

                <div className="mt-6 space-y-3">
                  {period.quarters.map((q, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl p-4 border border-amber-100 shadow-2xs"
                    >
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">
                        {q.label}
                      </div>
                      <div className="text-sm sm:text-base font-bold text-[#1C538A]">
                        {q.dates}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT US + INQUIRY FORM + ILLUSTRATED MAP */}
      <section id="contact" className="bg-[#B2E0EF]/55 py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-widest text-[#1C538A] bg-white px-4 py-1.5 rounded-full mb-4 shadow-2xs">
              {t.contact.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1C538A] mb-3">
              {t.contact.heading}
            </h2>
            <p className="text-base sm:text-lg text-slate-700">{t.contact.subtitle}</p>
          </div>

          {/* 3 Contact Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Location */}
            <div className="bg-white rounded-3xl p-7 shadow-sm border border-sky-100 flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-[#E5F5FA] text-[#2397C8] flex items-center justify-center mb-4">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#1C538A] mb-2">
                  {t.contact.locationTitle}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {t.contact.address}
                </p>
              </div>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#00958C] hover:text-[#1C538A] transition-colors"
              >
                <span>{t.contact.openGoogleMaps}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-3xl p-7 shadow-sm border border-sky-100">
              <div className="w-11 h-11 rounded-2xl bg-[#FEF4E5] text-[#FAA819] flex items-center justify-center mb-4">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#1C538A] mb-2">{t.contact.hoursTitle}</h3>
              <p className="text-base font-semibold text-slate-700">{t.contact.hours}</p>
            </div>

            {/* Direct Channels */}
            <div className="bg-white rounded-3xl p-7 shadow-sm border border-sky-100">
              <div className="w-11 h-11 rounded-2xl bg-[#E5F3F2] text-[#00958C] flex items-center justify-center mb-4">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#1C538A] mb-3">{t.contact.channelsTitle}</h3>
              <div className="space-y-2.5 text-sm">
                <a
                  href="tel:+66973452525"
                  className="flex items-center gap-2.5 text-slate-700 hover:text-[#2397C8] font-medium"
                >
                  <Phone className="w-4 h-4 text-[#2397C8] shrink-0" />
                  <span>+66 97 345 2525</span>
                </a>
                <a
                  href="https://lin.ee/a5MK1PG"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-slate-700 hover:text-[#06C755] font-medium"
                >
                  <MessageCircle className="w-4 h-4 text-[#06C755] shrink-0" />
                  <span>LINE: @KFBangkok</span>
                </a>
                <a
                  href="mailto:KFBangkok@nexusfellowship.com"
                  className="flex items-center gap-2.5 text-slate-700 hover:text-[#2397C8] font-medium break-all"
                >
                  <Mail className="w-4 h-4 text-[#D91C5C] shrink-0" />
                  <span>KFBangkok@nexusfellowship.com</span>
                </a>
              </div>
            </div>
          </div>

          {/* Inquiry Form + Illustrated Campus Map */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Inquiry Form */}
            <div
              id="inquiry-form"
              className="lg:col-span-5 bg-white rounded-3xl p-7 sm:p-8 shadow-md border border-sky-100"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-[#1C538A] mb-1.5">
                {t.contact.formTitle}
              </h3>
              <p className="text-sm text-slate-600 mb-6">{t.contact.formSubtitle}</p>

              {submitted ? (
                <div className="rounded-2xl bg-[#E5F3F2] border border-[#00958C]/25 p-6 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#00958C] mx-auto mb-3" />
                  <h4 className="text-lg font-bold text-[#1C538A] mb-2">
                    {t.contact.submittedTitle}
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed mb-5">
                    {t.contact.submittedDesc}
                  </p>
                  {inboxMailId && (
                    <div className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold px-3.5 py-1.5 rounded-full mb-4">
                      <Mail className="w-3.5 h-3.5" />
                      <span>Delivered to Admissions Inbox Mail #{inboxMailId}</span>
                    </div>
                  )}
                  <div className="flex flex-wrap justify-center gap-3">
                    <a
                      href="https://lin.ee/a5MK1PG"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#06C755] text-white font-semibold text-sm px-5 py-2.5 rounded-full"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>LINE @KFBangkok</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="text-sm font-semibold text-[#1C538A] hover:underline px-4 py-2 cursor-pointer"
                    >
                      {t.contact.sendAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5">
                      {t.contact.parentName} *
                    </label>
                    <input
                      type="text"
                      required
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      placeholder={t.contact.parentNamePlaceholder}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2397C8] focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">
                        {t.contact.phoneOrLine} *
                      </label>
                      <input
                        type="text"
                        required
                        value={phoneOrLine}
                        onChange={(e) => setPhoneOrLine(e.target.value)}
                        placeholder={t.contact.phoneOrLinePlaceholder}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2397C8] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1.5">
                        {t.contact.emailField}
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.contact.emailPlaceholder}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2397C8] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5">
                      {t.contact.childAge}
                    </label>
                    <select
                      value={childAgeIdx}
                      onChange={(e) => setChildAgeIdx(Number(e.target.value))}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2397C8] focus:bg-white"
                    >
                      {t.contact.childAgeOptions.map((opt, idx) => (
                        <option key={idx} value={idx}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5">
                      {t.contact.messageLabel}
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.contact.messagePlaceholder}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2397C8] focus:bg-white resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#FAA819] hover:bg-[#e5960b] text-white font-bold py-3.5 rounded-xl shadow-sm hover:shadow transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{t.contact.submitBtn}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Illustrated Campus Map */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-6 shadow-md border border-sky-100 flex flex-col justify-between">
              <div className="mb-4 px-1">
                <h3 className="text-xl font-bold text-[#1C538A] mb-1">{t.contact.mapTitle}</h3>
                <p className="text-sm text-slate-600">{t.contact.mapSubtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setMapZoomed(true)}
                className="group relative rounded-2xl overflow-hidden border border-sky-100 cursor-pointer flex-1 bg-[#E5F5FA]"
              >
                <img
                  src={settings.media.campusMap}
                  alt="KF Bangkok Campus Map"
                  className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-[#1C538A]/90 text-white text-xs font-semibold px-3.5 py-2 rounded-full shadow-md group-hover:bg-[#FAA819] transition-colors">
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>Zoom</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* THE COLLABORATION */}
      <section className="bg-[#80CCE4] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#1C538A] bg-white/80 px-4 py-1.5 rounded-full mb-3">
            {t.collaboration.eyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1C538A] mb-2">
            {t.collaboration.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#133B63]/85 max-w-2xl mx-auto mb-10">
            {t.collaboration.subtitle}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 items-center">
            {partners.map((p) => (
              <a
                key={p.name}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#1C538A]/20 hover:bg-[#1C538A]/30 backdrop-blur-xs border border-white/30 rounded-2xl p-5 flex flex-col items-center justify-center gap-2 transition-all hover:-translate-y-0.5"
              >
                <img
                  src={p.img}
                  alt={p.name}
                  className="h-12 sm:h-14 w-auto object-contain"
                />
                <span className="text-xs font-semibold text-white/95">{p.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#1C538A] text-white pt-14 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
            <div className="md:col-span-5">
              <img
                src={settings.media.logoWhite}
                alt="KF Bangkok"
                className="h-10 w-auto mb-4"
              />
              <p className="text-sm text-sky-100/85 leading-relaxed max-w-sm">
                {t.footer.tagline}
              </p>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-bold text-sm uppercase tracking-wider text-[#FAA819] mb-4">
                {t.footer.quickLinks}
              </h4>
              <ul className="space-y-2 text-sm text-sky-100/85">
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    {t.nav.about}
                  </a>
                </li>
                <li>
                  <a href="#curriculum" className="hover:text-white transition-colors">
                    {t.nav.curriculum}
                  </a>
                </li>
                <li>
                  <a href="#teachers" className="hover:text-white transition-colors">
                    {t.nav.teachers}
                  </a>
                </li>
                <li>
                  <a href="#admission" className="hover:text-white transition-colors">
                    {t.nav.admission}
                  </a>
                </li>
                <li>
                  <a href="#calendar" className="hover:text-white transition-colors">
                    {t.nav.calendar}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="font-bold text-sm uppercase tracking-wider text-[#FAA819] mb-4">
                {t.footer.contactHeading}
              </h4>
              <ul className="space-y-2 text-sm text-sky-100/85">
                <li>{t.contact.address}</li>
                <li>
                  <a href="tel:+66973452525" className="hover:text-white">
                    Tel: +66 97 345 2525
                  </a>
                </li>
                <li>
                  <a
                    href="https://lin.ee/a5MK1PG"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    LINE: @KFBangkok
                  </a>
                </li>
                <li>
                  <a href="mailto:KFBangkok@nexusfellowship.com" className="hover:text-white">
                    KFBangkok@nexusfellowship.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sky-100/75">
            <p>{t.footer.copyright}</p>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-[#FAA819] text-white px-4 py-2 rounded-full transition-colors font-semibold"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Top</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Map Lightbox Modal */}
      {mapZoomed && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setMapZoomed(false)}
        >
          <div
            className="relative max-w-5xl w-full bg-white rounded-3xl p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3 px-2">
              <h3 className="text-[#1C538A] font-bold text-base sm:text-lg">
                {t.contact.mapTitle}
              </h3>
              <button
                type="button"
                onClick={() => setMapZoomed(false)}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                aria-label="Close map"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={settings.media.campusMap}
              alt="KF Bangkok Campus Map"
              className="w-full h-auto max-h-[80vh] object-contain rounded-2xl"
            />
          </div>
        </div>
      )}
    </>
  );
};
