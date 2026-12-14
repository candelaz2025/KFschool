import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Circle,
  ClipboardList,
  Compass,
  HelpCircle,
  LogIn,
  LogOut,
  Play,
  Save,
  Settings,
  ShieldCheck,
  Sparkles,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';

interface InquiryItem {
  id: number;
  parent_name: string;
  phone_or_line: string;
  child_age: string;
  message: string;
  status: string;
  admin_notes: string;
  created_at: string;
}

interface MemberPortalModalProps {
  open: boolean;
  onClose: () => void;
  onOpenAdminCms: () => void;
}

const STATUS_BADGE: Record<string, string> = {
  new: 'bg-sky-100 text-sky-800',
  contacted: 'bg-amber-100 text-amber-800',
  scheduled: 'bg-purple-100 text-purple-800',
  enrolled: 'bg-emerald-100 text-emerald-800',
};

export const MemberPortalModal: React.FC<MemberPortalModalProps> = ({
  open,
  onClose,
  onOpenAdminCms,
}) => {
  const { user, token, login, register, logout, updateProfile } = useAuth();
  const { lang } = useLanguage();
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [childName, setChildName] = useState('');
  const [childGrade, setChildGrade] = useState('Kindergarten 1 (3–4 yrs)');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const [myInquiries, setMyInquiries] = useState<InquiryItem[]>([]);

  // Member Onboarding & Interactive 4-Step Walkthrough state
  const [memberTourStep, setMemberTourStep] = useState<number | null>(null);
  const [memberTourDone, setMemberTourDone] = useState<boolean>(() => {
    try {
      return localStorage.getItem('kf-member-tour-done') === 'true';
    } catch {
      return false;
    }
  });
  const [onboardingDismissed, setOnboardingDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('kf-member-onboarding-dismissed') === 'true';
    } catch {
      return false;
    }
  });
  const [openMemberFaq, setOpenMemberFaq] = useState<number | null>(null);

  useEffect(() => {
    if (user) {
      setFullName(user.full_name || '');
      setPhone(user.phone || '');
      setChildName(user.child_name || '');
      setChildGrade(user.child_grade || '');
    }
  }, [user]);

  useEffect(() => {
    if (!open || !user || !token) return;
    fetch('/api/inquiries', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.inquiries) setMyInquiries(data.inquiries);
      })
      .catch(() => {});
  }, [open, user, token]);

  if (!open) return null;

  const isTh = lang === 'th';
  const isZh = lang === 'zh';
  const isNo = lang === 'no';
  const pick = (th: string, en: string, no: string, zh: string) =>
    isTh ? th : isZh ? zh : isNo ? no : en;

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    const res =
      authTab === 'login'
        ? await login(email, password)
        : await register({ email, password, fullName, phone, childName, childGrade });
    setSaving(false);
    if (!res.ok) {
      setError(res.error || 'Error');
    } else if (authTab === 'register') {
      // Automatically launch the interactive 4-step tour for newly registered members
      setOnboardingDismissed(false);
      setMemberTourStep(0);
    }
  };

  const completeMemberTour = () => {
    setMemberTourStep(null);
    setMemberTourDone(true);
    try {
      localStorage.setItem('kf-member-tour-done', 'true');
    } catch {
      // ignore storage errors
    }
  };

  const toggleOnboardingDismissed = (dismiss: boolean) => {
    setOnboardingDismissed(dismiss);
    try {
      localStorage.setItem('kf-member-onboarding-dismissed', String(dismiss));
    } catch {
      // ignore storage errors
    }
  };

  const jumpToSection = (sectionId: string) => {
    onClose();
    setTimeout(() => {
      const el = document.getElementById(sectionId) || document.getElementById('contact');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  const MEMBER_TOUR_STEPS = [
    {
      target: 'account' as const,
      title: pick(
        'ขั้นที่ 1/5 — ยินดีต้อนรับสู่พื้นที่สมาชิก KF Bangkok',
        'Step 1/5 — Welcome to Your Member Portal',
        'Steg 1/5 — Velkommen til Medlemsportalen',
        '第 1/5 步 — 欢迎来到 KF Bangkok 会员中心'
      ),
      desc: pick(
        'ที่นี่คือศูนย์รวมข้อมูลสำหรับผู้ปกครอง คุณสามารถดูสิทธิ์บัญชี (Parent / Teacher / Admin) และเข้าถึงระบบจัดการได้จากแถบด้านบนนี้',
        'This is your family hub at KF Bangkok. View your account role (Parent / Teacher / Admin) and access quick tools right from this top banner.',
        'Dette er familieportalen din hos KF Bangkok. Se kontorollen din og få rask tilgang til viktige verktøy her.',
        '这里是您的 KF Bangkok 家庭中心。您可以查看账户角色（家长 / 教师 / 管理员）并快速使用各项功能。'
      ),
    },
    {
      target: 'profile' as const,
      title: pick(
        'ขั้นที่ 2/5 — กรอกข้อมูลผู้ปกครองและบุตรหลาน',
        'Step 2/5 — Complete Parent & Child Profile',
        'Steg 2/5 — Fyll ut foreldre- og barneprofil',
        '第 2/5 步 — 完善家长与孩子资料'
      ),
      desc: pick(
        'บันทึกเบอร์โทร / LINE ชื่อเล่นน้อง และระดับชั้นที่สนใจ ระบบจะช่วยกรอกข้อมูลให้อัตโนมัติเมื่อคุณนัดเยี่ยมชมโรงเรียน',
        'Save your Phone / LINE, child name, and preferred grade. Your details automatically pre-fill our Campus Visit booking form to save time.',
        'Lagre telefon/LINE, barnets navn og ønsket trinn. Informasjonen fylles automatisk inn når du bestiller skolebesøk.',
        '保存您的电话 / LINE、孩子姓名和意向年级。预约校园参观时，系统将自动为您填写信息。'
      ),
    },
    {
      target: 'inquiries' as const,
      title: pick(
        'ขั้นที่ 3/5 — ส่งตรงถึง Admissions Inbox Mail & ติดตามสถานะสด',
        'Step 3/5 — Instant Inbox Mail Delivery & Live Status Tracker',
        'Steg 3/5 — Direkte til Innboks og sanntidssporing',
        '第 3/5 步 — 直达招生收件箱与实时进度追踪'
      ),
      desc: pick(
        'ทุกคำขอนัดเยี่ยมชมจะถูกส่งตรงเข้า Admissions Inbox Mail พร้อมหมายเลขอ้างอิง (#ID) และแสดงสถานะสด (New → Contacted → Scheduled → Enrolled) พร้อมข้อความตอบกลับจากทีมรับสมัคร',
        'Every campus visit inquiry is delivered straight to our Admissions Inbox Mail with a tracking #ID, live status updates (New → Contacted → Scheduled → Enrolled), and direct admissions replies.',
        'Alle forespørsler leveres direkte til vår innboks med sporingsnummer og oppdatert status i sanntid.',
        '每次校园参观预约都会直达招生收件箱并生成编号（#ID），实时更新状态并显示招生老师的回复。'
      ),
    },
    {
      target: 'aichat' as const,
      title: pick(
        'ขั้นที่ 4/5 — แชตกับน้อง Wilhelm AI มุมขวาล่าง, LINE OA & Facebook',
        'Step 4/5 — Ask Wilhelm AI Mascot, LINE OA & Facebook Messenger',
        'Steg 4/5 — Chat med Wilhelm AI, LINE OA & Facebook',
        '第 4/5 步 — 右下角 Wilhelm AI 吉祥物、LINE OA 与 Facebook'
      ),
      desc: pick(
        'มีคำถามด่วน? กดไอคอนน้องมาสคอต Wilhelm AI ที่มุมขวาล่างเพื่อสอบถามหลักสูตรนอร์เวย์ LK20, อาหารออร์แกนิก & PM2.5 ได้ตลอด 24 ชม. หรือกดเชื่อมต่อไปคุยกับเจ้าหน้าที่ผ่าน LINE OA และ Facebook ได้ในคลิกเดียว!',
        'Have a quick question? Click the floating Wilhelm AI Mascot at the bottom-right corner anytime for 4-language answers on LK20, organic meals & PM2.5 safety — or jump straight into LINE OA or Facebook Messenger in 1 click!',
        'Har du spørsmål? Klikk på Wilhelm AI nederst til høyre for svar på 4 språk, eller koble direkte til LINE OA og Facebook!',
        '有疑问？随时点击右下角 Wilhelm AI 吉祥物图标咨询 4 语言学校信息，或一键转接 LINE OA 与 Facebook 人工客服！'
      ),
    },
    {
      target: 'ready' as const,
      title: pick(
        'ขั้นที่ 5/5 — พร้อมเริ่มต้นกับ KF Familien แล้ว!',
        'Step 5/5 — Ready to Explore KF Bangkok!',
        'Steg 5/5 — Klar til å utforske KF Bangkok!',
        '第 5/5 步 — 开启您的 KF Bangkok 之旅！'
      ),
      desc: pick(
        'คุณพร้อมใช้งานแล้ว! สามารถกดปุ่มด้านล่างเพื่อไปที่ฟอร์มนัดเยี่ยมชมโรงเรียน หรือกดเสร็จสิ้นเพื่อปิดทัวร์นี้ได้ทันที',
        'You are all set! Click below to jump straight to our Campus Visit booking form, or finish this tour and explore at your own pace.',
        'Alt er klart! Klikk nedenfor for å bestille skolebesøk, eller avslutt omvisningen for å utforske videre.',
        '一切准备就绪！点击下方按钮即可直接预约校园参观，或完成本次导览自由浏览。'
      ),
    },
  ];

  const profileCompleted = Boolean(user && (user.phone?.trim() || user.child_name?.trim()));
  const inquirySubmitted = myInquiries.length > 0;
  const onboardingItems = [
    {
      id: 'account',
      done: Boolean(user),
      label: pick(
        'สร้างบัญชีและเข้าสู่ระบบสมาชิก',
        'Create & sign in to your member account',
        'Opprett og logg inn på medlemskontoen',
        '创建并登录会员账号'
      ),
    },
    {
      id: 'profile',
      done: profileCompleted,
      label: pick(
        'กรอกเบอร์โทร / LINE และชื่อเล่นน้อง',
        'Fill in Phone / LINE & Child Name',
        'Fyll ut telefon / LINE og barnets navn',
        '填写电话 / LINE 与孩子姓名'
      ),
      actionLabel: pick('กรอกเลย', 'Update', 'Oppdater', '去填写'),
      onAction: () => {
        document.getElementById('member-profile-section')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      },
    },
    {
      id: 'inquiry',
      done: inquirySubmitted,
      label: pick(
        'ส่งคำขอนัดเยี่ยมชมโรงเรียน / สอบถาม',
        'Book a Campus Visit / Submit Inquiry',
        'Bestill skolebesøk / Send forespørsel',
        '提交校园参观预约 / 咨询'
      ),
      actionLabel: pick('นัดเยี่ยมชม →', 'Book Visit →', 'Bestill besøk →', '预约参观 →'),
      onAction: () => jumpToSection('contact'),
    },
    {
      id: 'tour',
      done: memberTourDone,
      label: pick(
        'ชมทัวร์แนะนำการใช้งานสมาชิก (5 ขั้น)',
        'Complete the 5-Step Member Tour',
        'Fullfør 5-stegs medlemstur',
        '完成 5 步会员互动导览'
      ),
      actionLabel: pick('เริ่มทัวร์', 'Start Tour', 'Start tur', '开始导览'),
      onAction: () => setMemberTourStep(0),
    },
  ];
  const completedCount = onboardingItems.filter((item) => item.done).length;
  const completionPct = Math.round((completedCount / onboardingItems.length) * 100);
  const activeTourTarget = memberTourStep !== null ? MEMBER_TOUR_STEPS[memberTourStep]?.target : null;

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg('');
    const res = await updateProfile({
      full_name: fullName,
      phone,
      child_name: childName,
      child_grade: childGrade,
    });
    setSaving(false);
    if (res.ok) {
      setSavedMsg(isTh ? 'บันทึกข้อมูลเรียบร้อยแล้ว!' : 'Profile saved!');
      setTimeout(() => setSavedMsg(''), 2500);
    } else {
      setError(res.error || 'Update failed');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-sky-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-gradient-to-r from-[#1C538A] to-[#2397C8] px-6 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5">
            <User className="w-5 h-5 text-[#FAA819]" />
            <h2 className="font-bold text-lg">
              {user
                ? pick('พื้นที่สมาชิก KF Bangkok', 'KF Bangkok Member Portal', 'KF Bangkok Medlemsportal', 'KF Bangkok 会员中心')
                : pick('สมัครสมาชิก / เข้าสู่ระบบ (สำหรับบุคคลทั่วไป)', 'Public Member Sign In / Register', 'Logg inn / Registrer deg', '公众会员登录 / 注册')}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {user && (
              <button
                type="button"
                onClick={() => setMemberTourStep(0)}
                className="inline-flex items-center gap-1.5 bg-[#FAA819] hover:bg-[#e5960b] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-xs cursor-pointer transition-colors"
              >
                <Play className="w-3.5 h-3.5" />
                <span>{pick('ทัวร์แนะนำ', 'Member Tour', 'Omvisning', '会员导览')}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {!user ? (
            <>
              {/* Quick Demo Login Helpers */}
              <div className="bg-[#E5F5FA] border border-sky-200 rounded-2xl p-4 mb-5">
                <div className="text-xs font-bold text-[#1C538A] uppercase tracking-wider mb-2">
                  {isTh ? 'ทดลองเข้าสู่ระบบด่วน (Demo Accounts)' : 'Quick Demo Accounts'}
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthTab('login');
                      setEmail('admin@kfbangkok.com');
                      setPassword('admin1234');
                    }}
                    className="inline-flex items-center gap-1.5 bg-[#1C538A] hover:bg-[#143d66] text-white text-xs font-semibold px-3.5 py-2 rounded-xl cursor-pointer"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#FAA819]" />
                    <span>Admin CMS (admin@kfbangkok.com)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthTab('login');
                      setEmail('parent@kfbangkok.com');
                      setPassword('parent1234');
                    }}
                    className="inline-flex items-center gap-1.5 bg-[#00958C] hover:bg-[#007a73] text-white text-xs font-semibold px-3.5 py-2 rounded-xl cursor-pointer"
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>Parent Member (parent@kfbangkok.com)</span>
                  </button>
                </div>
              </div>

              {/* Login / Register Tabs */}
              <div className="flex gap-2 bg-slate-100 p-1 rounded-xl mb-5">
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('login');
                    setError('');
                  }}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold cursor-pointer ${
                    authTab === 'login' ? 'bg-white text-[#1C538A] shadow-xs' : 'text-slate-600'
                  }`}
                >
                  <LogIn className="w-4 h-4" />
                  <span>{pick('เข้าสู่ระบบ', 'Sign In', 'Logg inn', '登录')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('register');
                    setError('');
                  }}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold cursor-pointer ${
                    authTab === 'register' ? 'bg-white text-[#1C538A] shadow-xs' : 'text-slate-600'
                  }`}
                >
                  <UserPlus className="w-4 h-4" />
                  <span>{pick('สมัครสมาชิกใหม่', 'Register', 'Registrer ny bruker', '注册新会员')}</span>
                </button>
              </div>

              {error && (
                <div className="mb-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold px-4 py-3">
                  {error}
                </div>
              )}

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {authTab === 'register' && (
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      {isTh ? 'ชื่อ-นามสกุลผู้ปกครอง' : 'Full Name'} *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="เช่น คุณสมหญิง ใจดี"
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      {isTh ? 'รหัสผ่าน' : 'Password'} *
                    </label>
                    <input
                      type="password"
                      required
                      minLength={4}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
                    />
                  </div>
                </div>

                {authTab === 'register' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        {isTh ? 'เบอร์โทร / LINE' : 'Phone / LINE'}
                      </label>
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        {isTh ? 'ชื่อเล่นน้อง' : 'Child Name'}
                      </label>
                      <input
                        type="text"
                        value={childName}
                        onChange={(e) => setChildName(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        {isTh ? 'ระดับชั้น' : 'Grade'}
                      </label>
                      <input
                        type="text"
                        value={childGrade}
                        onChange={(e) => setChildGrade(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={saving}
                  className="w-full bg-[#FAA819] hover:bg-[#e5960b] text-white font-bold py-3 rounded-xl shadow-sm cursor-pointer disabled:opacity-60"
                >
                  {saving
                    ? '...'
                    : authTab === 'login'
                    ? isTh
                      ? 'เข้าสู่ระบบ'
                      : 'Sign In'
                    : isTh
                    ? 'สร้างบัญชีสมาชิก'
                    : 'Create Member Account'}
                </button>
              </form>
            </>
          ) : (
            <div className="space-y-6">
              {/* Interactive 4-Step Member Walkthrough Banner */}
              {memberTourStep !== null && MEMBER_TOUR_STEPS[memberTourStep] && (
                <div className="rounded-2xl bg-gradient-to-br from-[#FEF4E5] via-white to-[#E5F5FA] border-2 border-[#FAA819] p-4 shadow-md">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FAA819] bg-[#FEF4E5] border border-amber-200 px-2.5 py-0.5 rounded-full">
                      <Sparkles className="w-3 h-3" />
                      <span>{pick('ทัวร์แนะนำสมาชิก', 'Member Walkthrough', 'Medlemsguide', '会员互动导览')}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setMemberTourStep(null)}
                      className="p-1 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
                      aria-label="Close member tour"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#1C538A] mb-1">
                    {MEMBER_TOUR_STEPS[memberTourStep].title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3.5">
                    {MEMBER_TOUR_STEPS[memberTourStep].desc}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      disabled={memberTourStep === 0}
                      onClick={() => setMemberTourStep((s) => Math.max(0, (s ?? 0) - 1))}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                    >
                      ← {pick('ย้อนกลับ', 'Back', 'Tilbake', '上一步')}
                    </button>
                    <div className="flex items-center gap-1.5">
                      {MEMBER_TOUR_STEPS.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setMemberTourStep(idx)}
                          aria-label={`Step ${idx + 1}`}
                          className={`h-2 rounded-full transition-all cursor-pointer ${
                            idx === memberTourStep ? 'w-5 bg-[#FAA819]' : 'w-2 bg-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      {memberTourStep === MEMBER_TOUR_STEPS.length - 1 ? (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              completeMemberTour();
                              jumpToSection('contact');
                            }}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#FAA819] hover:bg-[#e5960b] text-white cursor-pointer"
                          >
                            <span>{pick('นัดเยี่ยมชมเลย', 'Book a Visit', 'Bestill besøk', '立即预约')}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={completeMemberTour}
                            className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#00958C] hover:bg-[#007a73] text-white cursor-pointer"
                          >
                            {pick('เสร็จสิ้น ✓', 'Finish ✓', 'Ferdig ✓', '完成 ✓')}
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setMemberTourStep((s) =>
                              Math.min(MEMBER_TOUR_STEPS.length - 1, (s ?? 0) + 1)
                            )
                          }
                          className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#1C538A] hover:bg-[#143d66] text-white cursor-pointer"
                        >
                          {pick('ถัดไป →', 'Next →', 'Neste →', '下一步 →')}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Logged-in User Banner */}
              <div
                className={`flex flex-wrap items-center justify-between gap-4 bg-[#E5F5FA] rounded-2xl p-4 border border-sky-200 transition-all ${
                  activeTourTarget === 'account' ? 'ring-2 ring-[#FAA819] ring-offset-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#1C538A] text-base">{user.full_name}</span>
                    <span className="text-[11px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-[#1C538A] text-white">
                      {user.role}
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">{user.email}</div>
                </div>
                <div className="flex items-center gap-2">
                  {user.role === 'admin' && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenAdminCms();
                      }}
                      className="inline-flex items-center gap-1.5 bg-[#1C538A] hover:bg-[#143d66] text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer"
                    >
                      <Settings className="w-3.5 h-3.5 text-[#FAA819]" />
                      <span>{isTh ? 'เปิดระบบ Admin CMS' : 'Open Admin CMS'}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={logout}
                    className="inline-flex items-center gap-1.5 bg-white hover:bg-rose-50 text-rose-600 border border-rose-200 text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{isTh ? 'ออกจากระบบ' : 'Sign Out'}</span>
                  </button>
                </div>
              </div>

              {/* Member Onboarding Checklist */}
              {onboardingDismissed ? (
                <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs">
                  <span className="inline-flex items-center gap-2 font-semibold text-slate-600">
                    <Compass className="w-4 h-4 text-[#2397C8]" />
                    <span>
                      {pick('เช็กลิสต์เริ่มต้นสำหรับสมาชิก', 'Member Onboarding Checklist', 'Kom i gang-sjekkliste', '会员入门清单')}{' '}
                      ({completedCount}/{onboardingItems.length})
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleOnboardingDismissed(false)}
                    className="text-[#1C538A] font-bold hover:underline cursor-pointer"
                  >
                    {pick('แสดงเช็กลิสต์', 'Show Checklist', 'Vis sjekkliste', '展开清单')}
                  </button>
                </div>
              ) : (
                <div className="rounded-2xl border border-sky-200 bg-gradient-to-br from-white to-[#F4FAFC] p-4 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <Compass className="w-4 h-4 text-[#2397C8]" />
                        <h3 className="text-sm font-bold text-[#1C538A]">
                          {pick(
                            'เริ่มต้นใช้งาน KF Bangkok (Member Onboarding)',
                            'Getting Started — Member Onboarding',
                            'Kom i gang — Medlemsveiledning',
                            '新手入门 — 会员欢迎清单'
                          )}
                        </h3>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {completedCount === onboardingItems.length
                          ? pick(
                              'ยอดเยี่ยม! คุณทำครบทุกขั้นตอนเริ่มต้นแล้ว 🎉',
                              'Awesome! You have completed all onboarding steps 🎉',
                              'Flott! Du har fullført alle oppstartsstegene 🎉',
                              '太棒了！您已完成所有入门步骤 🎉'
                            )
                          : pick(
                              `ทำไปแล้ว ${completedCount} จาก ${onboardingItems.length} ขั้นตอน (${completionPct}%)`,
                              `${completedCount} of ${onboardingItems.length} steps completed (${completionPct}%)`,
                              `${completedCount} av ${onboardingItems.length} steg fullført (${completionPct}%)`,
                              `已完成 ${completedCount} / ${onboardingItems.length} 步 (${completionPct}%)`
                            )}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleOnboardingDismissed(true)}
                      className="text-[11px] font-semibold text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      {pick('ซ่อนไว้ก่อน', 'Hide', 'Skjul', '收起')}
                    </button>
                  </div>

                  {/* Progress Bar */}
                  <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#2397C8] to-[#00958C] transition-all duration-300"
                      style={{ width: `${completionPct}%` }}
                    />
                  </div>

                  {/* Checklist Items */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {onboardingItems.map((item) => (
                      <div
                        key={item.id}
                        className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 border text-xs ${
                          item.done
                            ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                            : 'bg-white border-slate-200 text-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          {item.done ? (
                            <CheckCircle2 className="w-4 h-4 text-[#00958C] shrink-0" />
                          ) : (
                            <Circle className="w-4 h-4 text-slate-300 shrink-0" />
                          )}
                          <span className={`truncate ${item.done ? 'line-through opacity-80' : 'font-medium'}`}>
                            {item.label}
                          </span>
                        </div>
                        {!item.done && item.onAction && item.actionLabel && (
                          <button
                            type="button"
                            onClick={item.onAction}
                            className="shrink-0 text-[11px] font-bold text-[#2397C8] hover:text-[#1C538A] cursor-pointer"
                          >
                            {item.actionLabel}
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Editable Profile Form */}
              <form
                id="member-profile-section"
                onSubmit={handleProfileSave}
                className={`space-y-3 rounded-2xl transition-all ${
                  activeTourTarget === 'profile' ? 'ring-2 ring-[#FAA819] ring-offset-2 p-3 bg-[#FEF4E5]/30' : ''
                }`}
              >
                <h3 className="text-sm font-bold text-[#1C538A]">
                  {isTh ? 'ข้อมูลสมาชิกและบุตรหลาน' : 'Member & Child Profile'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1">
                      {isTh ? 'ชื่อ-นามสกุล' : 'Full Name'}
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1">
                      {isTh ? 'เบอร์โทร / LINE' : 'Phone / LINE'}
                    </label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1">
                      {isTh ? 'ชื่อน้อง' : 'Child Name'}
                    </label>
                    <input
                      type="text"
                      value={childName}
                      onChange={(e) => setChildName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1">
                      {isTh ? 'ระดับชั้น' : 'Child Grade'}
                    </label>
                    <input
                      type="text"
                      value={childGrade}
                      onChange={(e) => setChildGrade(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 bg-[#00958C] hover:bg-[#007a73] text-white text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{isTh ? 'บันทึกโปรไฟล์' : 'Save Profile'}</span>
                  </button>
                  {savedMsg && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#00958C]">
                      <CheckCircle2 className="w-4 h-4" />
                      {savedMsg}
                    </span>
                  )}
                </div>
              </form>

              {/* My Inquiries List */}
              <div
                className={`border-t border-slate-100 pt-5 rounded-2xl transition-all ${
                  activeTourTarget === 'inquiries' ? 'ring-2 ring-[#FAA819] ring-offset-2 p-3 bg-[#FEF4E5]/30' : ''
                }`}
              >
                <h3 className="text-sm font-bold text-[#1C538A] flex items-center gap-2 mb-3">
                  <ClipboardList className="w-4 h-4 text-[#2397C8]" />
                  <span>
                    {isTh ? 'ประวัติการนัดเยี่ยมชม / สอบถาม' : 'Campus Visit & Inquiry History'} (
                    {myInquiries.length})
                  </span>
                </h3>
                {myInquiries.length === 0 ? (
                  <p className="text-xs text-slate-500 bg-slate-50 rounded-xl p-4">
                    {isTh
                      ? 'ยังไม่มีรายการนัดเยี่ยมชม คุณสามารถกรอกฟอร์มด้านล่างหน้าเว็บเพื่อส่งคำขอได้ครับ'
                      : 'No campus visit inquiries yet. Submit one from the Contact section.'}
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {myInquiries.map((inq) => (
                      <div
                        key={inq.id}
                        className="rounded-xl border border-slate-200 p-3.5 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      >
                        <div>
                          <div className="font-bold text-[#1C538A]">
                            #{inq.id} • {inq.child_age || 'General Inquiry'}
                          </div>
                          {inq.message && <p className="text-slate-600 mt-0.5">{inq.message}</p>}
                          {inq.admin_notes && (
                            <p className="text-[#00958C] font-semibold mt-1">
                              Note: {inq.admin_notes}
                            </p>
                          )}
                        </div>
                        <span
                          className={`self-start sm:self-center px-2.5 py-1 rounded-full font-bold uppercase text-[10px] ${
                            STATUS_BADGE[inq.status] || 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {inq.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              {/* Member FAQ Accordion */}
              <div className="border-t border-slate-100 pt-5 space-y-2.5">
                <h3 className="text-sm font-bold text-[#1C538A] flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#FAA819]" />
                  <span>{pick('คำถามที่พบบ่อยสำหรับสมาชิก (Member FAQ)', 'Member FAQ', 'Ofte stilte spørsmål', '会员常见问题 (FAQ)')}</span>
                </h3>
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
                  {[
                    {
                      q: pick(
                        'ส่งฟอร์มนัดเยี่ยมชมโรงเรียนแล้วจะรู้ได้อย่างไรว่าโรงเรียนได้รับข้อมูล?',
                        'How do I know KF Bangkok received my Campus Tour inquiry?',
                        'Hvordan vet jeg at forespørselen er mottatt?',
                        '提交预约后如何确认学校已收到？'
                      ),
                      a: pick(
                        'ทุกคำขอจะถูกส่งตรงเข้า Admissions Inbox Mail พร้อมเลขยืนยัน #ID และแสดงสถานะสด (New → Contacted → Scheduled → Enrolled) ในส่วนประวัติการนัดเยี่ยมชมด้านบนนี้ทันทีครับ',
                        'Every submission goes straight to our Admissions Inbox Mail with a tracking #ID and appears immediately in your Inquiry History above with live status updates.',
                        'Forespørselen leveres direkte til innboksen med #ID og vises i historikken din ovenfor.',
                        '每次提交都会直达招生收件箱并生成 #ID，同时立即显示在上方的预约历史记录中。'
                      ),
                    },
                    {
                      q: pick(
                        'หากมีคำถามด่วนสามารถคุยกับ AI หรือเจ้าหน้าที่ทางไหนได้บ้าง?',
                        'How can I ask quick questions or chat with live staff?',
                        'Hvordan kan jeg stille raske spørsmål?',
                        '有紧急问题如何快速咨询？'
                      ),
                      a: pick(
                        'กดที่ไอคอนมาสคอต Wilhelm AI มุมขวาล่างของหน้าเว็บเพื่อถามคำถามได้ 4 ภาษาตลอด 24 ชม. หรือกดปุ่มลัด LINE OA (@KFBangkok) และ Facebook Messenger ในกล่องแชตเพื่อคุยกับเจ้าหน้าที่โดยตรงครับ',
                        'Click the floating Wilhelm AI Mascot at the bottom-right corner for instant 4-language answers, or tap LINE OA (@KFBangkok) / Facebook Messenger inside the chat to talk with live staff.',
                        'Klikk på Wilhelm AI nederst til høyre, eller bruk LINE OA og Facebook Messenger direkte fra chatten.',
                        '随时点击右下角 Wilhelm AI 吉祥物咨询，或点击聊天框底部的 LINE OA / Facebook 按钮直接联系人工老师。'
                      ),
                    },
                    {
                      q: pick(
                        'ทำไมควรกรอกเบอร์โทร / LINE และชื่อเล่นน้องในโปรไฟล์สมาชิก?',
                        'Why should I complete my Parent & Child Profile?',
                        'Hvorfor bør jeg fylle ut foreldre- og barneprofilen?',
                        '为什么要完善家长和孩子资料？'
                      ),
                      a: pick(
                        'ข้อมูลโปรไฟล์ของคุณจะช่วยกรอกฟอร์มนัดเยี่ยมชมโรงเรียนให้อัตโนมัติ (Auto-fill) และช่วยให้ทีมรับสมัครเตรียมข้อมูลระดับชั้นที่เหมาะสมกับอายุของน้องได้ล่วงหน้าครับ',
                        'Your saved profile auto-fills our Campus Visit booking form and helps our admissions team prepare age-appropriate LK20 programme details for your child.',
                        'Profilen fyller automatisk ut besøksskjemaet og hjelper oss forberede riktig årstrinn.',
                        '系统会在预约参观时自动为您填写表单，并帮助招生老师提前准备对应年龄段的课程资料。'
                      ),
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="bg-white">
                      <button
                        type="button"
                        onClick={() => setOpenMemberFaq(openMemberFaq === idx ? null : idx)}
                        className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left text-xs font-bold text-[#1C538A] hover:bg-slate-50 cursor-pointer"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                            openMemberFaq === idx ? 'rotate-180 text-[#2397C8]' : ''
                          }`}
                        />
                      </button>
                      {openMemberFaq === idx && (
                        <div className="px-4 pb-3 pt-1 text-xs text-slate-600 leading-relaxed bg-[#F8FCFE]">
                          {item.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
