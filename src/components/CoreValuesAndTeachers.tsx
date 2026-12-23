import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Image as ImageIcon, Sparkles, Users, X, ZoomIn } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { CoreValueItem, Language, TeacherMember } from '../i18n/translations';
import { normalizeProfiles, teamPublic } from '../features/teamProfiles';
import { CoreValueAnimalIllustration } from './CoreValueAnimalIllustration';

const ANIMAL_META: Record<
  string,
  Record<Language, { animalName: string; emoji: string; classroomTip: string; tapHint: string }>
> = {
  creativity: {
    th: {
      animalName: 'น้องจิ้งจอกจิตรกร',
      emoji: '🎨',
      classroomTip: 'ในห้องเรียน: น้องๆ ได้วาดภาพ ประดิษฐ์ และเล่าเรื่องจากจินตนาการอย่างอิสระทุกวัน',
      tapHint: 'แตะการ์ดเพื่อทักทายน้องจิ้งจอก!',
    },
    en: {
      animalName: 'Painter Fox',
      emoji: '🎨',
      classroomTip: 'In class: Children paint, craft, and invent stories freely every single day.',
      tapHint: 'Tap card to say hi to Painter Fox!',
    },
    no: {
      animalName: 'Kunstner-reven',
      emoji: '🎨',
      classroomTip: 'I klasserommet: Barna maler, lager kunst og finner på historier hver dag.',
      tapHint: 'Trykk for å hilse på reven!',
    },
    zh: {
      animalName: '小画家狐狸',
      emoji: '🎨',
      classroomTip: '在课堂上：孩子们每天都可以自由绘画、做手工并创编属于自己的故事。',
      tapHint: '点击卡片和小狐狸打招呼！',
    },
  },
  quality: {
    th: {
      animalName: 'น้องนกฮูกยอดเยี่ยม',
      emoji: '⭐',
      classroomTip: 'ในห้องเรียน: คุณครูใส่ใจทุกรายละเอียดเพื่อให้เด็กทุกคนเติบโตอย่างมั่นใจที่สุด',
      tapHint: 'แตะการ์ดเพื่อทักทายน้องนกฮูก!',
    },
    en: {
      animalName: 'Scholar Owl',
      emoji: '⭐',
      classroomTip: 'In class: Attentive teachers nurture every child with Nordic care and excellence.',
      tapHint: 'Tap card to say hi to Scholar Owl!',
    },
    no: {
      animalName: 'Kloke Uglen',
      emoji: '⭐',
      classroomTip: 'I klasserommet: Trygge pedagoger gir hvert barn omsorg og kvalitet i verdensklasse.',
      tapHint: 'Trykk for å hilse på uglen!',
    },
    zh: {
      animalName: '博士小猫头鹰',
      emoji: '⭐',
      classroomTip: '在课堂上：细心的老师以北欧教育标准用心呵护每位孩子的成长。',
      tapHint: '点击卡片和猫头鹰打招呼！',
    },
  },
  truth: {
    th: {
      animalName: 'น้องกวางเรนเดียร์ใจซื่อ',
      emoji: '🧭',
      classroomTip: 'ในห้องเรียน: ฝึกการสื่อสารอย่างตรงไปตรงมา ซื่อสัตย์ และรับฟังกันด้วยความเคารพ',
      tapHint: 'แตะการ์ดเพื่อทักทายน้องกวาง!',
    },
    en: {
      animalName: 'Nordic Reindeer',
      emoji: '🧭',
      classroomTip: 'In class: Kids practice honest communication, trust, and respectful listening.',
      tapHint: 'Tap card to say hi to Reindeer!',
    },
    no: {
      animalName: 'Nordisk Reinsdyr',
      emoji: '🧭',
      classroomTip: 'I klasserommet: Barna øver på ærlighet, tillit og respektfull lytting.',
      tapHint: 'Trykk for å hilse på reinsdyret!',
    },
    zh: {
      animalName: '北欧小驯鹿',
      emoji: '🧭',
      classroomTip: '在课堂上：孩子们学习真诚表达、建立信任并学会尊重地倾听。',
      tapHint: '点击卡片和小驯鹿打招呼！',
    },
  },
  goodness: {
    th: {
      animalName: 'น้องหมีกอดหัวใจ',
      emoji: '💖',
      classroomTip: 'ในห้องเรียน: แบ่งปันของเล่น ช่วยเหลือเพื่อน และส่งต่อความอบอุ่นให้กันเสมอ',
      tapHint: 'แตะการ์ดเพื่อกอดน้องหมี!',
    },
    en: {
      animalName: 'Caring Bear Cub',
      emoji: '💖',
      classroomTip: 'In class: Sharing toys, helping friends, and showing kindness in action.',
      tapHint: 'Tap card to hug Bear Cub!',
    },
    no: {
      animalName: 'Snille Bjørnungen',
      emoji: '💖',
      classroomTip: 'I klasserommet: Dele leker, hjelpe venner og vise godhet i praksis.',
      tapHint: 'Trykk for å klemme bjørnungen!',
    },
    zh: {
      animalName: '暖心抱抱小熊',
      emoji: '💖',
      classroomTip: '在课堂上：乐于分享玩具、主动帮助同伴，用行动传递温暖。',
      tapHint: '点击卡片抱抱小熊！',
    },
  },
  forgiveness: {
    th: {
      animalName: 'น้องกระต่ายสายรุ้ง',
      emoji: '🌈',
      classroomTip: 'ในห้องเรียน: เรียนรู้คำว่าขอโทษและให้อภัย เพื่อเริ่มต้นใหม่ด้วยรอยยิ้มเสมอ',
      tapHint: 'แตะการ์ดเพื่อทักทายน้องกระต่าย!',
    },
    en: {
      animalName: 'Rainbow Bunny',
      emoji: '🌈',
      classroomTip: 'In class: Learning to say sorry, forgive friends, and start fresh with a smile.',
      tapHint: 'Tap card to say hi to Bunny!',
    },
    no: {
      animalName: 'Regnbue-kaninen',
      emoji: '🌈',
      classroomTip: 'I klasserommet: Lære å si unnskyld, tilgi venner og starte på nytt med et smil.',
      tapHint: 'Trykk for å hilse på kaninen!',
    },
    zh: {
      animalName: '彩虹小兔子',
      emoji: '🌈',
      classroomTip: '在课堂上：学会真诚道歉与宽容接纳，微笑着重新出发。',
      tapHint: '点击卡片和小兔子打招呼！',
    },
  },
};

const InteractiveValueCard: React.FC<{
  item: CoreValueItem;
  lang: Language;
  customImage?: string;
}> = ({ item, lang, customImage }) => {
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const meta = ANIMAL_META[item.key]?.[lang] ?? ANIMAL_META.creativity.en;
  const isActive = hovered || expanded;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 10 });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0 });
  };

  const handleClick = () => {
    setExpanded((prev) => !prev);
    setBurstKey((k) => k + 1);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${
          hovered ? -6 : 0
        }px)`,
        transition: hovered ? 'transform 120ms ease-out' : 'transform 350ms ease-out',
        borderColor: isActive ? item.accent : undefined,
      }}
      className="relative w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] bg-white rounded-[2rem] p-6 sm:p-7 shadow-sm hover:shadow-xl border-2 border-amber-100/90 flex flex-col items-center text-center cursor-pointer select-none overflow-hidden"
    >
      {/* Floating Particle Burst on Click */}
      {burstKey > 0 && (
        <div
          key={burstKey}
          className="pointer-events-none absolute top-10 inset-x-0 flex justify-center gap-6 text-xl z-20"
        >
          <span className="animate-particle-pop">{meta.emoji}</span>
          <span className="animate-particle-pop" style={{ animationDelay: '90ms' }}>
            ✨
          </span>
          <span className="animate-particle-pop" style={{ animationDelay: '160ms' }}>
            {meta.emoji}
          </span>
        </div>
      )}

      {/* Animal Name Tag */}
      <span
        className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1 rounded-full mb-3 transition-colors"
        style={{
          backgroundColor: `${item.accent}18`,
          color: item.accent,
        }}
      >
        <span>{meta.emoji}</span>
        <span>{meta.animalName}</span>
      </span>

      {/* Custom Illustrator-Style Cute Animal SVG (or Admin Custom Uploaded Icon) */}
      <div className="w-40 h-40 sm:w-44 sm:h-44 mb-3 flex items-center justify-center">
        {customImage ? (
          <img
            src={customImage}
            alt={item.title}
            className="w-36 h-36 object-contain rounded-3xl drop-shadow-sm"
          />
        ) : (
          <CoreValueAnimalIllustration valueKey={item.key} isActive={isActive} />
        )}
      </div>

      {/* Title & Copy */}
      <h3 className="text-lg font-bold tracking-wide mb-1.5" style={{ color: item.accent }}>
        {item.title}
      </h3>
      <p className="text-sm font-semibold text-[#1C538A] mb-2">{item.subtitle}</p>
      <p className="text-sm text-slate-600 leading-relaxed mb-4">{item.description}</p>

      {/* Interactive Revealable Classroom Tip */}
      <div
        className={`w-full rounded-2xl px-4 py-3 text-xs leading-relaxed transition-all duration-300 ${
          expanded
            ? 'bg-[#E5F5FA] text-[#1C538A] border border-sky-200 font-medium'
            : 'bg-amber-50/80 text-slate-500 border border-amber-100'
        }`}
      >
        {expanded ? (
          <div className="flex items-start gap-2 text-left">
            <Sparkles className="w-4 h-4 text-[#FAA819] shrink-0 mt-0.5" />
            <span>{meta.classroomTip}</span>
          </div>
        ) : (
          <span className="font-semibold">{meta.tapHint}</span>
        )}
      </div>
    </div>
  );
};

const ProfileImage = ({ name, initials, photo, badgeColor }: TeacherMember) => {
  const [failed, setFailed] = useState(false);
  return photo && !failed ? (
    <img src={photo} alt="" loading="lazy" decoding="async" onError={() => setFailed(true)}
      className="h-full w-full object-cover" />
  ) : (
    <div className="grid h-full w-full place-items-center font-bold text-white text-3xl"
      style={{ backgroundColor: badgeColor }} aria-hidden="true">
      {initials || Array.from(name.trim()).slice(0, 2).join('')}
    </div>
  );
};

const ProfileDialog = ({ member, language, onClose }: {member: TeacherMember; language: Language; onClose: () => void}) => {
  const ref = useRef<HTMLDialogElement>(null);
  const copy = teamPublic[language];
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => { if (dialog.open) dialog.close(); document.body.style.overflow = overflow; trigger?.focus(); };
  }, []);
  return <dialog ref={ref} aria-labelledby="kf-profile-name"
    onCancel={e => { e.preventDefault(); onClose(); }}
    onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    className="kf-profile-dialog border-0 p-0 rounded-3xl w-[min(92vw,620px)] max-h-[85dvh] overflow-y-auto shadow-2xl bg-[#fffdf7] text-[#17395b]">
    <article className="relative p-6 sm:p-9">
      <button autoFocus type="button" onClick={onClose} aria-label={copy.close}
        className="absolute right-4 top-4 p-2.5 rounded-full bg-sky-100 hover:bg-sky-200 focus-visible:outline-2 focus-visible:outline-[#1C538A]"><X className="w-5 h-5" /></button>
      <div className="flex gap-5 sm:gap-7 items-center pr-7">
        <div className="w-20 sm:w-28 h-auto aspect-[4/3] shrink-0 overflow-hidden rounded-2xl bg-sky-100"><ProfileImage key={member.photo} {...member}/></div>
        <div className="min-w-0"><p className="text-sm font-semibold text-[#805412] break-words">{member.thaiTitle}</p>
        <h3 id="kf-profile-name" className="mt-1 text-2xl sm:text-3xl font-bold break-words">{member.name}</h3>
        <p className="mt-1 text-base text-[#435a73] break-words">{member.role}</p></div>
      </div>
      {member.bio && <div className="mt-6 border-t border-slate-200 pt-5"><h4 className="font-bold text-sm mb-2">{copy.overview}</h4><p className="whitespace-pre-wrap break-words text-[15px] leading-7 text-slate-700">{member.bio}</p></div>}
    </article>
  </dialog>;
};

export const CoreValuesAndTeachers: React.FC = () => {
  const { t, lang, settings } = useLanguage();
  const [teacherTab, setTeacherTab] = useState<'all' | TeacherMember['group']>('all');
  const [showPosters, setShowPosters] = useState(false);
  const [lightboxImg, setLightboxImg] = useState<{ src: string; title: string } | null>(null);

  const [openProfile, setOpenProfile] = useState<TeacherMember | null>(null);
  const profileCopy = teamPublic[lang];
  const profiles = normalizeProfiles(t.teachers.members);
  const filteredMembers = profiles.filter((m) =>
    teacherTab === 'all' ? true : m.group === teacherTab
  );

  return (
    <>
      {/* 5 CORE VALUES — ILLUSTRATOR CUTE ANIMALS + INTERACTIVE */}
      <section id="values" className="bg-[#FEF4E5] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FAA819] bg-white px-4 py-1.5 rounded-full mb-4 shadow-2xs">
              {t.coreValues.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1C538A] mb-4">
              {t.coreValues.heading}
            </h2>
            <p className="text-base sm:text-lg text-slate-600">{t.coreValues.subtitle}</p>
          </div>

          {/* 5 Interactive Animal Value Cards */}
          <div className="flex flex-wrap justify-center gap-6">
            {t.coreValues.items.map((item) => {
              const overrideMap: Record<string, string> = {
                creativity: settings.media.valCreativity,
                quality: settings.media.valQuality,
                truth: settings.media.valTruth,
                goodness: settings.media.valGoodness,
                forgiveness: settings.media.valForgiveness,
              };
              return (
                <InteractiveValueCard
                  key={item.key}
                  item={item}
                  lang={lang}
                  customImage={overrideMap[item.key]}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* KF BANGKOK TEACHERS */}
      <section id="teachers" className="bg-[#1C538A] py-20 sm:py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FAA819] bg-white/10 px-4 py-1.5 rounded-full mb-4">
              <Users className="w-4 h-4" />
              <span>{t.teachers.eyebrow}</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white mb-4">
              {t.teachers.heading}
            </h2>
            <p className="text-base sm:text-lg text-sky-100/90">{t.teachers.subtitle}</p>
          </div>

          {/* Filter Tabs + Poster Toggle */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
            <div className="inline-flex flex-wrap justify-center gap-1.5 bg-white/10 p-1.5 rounded-full">
              {(
                [
                  { id: 'all', label: t.teachers.tabAll },
                  { id: 'leadership', label: t.teachers.tabLeadership },
                  { id: 'teaching', label: t.teachers.tabTeaching },
                  { id: 'staff', label: profileCopy.staff },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTeacherTab(tab.id)}
                  aria-pressed={teacherTab === tab.id}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    teacherTab === tab.id
                      ? 'bg-[#FAA819] text-white shadow-sm'
                      : 'text-sky-100 hover:bg-white/10'
                  }`}
                >
                  {tab.label.replace(/\s*\(\d+\)\s*$/, '')} <span aria-hidden="true" className="opacity-85">({tab.id === 'all' ? profiles.length : profiles.filter(profile => profile.group === tab.id).length})</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowPosters((prev) => !prev)}
              className="inline-flex items-center gap-2 bg-white/12 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full transition-colors cursor-pointer"
            >
              <ImageIcon className="w-4 h-4 text-[#FAA819]" />
              <span>{showPosters ? t.teachers.hidePostersBtn : t.teachers.viewPostersBtn}</span>
            </button>
          </div>

          {/* Optional Original Illustrated Team Posters */}
          {showPosters && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
              {[
                { src: settings.media.teachersPosterA, title: t.teachers.posterATitle },
                { src: settings.media.teachersPosterB, title: t.teachers.posterBTitle },
              ].map((poster, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setLightboxImg(poster)}
                  className="group relative bg-white/10 border border-white/20 rounded-3xl p-3 text-left overflow-hidden cursor-pointer hover:border-[#FAA819] transition-all"
                >
                  <div className="relative rounded-2xl overflow-hidden">
                    <img
                      src={poster.src}
                      alt={poster.title}
                      className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3 bg-[#1C538A]/85 text-white p-2 rounded-full opacity-90 group-hover:bg-[#FAA819] transition-colors">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-sky-100 mt-3 px-2">{poster.title}</p>
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredMembers.map((member) => (
              <button type="button" key={member.id} aria-haspopup="dialog"
                aria-label={`${profileCopy.details}: ${member.name}`}
                onClick={() => setOpenProfile(member)}
                className="group flex flex-col rounded-3xl border border-white/45 bg-[#fffdf7] text-[#17395b] text-left p-4 shadow-md hover:border-[#FAA819] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#FAA819] motion-safe:transition motion-safe:hover:-translate-y-1">
                <div className="w-full aspect-[4/3] overflow-hidden rounded-2xl bg-sky-100">
                  <ProfileImage key={member.photo} {...member}/>
                </div>
                <div className="px-1 pt-4 pb-1 flex flex-col flex-1 w-full">
                  <span className="text-sm font-bold text-[#805412] break-words">{member.thaiTitle || (member.group === 'staff' ? profileCopy.staff : '')}</span>
                  <span className="text-xl font-bold mt-1 break-words">{member.name}</span>
                  <span className="text-sm text-[#435a73] mt-1 mb-4 break-words">{member.role}</span>
                  <span className="w-full flex justify-between items-center mt-auto text-sm font-bold border-t border-slate-200 pt-3">{profileCopy.details}<ArrowUpRight aria-hidden="true" className="w-4 h-4"/></span>
                </div>
              </button>
            ))}
            {!filteredMembers.length && <p className="col-span-full text-center text-sky-100 py-8">{profileCopy.empty}</p>}
          </div>
        </div>
      </section>

      {openProfile && <ProfileDialog member={openProfile} language={lang} onClose={() => setOpenProfile(null)} />}

      {/* Lightbox Modal for Original Posters */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#1C538A] rounded-3xl p-4 shadow-2xl border border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3 px-2">
              <h3 className="text-white font-bold text-base sm:text-lg">{lightboxImg.title}</h3>
              <button
                type="button"
                onClick={() => setLightboxImg(null)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={lightboxImg.src}
              alt={lightboxImg.title}
              className="w-full h-auto max-h-[80vh] object-contain rounded-2xl"
            />
          </div>
        </div>
      )}
    </>
  );
};
