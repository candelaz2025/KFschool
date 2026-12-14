import React, { useMemo, useState } from 'react';
import {
  Archive,
  CheckCircle2,
  ExternalLink,
  Inbox,
  Mail,
  MailOpen,
  Phone,
  RefreshCw,
  Reply,
  Save,
  Search,
  Send,
  Settings,
  Star,
  Trash2,
} from 'lucide-react';
import { DEFAULT_SITE_MAIL, SiteSettings } from '../i18n/LanguageContext';
import { Language } from '../i18n/translations';

export interface InboxReply {
  id: string;
  from: string;
  to: string;
  subject: string;
  body: string;
  delivery_status: string;
  sent_at: string;
}

export interface InboxMailItem {
  id: number;
  inquiry_id?: number;
  from_name: string;
  from_email: string;
  phone_or_line: string;
  to_email: string;
  programme: string;
  subject: string;
  body: string;
  folder: 'inbox' | 'archived' | string;
  is_read: boolean;
  is_starred: boolean;
  delivery_status: string;
  replies: InboxReply[];
  created_at: string;
}

interface AdminInboxPanelProps {
  mails: InboxMailItem[];
  token: string | null;
  uiLang: Language;
  draftSettings: SiteSettings;
  setDraftSettings: React.Dispatch<React.SetStateAction<SiteSettings>>;
  onSaveSettings: () => Promise<void>;
  onReload: () => Promise<void>;
  showToast: (msg: string) => void;
}

export const AdminInboxPanel: React.FC<AdminInboxPanelProps> = ({
  mails,
  token,
  uiLang,
  draftSettings,
  setDraftSettings,
  onSaveSettings,
  onReload,
  showToast,
}) => {
  const [folder, setFolder] = useState<'inbox' | 'unread' | 'starred' | 'archived'>('inbox');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<number | null>(mails[0]?.id ?? null);
  const [replyText, setReplyText] = useState('');
  const [sendingReply, setSendingReply] = useState(false);
  const [showMailSettings, setShowMailSettings] = useState(false);

  const pick = (th: string, en: string, no: string, zh: string) =>
    uiLang === 'th' ? th : uiLang === 'zh' ? zh : uiLang === 'no' ? no : en;

  const mailCfg = draftSettings.mail || DEFAULT_SITE_MAIL;

  const filteredMails = useMemo(() => {
    return mails.filter((m) => {
      if (folder === 'inbox' && m.folder !== 'inbox') return false;
      if (folder === 'archived' && m.folder !== 'archived') return false;
      if (folder === 'unread' && (m.is_read || m.folder !== 'inbox')) return false;
      if (folder === 'starred' && !m.is_starred) return false;
      const q = search.trim().toLowerCase();
      if (!q) return true;
      return (
        m.from_name.toLowerCase().includes(q) ||
        m.from_email.toLowerCase().includes(q) ||
        m.phone_or_line.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        m.body.toLowerCase().includes(q)
      );
    });
  }, [mails, folder, search]);

  const selectedMail =
    filteredMails.find((m) => m.id === selectedId) || filteredMails[0] || null;

  const unreadCount = mails.filter((m) => !m.is_read && m.folder === 'inbox').length;

  const patchMail = async (
    id: number,
    patch: Partial<{ is_read: boolean; is_starred: boolean; folder: string }>
  ) => {
    if (!token) return;
    await fetch(`/api/inbox/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(patch),
    });
    await onReload();
  };

  const handleSelectMail = async (mail: InboxMailItem) => {
    setSelectedId(mail.id);
    if (!mail.is_read) {
      await patchMail(mail.id, { is_read: true });
    }
  };

  const handleDeleteMail = async (id: number) => {
    if (!token) return;
    await fetch(`/api/inbox/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    showToast(pick('ลบอีเมลแล้ว', 'Email deleted', 'E-post slettet', '已删除邮件'));
    await onReload();
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !selectedMail || !replyText.trim()) return;
    setSendingReply(true);
    try {
      const res = await fetch(`/api/inbox/${selectedMail.id}/reply`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          subject: `Re: ${selectedMail.subject}`,
          body: replyText.trim(),
        }),
      });
      if (res.ok) {
        setReplyText('');
        showToast(
          pick(
            'ส่งข้อความตอบกลับและอัปเดตสถานะผู้ปกครองเรียบร้อย!',
            'Reply sent & inquiry status updated!',
            'Svar sendt og status oppdatert!',
            '已发送回复并更新预约状态！'
          )
        );
        await onReload();
      }
    } finally {
      setSendingReply(false);
    }
  };

  const replyTemplates = [
    {
      label: pick('ยืนยันนัดเยี่ยมชม', 'Confirm Campus Tour', 'Bekreft besøk', '确认校园参观'),
      text: pick(
        `สวัสดีคุณ ${selectedMail?.from_name || ''} ครับ,\n\nขอบคุณที่สนใจนัดเยี่ยมชมโรงเรียน KF Bangkok! ทางทีมรับสมัครยินดีต้อนรับครอบครัวของคุณ กรุณาแจ้งวันและเวลาที่สะดวก (จันทร์–ศุกร์ 09:00–15:00 น.) เพื่อยืนยันนัดหมายได้เลยครับ\n\nด้วยความเคารพ,\nKF Bangkok Admissions Team`,
        `Dear ${selectedMail?.from_name || 'Parent'},\n\nThank you for your Campus Tour inquiry at KF Bangkok! We would love to welcome your family. Please let us know your preferred date and time (Mon–Fri, 09:00–15:00) so we can confirm your private tour.\n\nWarm regards,\nKF Bangkok Admissions Team`,
        `Hei ${selectedMail?.from_name || ''},\n\nTakk for din henvendelse til KF Bangkok! Gi oss gjerne beskjed om ønsket dato og tidspunkt (man–fre 09:00–15:00) for skolebesøk.\n\nVennlig hilsen,\nKF Bangkok`,
        `尊敬的 ${selectedMail?.from_name || '家长'} 您好，\n\n感谢您预约参观 KF Bangkok 国际学校！请告知您方便的日期与时间（周一至周五 09:00–15:00），我们将为您安排专属校园导览。\n\n祝好，\nKF Bangkok 招生团队`
      ),
    },
    {
      label: pick('ส่งข้อมูลหลักสูตร & ค่าเทอม', 'Send LK20 & Tuition Info', 'Send LK20-info', '发送课程与学费资料'),
      text: pick(
        `สวัสดีคุณ ${selectedMail?.from_name || ''} ครับ,\n\nKF Bangkok เปิดสอนหลักสูตรนอร์เวย์ LK20 + ICDP สำหรับเด็กอายุ 1–12 ปี พร้อมอาหารออร์แกนิก 3 มื้อและมาตรฐานความปลอดภัย PM2.5 > 100 สามารถทัก LINE OA @KFBangkok หรือนัดเข้ามาพูดคุยเรื่องค่าเล่าเรียนได้เลยครับ`,
        `Dear ${selectedMail?.from_name || 'Parent'},\n\nKF Bangkok offers Norway's LK20 curriculum & ICDP care for ages 1–12 with 3 organic meals daily and PM2.5 > 100 indoor air protection. Feel free to reply here or message us on LINE OA (@KFBangkok) for our full fee schedule!`,
        `Hei ${selectedMail?.from_name || ''},\n\nKF Bangkok tilbyr norsk LK20-læreplan og ICDP for barn 1–12 år. Svar gjerne på denne meldingen eller kontakt oss på LINE OA (@KFBangkok) for full prisoversikt!`,
        `您好 ${selectedMail?.from_name || '家长'}，\n\nKF Bangkok 提供面向 1–12 岁儿童的挪威 LK20 课程与 ICDP 关爱教育，每日包含 3 顿有机餐食与 PM2.5 空气净化保障。欢迎直接回复或添加 LINE OA (@KFBangkok) 获取详细学费表！`
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Top Toolbar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'inbox', label: pick('กล่องจดหมาย', 'Inbox', 'Innboks', '收件箱'), count: mails.filter((m) => m.folder === 'inbox').length },
              { id: 'unread', label: pick('ยังไม่อ่าน', 'Unread', 'Ulest', '未读'), count: unreadCount },
              { id: 'starred', label: pick('ติดดาว', 'Starred', 'Stjernemerket', '星标'), count: mails.filter((m) => m.is_starred).length },
              { id: 'archived', label: pick('เก็บถาวร', 'Archived', 'Arkivert', '已归档'), count: mails.filter((m) => m.folder === 'archived').length },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFolder(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                folder === tab.id
                  ? 'bg-[#1C538A] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-sky-50'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                  folder === tab.id ? 'bg-white/25 text-white' : 'bg-white text-slate-500'
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={pick('ค้นหาอีเมล...', 'Search mail...', 'Søk e-post...', '搜索邮件...')}
              className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs w-44 sm:w-56"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowMailSettings((s) => !s)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
              showMailSettings
                ? 'bg-[#FEF4E5] border-[#FAA819] text-[#1C538A]'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            <span>{pick('ตั้งค่าอีเมล', 'Mail Settings', 'E-postoppsett', '邮件设置')}</span>
          </button>
          <button
            type="button"
            onClick={onReload}
            title="Refresh Inbox"
            className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Collapsible Outbound Email Delivery Settings */}
      {showMailSettings && (
        <div className="bg-gradient-to-br from-[#F4FAFC] to-white rounded-2xl p-5 border border-sky-200 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-[#1C538A] flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#2397C8]" />
                <span>
                  {pick(
                    'ตั้งค่าการส่งต่ออีเมลเข้า Inbox & Email จริง (Resend API)',
                    'Inbox Mail & Real Outbound Email Settings (Resend API)',
                    'E-postinnstillinger (Resend API)',
                    '收件箱与真实邮件发送设置 (Resend API)'
                  )}
                </span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {pick(
                  'ทุกครั้งที่มีผู้ปกครองกรอกฟอร์ม "Book a Campus Tour / Inquiry" ข้อความจะเข้า Inbox Mail นี้ทันที และสามารถใส่ Resend API Key เพื่อส่งอีเมลจริงเข้า Gmail/Outlook ของโรงเรียนได้ด้วย',
                  'Every "Book a Campus Tour / Inquiry" submission arrives in this Inbox automatically. Optionally add a Resend API Key to also forward real emails to your school mailbox.',
                  'Alle skjemaer leveres hit automatisk. Legg valgfritt til en Resend API-nøkkel for videresending.',
                  '每次提交“预约校园参观”表单都会自动进入此收件箱，也可填写 Resend API Key 同步发送真实邮件。'
                )}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                Recipient School Email (To)
              </label>
              <input
                type="email"
                value={mailCfg.notifyEmail}
                onChange={(e) =>
                  setDraftSettings((prev) => ({
                    ...prev,
                    mail: { ...(prev.mail || DEFAULT_SITE_MAIL), notifyEmail: e.target.value },
                  }))
                }
                placeholder="KFBangkok@nexusfellowship.com"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                Sender Display (From)
              </label>
              <input
                type="text"
                value={mailCfg.fromEmail}
                onChange={(e) =>
                  setDraftSettings((prev) => ({
                    ...prev,
                    mail: { ...(prev.mail || DEFAULT_SITE_MAIL), fromEmail: e.target.value },
                  }))
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                Resend API Key (Optional — for real SMTP/API send)
              </label>
              <input
                type="password"
                value={mailCfg.resendApiKey}
                onChange={(e) =>
                  setDraftSettings((prev) => ({
                    ...prev,
                    mail: { ...(prev.mail || DEFAULT_SITE_MAIL), resendApiKey: e.target.value },
                  }))
                }
                placeholder="re_xxxxxxxxxxxx"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs bg-white"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onSaveSettings}
            className="inline-flex items-center gap-1.5 bg-[#00958C] hover:bg-[#007a73] text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{pick('บันทึกการตั้งค่าอีเมล', 'Save Mail Settings', 'Lagre', '保存邮件设置')}</span>
          </button>
        </div>
      )}

      {/* 2-Pane Mail Client */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-[520px]">
        {/* Left Pane: Mail List */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between text-xs font-bold text-[#1C538A]">
            <span className="inline-flex items-center gap-1.5">
              <Inbox className="w-4 h-4 text-[#2397C8]" />
              <span>
                {pick('ข้อความเข้า', 'Messages', 'Meldinger', '邮件列表')} ({filteredMails.length})
              </span>
            </span>
            {unreadCount > 0 && (
              <span className="text-[10px] bg-[#D91C5C] text-white px-2 py-0.5 rounded-full">
                {unreadCount} new
              </span>
            )}
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 max-h-[560px]">
            {filteredMails.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400 space-y-2">
                <MailOpen className="w-8 h-8 mx-auto text-slate-300" />
                <p>
                  {pick(
                    'ยังไม่มีข้อความในหมวดนี้ — เมื่อผู้ปกครองกรอกฟอร์ม "Book a Campus Tour / Inquiry" ข้อความจะเข้ามาที่นี่อัตโนมัติครับ',
                    'No emails in this folder yet. Submissions from "Book a Campus Tour / Inquiry" appear here automatically.',
                    'Ingen e-poster i denne mappen ennå.',
                    '此文件夹暂无邮件。家长提交预约表单后将自动显示在这里。'
                  )}
                </p>
              </div>
            ) : (
              filteredMails.map((m) => {
                const active = selectedMail?.id === m.id;
                return (
                  <div
                    key={m.id}
                    onClick={() => handleSelectMail(m)}
                    className={`p-3.5 cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#E5F5FA]/80 border-l-4 border-[#1C538A]'
                        : !m.is_read
                        ? 'bg-sky-50/40 hover:bg-slate-50'
                        : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        {!m.is_read && (
                          <span className="w-2 h-2 rounded-full bg-[#2397C8] shrink-0" />
                        )}
                        <span
                          className={`text-xs truncate ${
                            !m.is_read ? 'font-extrabold text-[#1C538A]' : 'font-semibold text-slate-700'
                          }`}
                        >
                          {m.from_name}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[10px] text-slate-400">
                          {new Date(m.created_at).toLocaleDateString()}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            patchMail(m.id, { is_starred: !m.is_starred });
                          }}
                          className="p-0.5 cursor-pointer"
                          aria-label="Toggle star"
                        >
                          <Star
                            className={`w-3.5 h-3.5 ${
                              m.is_starred ? 'fill-[#FAA819] text-[#FAA819]' : 'text-slate-300'
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                    <div className="text-xs font-semibold text-slate-800 truncate mt-1">
                      {m.subject}
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-1">
                      <span className="text-[11px] text-slate-500 truncate">
                        {m.from_email || m.phone_or_line}
                      </span>
                      {m.replies?.length > 0 && (
                        <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full shrink-0">
                          {m.replies.length} {pick('ตอบกลับ', 'replied', 'svart', '已回复')}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Pane: Mail Reader & Quick Reply */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-2xs flex flex-col overflow-hidden">
          {!selectedMail ? (
            <div className="flex-1 flex flex-col items-center justify-center p-10 text-center text-slate-400 text-xs gap-2">
              <Mail className="w-10 h-10 text-slate-300" />
              <span>{pick('เลือกอีเมลทางซ้ายเพื่ออ่านและตอบกลับ', 'Select an email on the left to read & reply', 'Velg en e-post til venstre', '选择左侧邮件以阅读和回复')}</span>
            </div>
          ) : (
            <>
              {/* Mail Header */}
              <div className="p-5 border-b border-slate-100 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full mb-1.5">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>
                        {selectedMail.delivery_status === 'sent_via_email'
                          ? 'Delivered to Inbox + Forwarded via Email'
                          : 'Delivered to Admissions Inbox'}
                      </span>
                    </span>
                    <h3 className="text-base font-bold text-[#1C538A]">{selectedMail.subject}</h3>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => patchMail(selectedMail.id, { is_read: !selectedMail.is_read })}
                      title={selectedMail.is_read ? 'Mark as unread' : 'Mark as read'}
                      className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                    >
                      {selectedMail.is_read ? <Mail className="w-4 h-4" /> : <MailOpen className="w-4 h-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        patchMail(selectedMail.id, {
                          folder: selectedMail.folder === 'archived' ? 'inbox' : 'archived',
                        })
                      }
                      title={selectedMail.folder === 'archived' ? 'Move to Inbox' : 'Archive'}
                      className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                    >
                      <Archive className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteMail(selectedMail.id)}
                      title="Delete email"
                      className="p-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Sender Metadata */}
                <div className="rounded-xl bg-[#F4FAFC] border border-sky-100 p-3 text-xs grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <span className="text-slate-400 font-bold">From: </span>
                    <span className="font-bold text-[#1C538A]">{selectedMail.from_name}</span>
                    {selectedMail.from_email && (
                      <span className="text-slate-600"> &lt;{selectedMail.from_email}&gt;</span>
                    )}
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold">To: </span>
                    <span className="text-slate-700">{selectedMail.to_email}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#00958C]" />
                    <span className="font-semibold text-slate-700">{selectedMail.phone_or_line}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500">
                      {new Date(selectedMail.created_at).toLocaleString()}
                    </span>
                    {selectedMail.from_email && (
                      <a
                        href={`mailto:${selectedMail.from_email}?subject=${encodeURIComponent(`Re: ${selectedMail.subject}`)}`}
                        className="inline-flex items-center gap-1 font-bold text-[#2397C8] hover:underline"
                      >
                        <span>Mail App</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Body & Replies */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4 max-h-[280px]">
                <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {selectedMail.body}
                </pre>

                {selectedMail.replies?.length > 0 && (
                  <div className="border-t border-slate-100 pt-4 space-y-3">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                      {pick('ประวัติการตอบกลับ', 'Sent Replies', 'Sendte svar', '回复记录')} ({selectedMail.replies.length})
                    </div>
                    {selectedMail.replies.map((rep) => (
                      <div
                        key={rep.id}
                        className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-3.5 text-xs space-y-1.5"
                      >
                        <div className="flex items-center justify-between text-[11px] text-emerald-800 font-bold">
                          <span>
                            {rep.from} → {rep.to}
                          </span>
                          <span>{new Date(rep.sent_at).toLocaleString()}</span>
                        </div>
                        <p className="whitespace-pre-wrap text-slate-700 leading-relaxed">{rep.body}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Quick Reply Composer */}
              <form
                onSubmit={handleSendReply}
                className="p-4 border-t border-slate-200 bg-slate-50/70 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1C538A]">
                    <Reply className="w-3.5 h-3.5 text-[#2397C8]" />
                    <span>{pick('ตอบกลับผู้ปกครอง', 'Quick Reply', 'Hurtigsvar', '快速回复')}</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {replyTemplates.map((tpl, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setReplyText(tpl.text)}
                        className="text-[11px] font-semibold bg-white hover:bg-[#FEF4E5] border border-slate-200 hover:border-[#FAA819] text-[#1C538A] px-2.5 py-1 rounded-full cursor-pointer"
                      >
                        + {tpl.label}
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  rows={3}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder={pick(
                    'พิมพ์ข้อความตอบกลับผู้ปกครอง...',
                    'Write your reply to this parent...',
                    'Skriv ditt svar her...',
                    '输入回复内容...'
                  )}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm"
                />
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-400">
                    {mailCfg.resendApiKey
                      ? 'Resend API connected — will send real email + log in thread'
                      : 'Logs reply in thread & updates inquiry status (add Resend API Key in Mail Settings to send real email)'}
                  </span>
                  <button
                    type="submit"
                    disabled={sendingReply || !replyText.trim()}
                    className="inline-flex items-center gap-1.5 bg-[#1C538A] hover:bg-[#143d66] disabled:opacity-50 text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{sendingReply ? '...' : pick('ส่งตอบกลับ', 'Send Reply', 'Send svar', '发送回复')}</span>
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
