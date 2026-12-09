import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ClipboardList,
  LogIn,
  LogOut,
  Save,
  Settings,
  ShieldCheck,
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
    }
  };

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
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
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
              {/* Logged-in User Banner */}
              <div className="flex flex-wrap items-center justify-between gap-4 bg-[#E5F5FA] rounded-2xl p-4 border border-sky-200">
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

              {/* Editable Profile Form */}
              <form onSubmit={handleProfileSave} className="space-y-3">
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
              <div className="border-t border-slate-100 pt-5">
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
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
