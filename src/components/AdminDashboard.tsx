import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Circle,
  ClipboardList,
  Code2,
  Compass,
  Copy,
  Cpu,
  ExternalLink,
  FileEdit,
  Globe,
  HelpCircle,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  MessageCircle,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { useAuth, MemberProfile } from '../context/AuthContext';
import { useLanguage, SiteSettings, SiteMedia, DEFAULT_SITE_MEDIA, DEFAULT_ENABLED_LANGUAGES } from '../i18n/LanguageContext';
import { Language } from '../i18n/translations';
import { adminUiCopy } from '../i18n/adminUiTranslations';
import { CmsVisualEditor } from './CmsVisualEditor';
import { AdminChannelsPanel, AdminSeoPanel } from './AdminSeoAndChannelsPanel';
import { AdminInboxPanel, InboxMailItem } from './AdminInboxPanel';
import { AdminLineOaPanel } from './AdminLineOaPanel';

interface AdminDashboardProps {
  open: boolean;
  onClose: () => void;
}

type DashboardView =
  | 'overview'
  | 'inbox'
  | 'lineoa'
  | 'content'
  | 'media'
  | 'seo'
  | 'channels'
  | 'settings'
  | 'members'
  | 'inquiries'
  | 'mcp'
  | 'guide';

interface InquiryRow {
  id: number;
  parent_name: string;
  phone_or_line: string;
  email: string;
  child_age: string;
  message: string;
  status: string;
  admin_notes: string;
  created_at: string;
}

interface McpInfo {
  name: string;
  version: string;
  httpUrl: string;
  stdioCommand: string;
  tools: { name: string; description: string; exampleArgs: Record<string, unknown> }[];
  resources: string[];
}

const SECTION_MENU: { id: string; label: string; emoji: string }[] = [
  { id: 'hero', label: 'หน้าแรก (Hero)', emoji: '🏠' },
  { id: 'intro', label: 'แนะนำโรงเรียน (Intro)', emoji: '🦒' },
  { id: 'whoWeAre', label: 'เราคือใคร & ICDP', emoji: '💛' },
  { id: 'curriculum', label: 'หลักสูตรนอร์เวย์', emoji: '🌿' },
  { id: 'coreValues', label: 'ค่านิยมหลัก 5 ประการ', emoji: '🎨' },
  { id: 'teachers', label: 'ทีมคุณครู', emoji: '👩‍🏫' },
  { id: 'admission', label: 'ขั้นตอนรับสมัคร', emoji: '📝' },
  { id: 'ageRange', label: 'เกณฑ์อายุ & ระดับชั้น', emoji: '🎂' },
  { id: 'empowered', label: 'แบนเนอร์ Every Child', emoji: '🎵' },
  { id: 'calendar', label: 'ปฏิทินการศึกษา', emoji: '📅' },
  { id: 'contact', label: 'ข้อมูลติดต่อ & ฟอร์ม', emoji: '📍' },
  { id: 'collaboration', label: 'พันธมิตร', emoji: '🤝' },
  { id: 'nav', label: 'เมนูนำทาง (Navbar)', emoji: '🧭' },
  { id: 'footer', label: 'ส่วนท้ายเว็บ (Footer)', emoji: '🔖' },
];

const STATUS_STYLE: Record<string, string> = {
  new: 'bg-sky-100 text-sky-800 border-sky-200',
  contacted: 'bg-amber-100 text-amber-800 border-amber-200',
  scheduled: 'bg-purple-100 text-purple-800 border-purple-200',
  enrolled: 'bg-emerald-100 text-emerald-800 border-emerald-200',
};

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ open, onClose }) => {
  const { token, user, logout } = useAuth();
  const { allContent, settings, refreshCms, lang: siteLang } = useLanguage();

  const [uiLang, setUiLang] = useState<Language>(siteLang);
  const [view, setView] = useState<DashboardView>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [walkthroughStep, setWalkthroughStep] = useState<number | null>(null);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);

  // Admin Onboarding Checklist state (persisted in localStorage)
  const [adminOnboardingDismissed, setAdminOnboardingDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('kf-admin-onboarding-dismissed') === 'true';
    } catch {
      return false;
    }
  });
  const [adminOnboardingSteps, setAdminOnboardingSteps] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('kf-admin-onboarding-steps');
      const parsed = raw ? JSON.parse(raw) : ['overview'];
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : ['overview'];
    } catch {
      return ['overview'];
    }
  });

  const markAdminOnboardingDone = useCallback((stepId: string) => {
    setAdminOnboardingSteps((prev) => {
      if (prev.includes(stepId)) return prev;
      const next = [...prev, stepId];
      try {
        localStorage.setItem('kf-admin-onboarding-steps', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const toggleAdminOnboardingDismissed = (dismiss: boolean) => {
    setAdminOnboardingDismissed(dismiss);
    try {
      localStorage.setItem('kf-admin-onboarding-dismissed', String(dismiss));
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    if (view === 'inbox') markAdminOnboardingDone('inbox');
    if (view === 'lineoa') markAdminOnboardingDone('lineoa');
    if (view === 'seo') markAdminOnboardingDone('seo');
    if (view === 'channels') markAdminOnboardingDone('channels');
    if (view === 'content') markAdminOnboardingDone('content');
    if (view === 'media') markAdminOnboardingDone('media');
    if (view === 'mcp') markAdminOnboardingDone('mcp');
  }, [view, markAdminOnboardingDone]);

  const ui = adminUiCopy[uiLang] || adminUiCopy.en;

  // Content Editor State
  const [editLang, setEditLang] = useState<Language>('th');
  const [editSection, setEditSection] = useState<string>('hero');
  const [editorMode, setEditorMode] = useState<'visual' | 'json'>('visual');
  const [draftSectionObj, setDraftSectionObj] = useState<unknown>({});
  const [sectionJson, setSectionJson] = useState('');

  // Status / Toast
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Settings
  const [draftSettings, setDraftSettings] = useState<SiteSettings>(settings);

  // Members
  const [members, setMembers] = useState<MemberProfile[]>([]);
  const [memberSearch, setMemberSearch] = useState('');
  const [memberRoleFilter, setMemberRoleFilter] = useState<string>('all');
  const [newMember, setNewMember] = useState({
    full_name: '',
    email: '',
    password: '',
    role: 'parent',
    phone: '',
    child_name: '',
  });

  // Inquiries & Inbox Mail
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [inboxMails, setInboxMails] = useState<InboxMailItem[]>([]);
  const [inquiryStatusFilter, setInquiryStatusFilter] = useState<string>('all');
  const [notesDraft, setNotesDraft] = useState<Record<number, string>>({});

  // MCP
  const [mcpInfo, setMcpInfo] = useState<McpInfo | null>(null);
  const [selectedTool, setSelectedTool] = useState('get_site_settings');
  const [toolArgsJson, setToolArgsJson] = useState('{}');
  const [mcpOutput, setMcpOutput] = useState('');
  const [copiedConfig, setCopiedConfig] = useState(false);

  const showToast = (msg: string) => {
    setErrorMsg('');
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3200);
  };

  useEffect(() => {
    const langObj = allContent[editLang] as unknown as Record<string, unknown>;
    if (langObj && langObj[editSection] !== undefined) {
      const cloned = JSON.parse(JSON.stringify(langObj[editSection]));
      setDraftSectionObj(cloned);
      setSectionJson(JSON.stringify(cloned, null, 2));
    }
  }, [allContent, editLang, editSection]);

  useEffect(() => {
    setDraftSettings(settings);
  }, [settings]);

  const loadAdminData = useCallback(async () => {
    if (!token || !open) return;
    const headers = { Authorization: `Bearer ${token}` };
    try {
      const [mRes, iRes, mcpRes, inboxRes] = await Promise.all([
        fetch('/api/members', { headers }),
        fetch('/api/inquiries', { headers }),
        fetch('/api/mcp/info'),
        fetch('/api/inbox', { headers }),
      ]);
      if (mRes.ok) {
        const d = await mRes.json();
        setMembers(d.members || []);
      }
      if (iRes.ok) {
        const d = await iRes.json();
        const rows: InquiryRow[] = d.inquiries || [];
        setInquiries(rows);
        const notesMap: Record<number, string> = {};
        rows.forEach((r) => {
          notesMap[r.id] = r.admin_notes || '';
        });
        setNotesDraft(notesMap);
      }
      if (mcpRes.ok) {
        const d = await mcpRes.json();
        setMcpInfo(d);
      }
      if (inboxRes.ok) {
        const d = await inboxRes.json();
        setInboxMails(d.mails || []);
      }
    } catch {
      // ignore network errors
    }
  }, [token, open]);

  useEffect(() => {
    loadAdminData();
  }, [loadAdminData]);

  const filteredMembers = useMemo(() => {
    return members.filter((m) => {
      const matchRole = memberRoleFilter === 'all' || m.role === memberRoleFilter;
      const q = memberSearch.trim().toLowerCase();
      const matchSearch =
        !q ||
        m.full_name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        (m.child_name || '').toLowerCase().includes(q);
      return matchRole && matchSearch;
    });
  }, [members, memberRoleFilter, memberSearch]);

  const filteredInquiries = useMemo(() => {
    if (inquiryStatusFilter === 'all') return inquiries;
    return inquiries.filter((i) => i.status === inquiryStatusFilter);
  }, [inquiries, inquiryStatusFilter]);

  const inquiryStats = useMemo(() => {
    const counts = { new: 0, contacted: 0, scheduled: 0, enrolled: 0 };
    inquiries.forEach((i) => {
      if (i.status in counts) counts[i.status as keyof typeof counts] += 1;
    });
    return counts;
  }, [inquiries]);

  if (!open || user?.role !== 'admin') return null;

  const handleSaveSection = async () => {
    if (!token) return;
    setErrorMsg('');
    try {
      const payload = editorMode === 'json' ? JSON.parse(sectionJson) : draftSectionObj;
      const res = await fetch(`/api/cms/${editLang}/${editSection}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const d = await res.json();
        setErrorMsg(d.error || 'บันทึกไม่สำเร็จ');
        return;
      }
      await refreshCms();
      showToast(`บันทึก ${editLang.toUpperCase()} → ${editSection} เรียบร้อยแล้ว!`);
    } catch (e) {
      setErrorMsg(`รูปแบบ JSON ไม่ถูกต้อง: ${e instanceof Error ? e.message : 'parse error'}`);
    }
  };

  const handleSaveSettings = async () => {
    if (!token) return;
    const res = await fetch('/api/settings', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(draftSettings),
    });
    if (res.ok) {
      await refreshCms();
      showToast('บันทึกการตั้งค่าเว็บไซต์เรียบร้อยแล้ว!');
    }
  };

  const handleCreateMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    const res = await fetch('/api/members', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(newMember),
    });
    const d = await res.json();
    if (!res.ok) {
      setErrorMsg(d.error || 'ไม่สามารถเพิ่มสมาชิกได้');
      return;
    }
    setNewMember({ full_name: '', email: '', password: '', role: 'parent', phone: '', child_name: '' });
    await loadAdminData();
    showToast(`เพิ่มสมาชิก ${d.member.email} เรียบร้อยแล้ว!`);
  };

  const handleRoleChange = async (id: number, role: string) => {
    if (!token) return;
    await fetch(`/api/members/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ role }),
    });
    await loadAdminData();
    showToast('อัปเดตสิทธิ์สมาชิกแล้ว');
  };

  const handleDeleteMember = async (id: number) => {
    if (!token) return;
    const res = await fetch(`/api/members/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      await loadAdminData();
      showToast('ลบสมาชิกเรียบร้อยแล้ว');
    }
  };

  const handleUpdateInquiry = async (id: number, status: string, admin_notes: string) => {
    if (!token) return;
    const res = await fetch(`/api/inquiries/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status, admin_notes }),
    });
    if (res.ok) {
      await loadAdminData();
      showToast(`อัปเดตรายการ #${id} เป็น ${status} แล้ว`);
    }
  };

  const handleRunMcpTool = async () => {
    if (!token) return;
    setErrorMsg('');
    try {
      const args = JSON.parse(toolArgsJson || '{}');
      const res = await fetch('/api/mcp/invoke', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ tool: selectedTool, args }),
      });
      const d = await res.json();
      setMcpOutput(JSON.stringify(d, null, 2));
      await refreshCms();
      await loadAdminData();
    } catch (e) {
      setErrorMsg(`Args JSON ไม่ถูกต้อง: ${e instanceof Error ? e.message : 'parse error'}`);
    }
  };

  const mcpConfigSnippet = JSON.stringify(
    {
      mcpServers: {
        'kf-bangkok-cms': {
          url: mcpInfo?.httpUrl || 'http://localhost:4000/mcp',
        },
        'kf-bangkok-cms-stdio': {
          command: 'npm',
          args: ['run', 'mcp'],
          cwd: '/Users/candelaz/Desktop/KFbangko',
        },
      },
    },
    null,
    2
  );

  const MEDIA_SLOTS: { key: keyof SiteMedia; label: string; group: string }[] = [
    { key: 'logoBlue', label: 'Header Logo (Blue)', group: 'Brand & Hero' },
    { key: 'logoWhite', label: 'Footer Logo (White)', group: 'Brand & Hero' },
    { key: 'heroBg', label: 'Hero Background Photo', group: 'Brand & Hero' },
    { key: 'mascotWilhelm', label: 'Mascot: Wilhelm (Left)', group: 'Mascots & Banners' },
    { key: 'mascotWilma', label: 'Mascot: Wilma (Right)', group: 'Mascots & Banners' },
    { key: 'norwayBanner', label: 'Norway-to-Thailand Banner', group: 'Mascots & Banners' },
    { key: 'curriculumAnimals', label: 'Curriculum Animals Illustration', group: 'Mascots & Banners' },
    { key: 'empoweredBanner', label: 'Every Child Empowered Photo', group: 'Mascots & Banners' },
    { key: 'mascotEnrolment', label: 'Calendar Enrolment Monkey', group: 'Mascots & Banners' },
    { key: 'mascotSun', label: 'Calendar Sun Mascot', group: 'Mascots & Banners' },
    { key: 'campusMap', label: 'Illustrated Campus Map', group: 'Maps & Teachers' },
    { key: 'teachersPosterA', label: 'Teachers Poster A (Leadership)', group: 'Maps & Teachers' },
    { key: 'teachersPosterB', label: 'Teachers Poster B (Teachers)', group: 'Maps & Teachers' },
    { key: 'valCreativity', label: 'Core Value: Creativity (Optional Custom Icon)', group: 'Core Value Icons' },
    { key: 'valQuality', label: 'Core Value: Quality (Optional Custom Icon)', group: 'Core Value Icons' },
    { key: 'valTruth', label: 'Core Value: Truth (Optional Custom Icon)', group: 'Core Value Icons' },
    { key: 'valGoodness', label: 'Core Value: Goodness (Optional Custom Icon)', group: 'Core Value Icons' },
    { key: 'valForgiveness', label: 'Core Value: Forgiveness (Optional Custom Icon)', group: 'Core Value Icons' },
    { key: 'partnerNormisjon', label: 'Partner: Normisjon Logo', group: 'Partners' },
    { key: 'partnerNexus', label: 'Partner: Nexus Foundation Logo', group: 'Partners' },
    { key: 'partnerKfskolen', label: 'Partner: KF Skolen Logo', group: 'Partners' },
    { key: 'partnerNxbangkok', label: 'Partner: NX Bangkok Logo', group: 'Partners' },
  ];

  const WALKTHROUGH_STEPS: {
    view: DashboardView;
    title: Record<Language, string>;
    desc: Record<Language, string>;
  }[] = [
    {
      view: 'overview',
      title: {
        en: 'Step 1/10 — Overview & Admissions Pipeline',
        th: 'ขั้นที่ 1/10 — หน้าภาพรวมและสถิติผู้สมัคร',
        zh: '第 1/10 步 — 数据概览与招生漏斗',
        no: 'Steg 1/10 — Oversikt og opptaksløp',
      },
      desc: {
        en: 'Monitor total members, new campus tour inquiries, active display languages, and MCP Server status in real time.',
        th: 'ดูภาพรวมสมาชิก คิวนัดเยี่ยมชมใหม่ จำนวนภาษาที่เปิดแสดงผล และสถานะ MCP Server ได้ทันทีจากหน้านี้',
        zh: '实时查看会员总数、新预约参观、前台已启用语言数及 MCP 服务器在线状态。',
        no: 'Overvåk medlemmer, nye besøksforespørsler, aktive språk og MCP-status i sanntid.',
      },
    },
    {
      view: 'inbox',
      title: {
        en: 'Step 2/10 — Inbox Mail (Auto-Delivery from Campus Tour Form)',
        th: 'ขั้นที่ 2/10 — Inbox Mail กล่องจดหมายอัตโนมัติ',
        zh: '第 2/10 步 — 收件箱 (Inbox Mail) 自动接收预约邮件',
        no: 'Steg 2/10 — Innboks (Automatisk e-post fra besøksskjema)',
      },
      desc: {
        en: 'Every "Book a Campus Tour / Inquiry" submission arrives here automatically. Reply in 1 click using 4-language templates (syncs inquiry status) or connect Resend API for real email delivery.',
        th: 'ทุกครั้งที่ผู้ปกครองกรอกฟอร์มนัดเยี่ยมชม อีเมลจะเด้งเข้าที่นี่ทันที กดตอบกลับด้วยเทมเพลต 4 ภาษา (ซิงก์สถานะอัตโนมัติ) หรือใส่ Resend API Key เพื่อส่งอีเมลจริง',
        zh: '家长每次提交预约表单都会自动进入此收件箱，支持 4 语言快捷回复模板并自动同步状态，可对接 Resend API 发送真实邮件。',
        no: 'Alle skolebesøk-skjemaer leveres hit automatisk med hurtigsvar og valgfri Resend API-videresending.',
      },
    },
    {
      view: 'lineoa',
      title: {
        en: 'Step 3/10 — Full LINE OA Suite (7 Real Messaging API v2 Tools)',
        th: 'ขั้นที่ 3/10 — ระบบ LINE OA ครบวงจร (7 แท็บเชื่อมต่อจริง)',
        zh: '第 3/10 步 — 完整 LINE OA 套件（7 大真实 API 功能）',
        no: 'Steg 3/10 — Komplett LINE OA-suite (7 ekte API-verktøy)',
      },
      desc: {
        en: 'Connect your real LINE Channel Access Token & Secret to unlock Live Chat, Broadcast (Text/Image/Flex), Keyword Auto-Reply ({ชื่อลูกค้า}), Flex Message Studio, 6-Zone Rich Menu publisher, and Multi-LLM AI Bots (OpenAI, Gemini, Claude, Grok).',
        th: 'ต่อ LINE Channel Access Token จริงเพื่อใช้งานครบทั้ง 7 แท็บ: แชตสด, บรอดแคสต์, คีย์เวิร์ดตอบกลับ ({ชื่อลูกค้า}), Flex Studio, Rich Menu 6 ช่อง (2500×1686) และ AI Bots (OpenAI/Gemini/Claude/Grok)',
        zh: '接入真实 LINE Token，解锁实时聊天、群发广播、关键词自动回复、Flex 卡片工坊、6 格 Rich Menu 真实发布及多模型 AI 机器人。',
        no: 'Koble til ekte LINE Token for Live Chat, kringkasting, nøkkelord, Flex Studio, Rich Menu og AI-boter.',
      },
    },
    {
      view: 'content',
      title: {
        en: 'Step 4/10 — 4-Language Visual Content Editor',
        th: 'ขั้นที่ 4/10 — แก้ไขข้อความหน้าเว็บ 4 ภาษา',
        zh: '第 4/10 步 — 4 种语言网页文案编辑',
        no: 'Steg 4/10 — Rediger innhold på 4 språk',
      },
      desc: {
        en: 'Select EN / 中文 / TH / NO and pick any of the 14 sections to update headlines, curriculum, or calendar with a user-friendly form.',
        th: 'เลือกภาษา (EN / 中文 / TH / NO) และหัวข้อที่ต้องการ แก้ไขผ่านฟอร์มง่ายๆ แล้วกดบันทึกได้ทันที',
        zh: '选择语言与页面模块，通过可视化表单修改文案后点击保存即可实时生效。',
        no: 'Velg språk og seksjon, oppdater feltene i skjemaet og lagre endringene.',
      },
    },
    {
      view: 'media',
      title: {
        en: 'Step 5/10 — Media & Icons Studio (22 Slots)',
        th: 'ขั้นที่ 5/10 — ปรับรูปภาพและไอคอนทุกส่วนบนเว็บ (22 จุด)',
        zh: '第 5/10 步 — 全站图片与图标管理（22 个槽位）',
        no: 'Steg 5/10 — Bilder og ikoner på hele nettsiden',
      },
      desc: {
        en: 'Upload new logos, Hero photos, mascots, campus maps, or custom Core Value icons directly from your computer or paste any image URL.',
        th: 'อัปโหลดโลโก้ ภาพ Hero มาสคอต แผนที่ หรือไอคอนค่านิยมใหม่จากเครื่องของคุณ หรือวางลิงก์รูปภาพได้ทุกจุด',
        zh: '直接上传或粘贴图片链接，自由替换全站 Logo、主图、吉祥物、地图及核心价值观图标。',
        no: 'Last opp nye logoer, hovedbilder, maskoter, kart eller egne kjerneverdi-ikoner.',
      },
    },
    {
      view: 'seo',
      title: {
        en: 'Step 6/10 — SEO & Keyword Optimizer',
        th: 'ขั้นที่ 6/10 — ตัวช่วยปรับแต่ง SEO & คีย์เวิร์ด',
        zh: '第 6/10 步 — SEO 与关键词优化助手',
        no: 'Steg 6/10 — SEO og nøkkelordoptimalisering',
      },
      desc: {
        en: 'Check your live SEO Score (0–100), preview Google SERP results, add 4-language target keywords in 1 click, and auto-inject Schema.org JSON-LD into <head>.',
        th: 'ดูคะแนน SEO สด (0–100) ตัวอย่างการแสดงผลบน Google เพิ่มคีย์เวิร์ด 4 ภาษาในคลิกเดียว พร้อมสร้าง Schema.org JSON-LD ลง <head> อัตโนมัติ',
        zh: '实时查看 SEO 评分与 Google 搜索预览，一键添加 4 语言目标关键词并自动注入 Schema.org JSON-LD。',
        no: 'Se sanntids SEO-poeng, Google-forhåndsvisning, nøkkelord og automatisk Schema.org JSON-LD.',
      },
    },
    {
      view: 'channels',
      title: {
        en: 'Step 7/10 — AI Floating Mascot Chat, LINE OA & Facebook Page',
        th: 'ขั้นที่ 7/10 — ตั้งค่า AI Mascot แชตมุมขวาล่าง, LINE OA & Facebook',
        zh: '第 7/10 步 — 右下角 AI 吉祥物聊天、LINE OA 与 Facebook',
        no: 'Steg 7/10 — AI-maskotchat, LINE OA og Facebook',
      },
      desc: {
        en: 'Customize the bottom-right Wilhelm AI Mascot avatar & 4-language greeting, and configure LINE OA / Facebook Messenger links and webhook tests.',
        th: 'ปรับแต่งน้อง Wilhelm AI มาสคอตมุมขวาล่าง เปลี่ยนรูป/ข้อความต้อนรับ 4 ภาษา และเชื่อมลิงก์ LINE OA กับ Facebook Page',
        zh: '自定义右下角 Wilhelm AI 吉祥物头像与 4 语言欢迎语，并配置 LINE OA 与 Facebook 主页链接。',
        no: 'Tilpass Wilhelm AI-maskoten nederst til høyre samt LINE OA- og Facebook-lenker.',
      },
    },
    {
      view: 'settings',
      title: {
        en: 'Step 8/10 — Website Display Languages (ON/OFF), Effects & Banner',
        th: 'ขั้นที่ 8/10 — เปิด/ปิด ภาษาหน้าเว็บ, Snow, เด็ก 3D และแถบประกาศ',
        zh: '第 8/10 步 — 前台语言开关、特效与顶部公告栏',
        no: 'Steg 8/10 — Språkvalg (PÅ/AV), snø, 3D-barn og banner',
      },
      desc: {
        en: 'Toggle ON/OFF which languages (EN / 中文 / TH / NO) appear on the public website, plus Snowfall, 3D Kids Playground, and the 4-language top banner.',
        th: 'เปิด-ปิดภาษา (EN / 中文 / TH / NO) ที่แสดงบนหน้าเว็บจริง พร้อมเปิด-ปิดเอฟเฟกต์หิมะ เด็ก 3D และแถบประกาศ 4 ภาษา',
        zh: '一键控制前台显示哪些语言（EN / 中文 / TH / NO），以及雪花特效、3D 场景与顶部公告栏。',
        no: 'Slå av/på hvilke språk som vises på nettsiden, samt snøfall, 3D-barn og toppbanner.',
      },
    },
    {
      view: 'inquiries',
      title: {
        en: 'Step 9/10 — Campus Visit Inquiries & Member Roles',
        th: 'ขั้นที่ 9/10 — ติดตามคิวนัดเยี่ยมชมและจัดการสมาชิก',
        zh: '第 9/10 步 — 校园参观预约跟进与会员管理',
        no: 'Steg 9/10 — Skolebesøk og medlemmer',
      },
      desc: {
        en: 'Track every parent inquiry from New → Contacted → Scheduled → Enrolled (synced with Inbox Mail replies) and manage parent/teacher/admin roles.',
        th: 'อัปเดตสถานะผู้ปกครองตั้งแต่ New → Contacted → Scheduled → Enrolled (ซิงก์กับ Inbox Mail) และจัดการสิทธิ์สมาชิก',
        zh: '追踪家长预约状态（与收件箱回复自动同步），并在会员页管理家长、教师与管理员权限。',
        no: 'Følg opp forespørsler fra Ny til Innmeldt (synkronisert med Innboks) og administrer roller.',
      },
    },
    {
      view: 'mcp',
      title: {
        en: 'Step 10/10 — AI Automation via MCP Server',
        th: 'ขั้นที่ 10/10 — สั่งงานด้วย AI ผ่าน MCP Server',
        zh: '第 10/10 步 — 通过 MCP 连接 AI 助手',
        no: 'Steg 10/10 — AI-automatisering via MCP',
      },
      desc: {
        en: 'Copy the MCP config for Antigravity or Claude Desktop and test all 8 MCP tools live right here!',
        th: 'คัดลอก Config ไปเชื่อมต่อ AI Agent และทดสอบเรียกใช้ MCP Tools ทั้ง 8 ตัวได้ทันที!',
        zh: '复制 MCP 配置连接 AI 助手，并在此直接测试 8 个 MCP 工具！',
        no: 'Kopier MCP-oppsettet og test alle 8 MCP-verktøyene direkte her!',
      },
    },
  ];

  const handleUploadMediaFile = async (key: keyof SiteMedia, file: File) => {
    if (!token) return;
    setUploadingKey(key);
    setErrorMsg('');
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsDataURL(file);
      });
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ filename: key, dataUrl }),
      });
      const d = await res.json();
      if (!res.ok) {
        setErrorMsg(d.error || 'Upload failed');
        return;
      }
      const nextSettings: SiteSettings = {
        ...draftSettings,
        media: { ...draftSettings.media, [key]: d.url },
      };
      setDraftSettings(nextSettings);
      await fetch('/api/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(nextSettings),
      });
      await refreshCms();
      showToast(`Updated ${key} image!`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploadingKey(null);
    }
  };

  const unreadInboxCount = inboxMails.filter((m) => !m.is_read && m.folder === 'inbox').length;

  const navItems: { id: DashboardView; label: string; icon: React.FC<{ className?: string }>; badge?: number }[] = [
    { id: 'overview', label: ui.nav.overview, icon: LayoutDashboard },
    { id: 'inbox', label: uiLang === 'th' ? 'Inbox Mail (กล่องจดหมาย)' : uiLang === 'zh' ? '收件箱 (Inbox Mail)' : uiLang === 'no' ? 'Innboks (Mail)' : 'Inbox Mail', icon: Mail, badge: unreadInboxCount || undefined },
    { id: 'lineoa', label: uiLang === 'th' ? 'LINE OA แชต & จัดการ' : uiLang === 'zh' ? 'LINE OA 聊天与管理' : uiLang === 'no' ? 'LINE OA Chat & Admin' : 'LINE OA Chat & Manager', icon: MessageCircle },
    { id: 'content', label: ui.nav.content, icon: FileEdit },
    { id: 'media', label: uiLang === 'th' ? 'รูปภาพ & ไอคอน' : uiLang === 'zh' ? '图片与图标' : uiLang === 'no' ? 'Bilder & Ikoner' : 'Media & Icons', icon: ImageIcon },
    { id: 'seo', label: uiLang === 'th' ? 'SEO & คีย์เวิร์ด' : uiLang === 'zh' ? 'SEO 与关键词' : uiLang === 'no' ? 'SEO & Nøkkelord' : 'SEO & Keywords', icon: Search },
    { id: 'channels', label: uiLang === 'th' ? 'AI แชต / LINE / FB' : uiLang === 'zh' ? 'AI 聊天 / LINE / FB' : uiLang === 'no' ? 'AI Chat / LINE / FB' : 'AI Chat, LINE & FB', icon: MessageCircle },
    { id: 'settings', label: ui.nav.settings, icon: Settings },
    { id: 'members', label: ui.nav.members, icon: Users, badge: members.length },
    { id: 'inquiries', label: ui.nav.inquiries, icon: ClipboardList, badge: inquiryStats.new || undefined },
    { id: 'mcp', label: ui.nav.mcp, icon: Cpu },
    { id: 'guide', label: ui.nav.guide, icon: BookOpen },
  ];

  const currentViewTitle = navItems.find((n) => n.id === view)?.label || 'Dashboard';

  return (
    <div className="fixed inset-0 z-50 bg-slate-100 flex overflow-hidden">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* LEFT SIDEBAR */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-68 bg-[#133B63] text-white flex flex-col transition-transform duration-200 shrink-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img src="/images/logo-white.png" alt="KF Bangkok" className="h-8 w-auto" />
            <span className="text-[10px] font-extrabold uppercase tracking-wider bg-[#FAA819] text-white px-2 py-0.5 rounded-md">
              CMS
            </span>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setView(item.id);
                  setSidebarOpen(false);
                  setErrorMsg('');
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#2397C8] text-white shadow-sm'
                    : 'text-sky-100/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.badge !== undefined && (
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                      active ? 'bg-white/25 text-white' : 'bg-[#FAA819] text-white'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Sidebar Actions */}
        <div className="p-3 border-t border-white/10 space-y-2">
          <button
            type="button"
            onClick={onClose}
            className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold py-2.5 rounded-xl transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{ui.backToSite}</span>
          </button>

          <div className="flex items-center justify-between px-2 pt-1 text-xs text-sky-200/80">
            <span className="truncate font-medium">{user.full_name}</span>
            <button
              type="button"
              onClick={() => {
                logout();
                onClose();
              }}
              title={ui.signOutTooltip}
              className="p-1.5 rounded-lg hover:bg-rose-500/20 text-rose-300 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT WORKSPACE */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Dashboard Header */}
        <header className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-[#1C538A]">{currentViewTitle}</h1>
              <p className="text-xs text-slate-500 hidden sm:block">
                {ui.headerSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {statusMsg && (
              <span className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold px-3.5 py-1.5 rounded-full">
                <CheckCircle2 className="w-4 h-4" />
                <span>{statusMsg}</span>
              </span>
            )}

            {/* Admin UI Language Switcher */}
            <div
              role="group"
              aria-label="Admin Dashboard language"
              className="inline-flex items-center bg-slate-100 border border-slate-200 rounded-full p-0.5"
            >
              {(
                [
                  { code: 'en', label: 'EN', flag: '🇬🇧' },
                  { code: 'zh', label: '中文', flag: '🇨🇳' },
                  { code: 'th', label: 'TH', flag: '🇹🇭' },
                  { code: 'no', label: 'NO', flag: '🇳🇴' },
                ] as const
              ).map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setUiLang(item.code)}
                  className={`flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                    uiLang === item.code
                      ? 'bg-[#1C538A] text-white shadow-2xs'
                      : 'text-slate-600 hover:text-[#1C538A]'
                  }`}
                >
                  <span aria-hidden="true">{item.flag}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setView('overview');
                setWalkthroughStep(0);
              }}
              className="hidden md:inline-flex items-center gap-1.5 bg-[#FAA819] hover:bg-[#e5960b] text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow-xs cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{uiLang === 'th' ? 'ทัวร์สอนใช้งาน' : uiLang === 'zh' ? '互动导览' : 'Walkthrough'}</span>
            </button>

            <button
              type="button"
              onClick={loadAdminData}
              className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
              title={ui.refreshTooltip}
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#E5F5FA] hover:bg-sky-100 text-[#1C538A] text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{ui.viewLiveSite}</span>
            </button>
          </div>
        </header>

        {errorMsg && (
          <div className="mx-6 mt-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold px-4 py-2.5 shrink-0">
            {errorMsg}
          </div>
        )}

        {/* Scrollable Workspace Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* ================= OVERVIEW DASHBOARD ================= */}
          {view === 'overview' && (
            <>
              {/* Admin Onboarding Welcome & Interactive Progress Checklist */}
              {(() => {
                const pickUi = (th: string, en: string, no: string, zh: string) =>
                  uiLang === 'th' ? th : uiLang === 'zh' ? zh : uiLang === 'no' ? no : en;
                const adminTasks = [
                  {
                    id: 'overview',
                    done: adminOnboardingSteps.includes('overview'),
                    label: pickUi(
                      'เข้าสู่ระบบ Admin CMS และดูภาพรวม',
                      'Sign in & review Overview KPIs',
                      'Logg inn og se oversikten',
                      '登录并查看控制台概览'
                    ),
                    actionLabel: '',
                    onAction: undefined as (() => void) | undefined,
                  },
                  {
                    id: 'inbox',
                    done: adminOnboardingSteps.includes('inbox'),
                    label: pickUi(
                      'ตรวจ Inbox Mail จากฟอร์มนัดเยี่ยมชม',
                      'Check Inbox Mail & Quick Replies',
                      'Sjekk Innboks og hurtigsvar',
                      '查看收件箱 (Inbox Mail) 与快捷回复'
                    ),
                    actionLabel: pickUi('เปิด Inbox →', 'Open Inbox →', 'Åpne Innboks →', '打开收件箱 →'),
                    onAction: () => setView('inbox'),
                  },
                  {
                    id: 'lineoa',
                    done: adminOnboardingSteps.includes('lineoa'),
                    label: pickUi(
                      'เชื่อมต่อ LINE OA Suite 7 ระบบจริง',
                      'Explore 7-Tab LINE OA Suite',
                      'Utforsk LINE OA-suite',
                      '配置 7 合 1 LINE OA 真实套件'
                    ),
                    actionLabel: pickUi('เปิด LINE OA →', 'Open LINE OA →', 'Åpne LINE OA →', '打开 LINE OA →'),
                    onAction: () => setView('lineoa'),
                  },
                  {
                    id: 'seo',
                    done: adminOnboardingSteps.includes('seo'),
                    label: pickUi(
                      'ปรับแต่ง SEO & คีย์เวิร์ด + ภาษาหน้าเว็บ',
                      'Optimize SEO, Keywords & Languages',
                      'Optimaliser SEO og språk',
                      '优化 SEO 关键词与前台语言开关'
                    ),
                    actionLabel: pickUi('เปิด SEO →', 'Open SEO →', 'Åpne SEO →', '打开 SEO →'),
                    onAction: () => setView('seo'),
                  },
                  {
                    id: 'media',
                    done: adminOnboardingSteps.includes('media'),
                    label: pickUi(
                      'ปรับแต่งรูปภาพ ไอคอน & AI Mascot Chat',
                      'Customize Media, Icons & AI Mascot',
                      'Tilpass bilder og AI-maskot',
                      '自定义图片图标与 AI 吉祥物聊天'
                    ),
                    actionLabel: pickUi('เปิด Media →', 'Open Media →', 'Åpne Media →', '打开媒体库 →'),
                    onAction: () => setView('media'),
                  },
                  {
                    id: 'walkthrough',
                    done: adminOnboardingSteps.includes('walkthrough'),
                    label: pickUi(
                      'ชมทัวร์สอนใช้งานล่าสุด (10 ขั้น)',
                      'Complete the 10-Step Walkthrough',
                      'Fullfør 10-stegs interaktiv guide',
                      '完成最新 10 步互动导览教程'
                    ),
                    actionLabel: pickUi('เริ่มทัวร์ 10 ขั้น', 'Start 10-Step', 'Start guide', '开始 10 步导览'),
                    onAction: () => {
                      setView('overview');
                      setWalkthroughStep(0);
                    },
                  },
                ];
                const doneCount = adminTasks.filter((t) => t.done).length;
                const pct = Math.round((doneCount / adminTasks.length) * 100);

                if (adminOnboardingDismissed) {
                  return (
                    <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-sky-200 rounded-2xl px-4 py-3 shadow-2xs">
                      <span className="inline-flex items-center gap-2 text-xs font-bold text-[#1C538A]">
                        <Compass className="w-4 h-4 text-[#2397C8]" />
                        <span>
                          {pickUi(
                            'เช็กลิสต์เริ่มต้นสำหรับผู้ดูแลระบบ (Admin Onboarding)',
                            'Admin Onboarding Checklist',
                            'Admin kom i gang-sjekkliste',
                            '管理员入门清单'
                          )}{' '}
                          — {doneCount}/{adminTasks.length} ({pct}%)
                        </span>
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setView('overview');
                            setWalkthroughStep(0);
                          }}
                          className="inline-flex items-center gap-1 bg-[#FAA819] hover:bg-[#e5960b] text-white text-xs font-bold px-3 py-1.5 rounded-xl cursor-pointer"
                        >
                          <Play className="w-3 h-3" />
                          <span>{pickUi('เริ่มทัวร์ 10 ขั้น', 'Start 10-Step Tour', 'Start guide', '开始 10 步导览')}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleAdminOnboardingDismissed(false)}
                          className="text-xs font-bold text-[#2397C8] hover:underline cursor-pointer"
                        >
                          {pickUi('แสดงเช็กลิสต์', 'Show Checklist', 'Vis sjekkliste', '展开清单')}
                        </button>
                      </div>
                    </div>
                  );
                }

                return (
                  <div className="bg-gradient-to-br from-[#133B63] via-[#1C538A] to-[#2397C8] text-white rounded-3xl p-5 sm:p-6 shadow-md space-y-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <div className="inline-flex items-center gap-1.5 bg-white/15 border border-white/20 text-[#FAA819] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>
                            {pickUi(
                              'ยินดีต้อนรับสู่ Admin CMS Onboarding',
                              'Admin CMS Onboarding',
                              'Admin CMS Kom i gang',
                              '管理员 CMS 新手引导'
                            )}
                          </span>
                        </div>
                        <h2 className="text-lg sm:text-xl font-bold">
                          {pickUi(
                            `สวัสดีคุณ ${user.full_name} — เริ่มจัดการเว็บไซต์ KF Bangkok ได้เลย!`,
                            `Welcome, ${user.full_name} — Get Started with KF Bangkok CMS`,
                            `Velkommen, ${user.full_name} — Kom i gang med KF Bangkok CMS`,
                            `欢迎，${user.full_name} — 快速上手 KF Bangkok 管理后台`
                          )}
                        </h2>
                        <p className="text-xs sm:text-sm text-sky-100 mt-1">
                          {doneCount === adminTasks.length
                            ? pickUi(
                                'ยอดเยี่ยม! คุณผ่านขั้นตอนเริ่มต้นสำหรับผู้ดูแลระบบครบทั้งหมดแล้ว 🎉',
                                'All onboarding milestones complete! You are ready to manage every part of KF Bangkok 🎉',
                                'Alle oppstartssteg er fullført! Du er klar til å administrere nettstedet 🎉',
                                '太棒了！您已完成所有管理员入门步骤 🎉'
                              )
                            : pickUi(
                                `ความคืบหน้า: ทำไปแล้ว ${doneCount} จาก ${adminTasks.length} ขั้นตอน (${pct}%) — หรือกดเริ่มทัวร์ 10 ขั้นเพื่อดูฟีเจอร์ล่าสุดทั้งหมดแบบทีละขั้น`,
                                `Progress: ${doneCount} of ${adminTasks.length} steps completed (${pct}%) — or launch the updated 10-Step Interactive Walkthrough.`,
                                `Fremdrift: ${doneCount} av ${adminTasks.length} steg fullført (${pct}%) — eller start 10-stegs guiden.`,
                                `当前进度：已完成 ${doneCount} / ${adminTasks.length} 步 (${pct}%) — 或点击启动最新 10 步互动导览。`
                              )}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setView('overview');
                            setWalkthroughStep(0);
                          }}
                          className="inline-flex items-center gap-2 bg-[#FAA819] hover:bg-[#e5960b] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-2xl shadow-md cursor-pointer"
                        >
                          <Play className="w-4 h-4" />
                          <span>
                            {pickUi(
                              'เริ่มทัวร์สอนใช้งาน (10 ขั้น)',
                              'Start 10-Step Walkthrough',
                              'Start 10-stegs guide',
                              '启动 10 步互动导览'
                            )}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleAdminOnboardingDismissed(true)}
                          className="text-xs font-semibold text-sky-100/80 hover:text-white px-2.5 py-2 rounded-xl hover:bg-white/10 cursor-pointer"
                        >
                          {pickUi('ซ่อน', 'Dismiss', 'Skjul', '收起')}
                        </button>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="h-2 w-full rounded-full bg-white/20 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#FAA819] transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    {/* 6 Interactive Onboarding Milestones */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                      {adminTasks.map((task) => (
                        <div
                          key={task.id}
                          className={`rounded-2xl p-3.5 border flex flex-col justify-between gap-2.5 transition-all ${
                            task.done
                              ? 'bg-white/15 border-emerald-300/50 text-white'
                              : 'bg-white/10 border-white/15 text-sky-50'
                          }`}
                        >
                          <div className="flex items-start gap-2 text-xs font-semibold">
                            {task.done ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                            ) : (
                              <Circle className="w-4 h-4 text-sky-200/70 shrink-0 mt-0.5" />
                            )}
                            <span className={task.done ? 'line-through opacity-85' : ''}>{task.label}</span>
                          </div>
                          {!task.done && task.onAction && task.actionLabel && (
                            <button
                              type="button"
                              onClick={task.onAction}
                              className="self-start text-[11px] font-bold bg-white text-[#1C538A] hover:bg-[#FEF4E5] px-2.5 py-1 rounded-lg cursor-pointer"
                            >
                              {task.actionLabel}
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {/* 4 KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-500">{ui.overview.totalMembers}</span>
                    <div className="w-9 h-9 rounded-xl bg-[#E5F5FA] text-[#2397C8] flex items-center justify-center">
                      <Users className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-[#1C538A]">{members.length}</div>
                  <div className="text-xs text-slate-500 mt-1">{ui.overview.totalMembersSub}</div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-500">{ui.overview.inquiriesTitle}</span>
                    <div className="w-9 h-9 rounded-xl bg-[#FEF4E5] text-[#FAA819] flex items-center justify-center">
                      <ClipboardList className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-[#1C538A]">{inquiries.length}</div>
                  <div className="text-xs text-[#D91C5C] font-semibold mt-1">
                    {ui.overview.newCountPrefix}{inquiryStats.new}{ui.overview.newCountSuffix}
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-500">{ui.overview.languagesTitle}</span>
                    <div className="w-9 h-9 rounded-xl bg-[#E5F3F2] text-[#00958C] flex items-center justify-center">
                      <Globe className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-[#1C538A]">
                    {(['en', 'zh', 'th', 'no'] as Language[]).filter(
                      (c) => settings.enabledLanguages?.[c] !== false
                    ).length}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">{ui.overview.languagesSub}</div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-500">{ui.overview.mcpTitle}</span>
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <Cpu className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-xl font-bold text-emerald-600 flex items-center gap-2 mt-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>ONLINE</span>
                  </div>
                  <div className="text-xs text-slate-500 mt-2">
                    {mcpInfo?.tools.length || 8} {ui.overview.mcpSubSuffix}
                  </div>
                </div>
              </div>

              {/* Pipeline & Quick Actions */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Inquiry Pipeline */}
                <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="font-bold text-[#1C538A] flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-[#2397C8]" />
                      <span>{ui.overview.pipelineTitle}</span>
                    </h2>
                    <button
                      type="button"
                      onClick={() => setView('inquiries')}
                      className="text-xs font-bold text-[#2397C8] hover:underline cursor-pointer"
                    >
                      {ui.overview.viewAll}
                    </button>
                  </div>

                  <div className="space-y-3.5">
                    {[
                      { key: 'new', label: ui.overview.pipelineStages.new, count: inquiryStats.new, color: '#2397C8' },
                      { key: 'contacted', label: ui.overview.pipelineStages.contacted, count: inquiryStats.contacted, color: '#FAA819' },
                      { key: 'scheduled', label: ui.overview.pipelineStages.scheduled, count: inquiryStats.scheduled, color: '#8B5CF6' },
                      { key: 'enrolled', label: ui.overview.pipelineStages.enrolled, count: inquiryStats.enrolled, color: '#00958C' },
                    ].map((row) => {
                      const pct = inquiries.length > 0 ? Math.round((row.count / inquiries.length) * 100) : 0;
                      return (
                        <div key={row.key}>
                          <div className="flex justify-between text-xs font-semibold mb-1">
                            <span className="text-slate-700">{row.label}</span>
                            <span className="text-[#1C538A]">{row.count} ({pct}%)</span>
                          </div>
                          <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{ width: `${pct}%`, backgroundColor: row.color }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-3">
                  <h2 className="font-bold text-[#1C538A] flex items-center gap-2 mb-4">
                    <Sparkles className="w-5 h-5 text-[#FAA819]" />
                    <span>{ui.overview.quickActionsTitle}</span>
                  </h2>
                  {[
                    {
                      ...ui.overview.quickActions[0],
                      action: () => {
                        setEditSection('hero');
                        setView('content');
                      },
                    },
                    {
                      ...ui.overview.quickActions[1],
                      action: () => setView('settings'),
                    },
                    {
                      ...ui.overview.quickActions[2],
                      action: () => setView('members'),
                    },
                    {
                      ...ui.overview.quickActions[3],
                      action: () => setView('mcp'),
                    },
                  ].map((q, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={q.action}
                      className="w-full text-left p-3.5 rounded-xl border border-slate-200 hover:border-[#2397C8] hover:bg-[#E5F5FA]/40 transition-all cursor-pointer"
                    >
                      <div className="text-sm font-bold text-[#1C538A]">{q.title}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{q.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ================= VISUAL CONTENT EDITOR ================= */}
          {view === 'content' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Selector */}
              <div className="lg:col-span-4 xl:col-span-3 space-y-4">
                <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs">
                  <div className="text-xs font-bold text-slate-500 mb-2">{ui.content.step1Lang}</div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {(
                      [
                        { code: 'en', label: '🇬🇧 EN' },
                        { code: 'zh', label: '🇨🇳 中文' },
                        { code: 'th', label: '🇹🇭 ไทย' },
                        { code: 'no', label: '🇳🇴 NO' },
                      ] as const
                    ).map((l) => (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => setEditLang(l.code)}
                        className={`py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                          editLang === l.code
                            ? 'bg-[#1C538A] text-white shadow-xs'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs">
                  <div className="text-xs font-bold text-slate-500 mb-2">{ui.content.step2Section}</div>
                  <div className="space-y-1 max-h-[480px] overflow-y-auto pr-1">
                    {SECTION_MENU.map((sec) => (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => setEditSection(sec.id)}
                        className={`w-full flex items-center gap-2.5 text-left px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                          editSection === sec.id
                            ? 'bg-[#E5F5FA] text-[#1C538A] border border-sky-200'
                            : 'text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <span>{sec.emoji}</span>
                        <span>{sec.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Form / JSON Editor */}
              <div className="lg:col-span-8 xl:col-span-9 bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-2xs flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-100">
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-[#1C538A]">
                      {SECTION_MENU.find((s) => s.id === editSection)?.emoji}{' '}
                      {SECTION_MENU.find((s) => s.id === editSection)?.label}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {ui.content.editingPrefix} <strong className="uppercase text-[#D91C5C]">{editLang}</strong>
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="inline-flex bg-slate-100 p-1 rounded-xl">
                      <button
                        type="button"
                        onClick={() => {
                          if (editorMode === 'json') {
                            try {
                              setDraftSectionObj(JSON.parse(sectionJson));
                            } catch {
                              // ignore
                            }
                          }
                          setEditorMode('visual');
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                          editorMode === 'visual' ? 'bg-white text-[#1C538A] shadow-2xs' : 'text-slate-600'
                        }`}
                      >
                        {ui.content.visualMode}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSectionJson(JSON.stringify(draftSectionObj, null, 2));
                          setEditorMode('json');
                        }}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                          editorMode === 'json' ? 'bg-white text-[#1C538A] shadow-2xs' : 'text-slate-600'
                        }`}
                      >
                        <Code2 className="w-3.5 h-3.5" />
                        <span>{ui.content.jsonMode}</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleSaveSection}
                      className="inline-flex items-center gap-1.5 bg-[#00958C] hover:bg-[#007a73] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      <span>{ui.content.saveBtn}</span>
                    </button>
                  </div>
                </div>

                {editorMode === 'visual' ? (
                  <CmsVisualEditor
                    value={draftSectionObj}
                    onChange={(next) => {
                      setDraftSectionObj(next);
                      setSectionJson(JSON.stringify(next, null, 2));
                    }}
                  />
                ) : (
                  <textarea
                    value={sectionJson}
                    onChange={(e) => setSectionJson(e.target.value)}
                    spellCheck={false}
                    className="min-h-[460px] w-full font-mono text-xs bg-slate-950 text-sky-100 rounded-2xl p-4 border border-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2397C8]"
                  />
                )}
              </div>
            </div>
          )}

          {/* ================= MEDIA & ICONS STUDIO ================= */}
          {view === 'media' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#1C538A]">
                    {uiLang === 'th'
                      ? 'จัดการรูปภาพ โลโก้ และไอคอนทุกส่วนบนเว็บไซต์'
                      : 'Customize Website Images, Logos & Icons'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {uiLang === 'th'
                      ? 'อัปโหลดรูปใหม่จากเครื่องหรือวางลิงก์ URL แล้วกดบันทึกเพื่ออัปเดตบนหน้าเว็บทันที'
                      : 'Upload an image file or paste any URL, then click Save to update live.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSaveSettings}
                  className="inline-flex items-center gap-2 bg-[#00958C] hover:bg-[#007a73] text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-xs cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{ui.content.saveBtn}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {MEDIA_SLOTS.map((slot) => {
                  const currentVal = draftSettings.media?.[slot.key] ?? '';
                  const previewSrc = currentVal || DEFAULT_SITE_MEDIA[slot.key];
                  return (
                    <div
                      key={slot.key}
                      className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#00958C] bg-[#E5F3F2] px-2.5 py-0.5 rounded-full">
                            {slot.group}
                          </span>
                          {currentVal !== DEFAULT_SITE_MEDIA[slot.key] && (
                            <button
                              type="button"
                              onClick={() =>
                                setDraftSettings((prev) => ({
                                  ...prev,
                                  media: { ...prev.media, [slot.key]: DEFAULT_SITE_MEDIA[slot.key] },
                                }))
                              }
                              className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-[#1C538A] cursor-pointer"
                              title="Reset to default"
                            >
                              <RotateCcw className="w-3 h-3" />
                              <span>Reset</span>
                            </button>
                          )}
                        </div>
                        <div className="text-sm font-bold text-[#1C538A] mb-2">{slot.label}</div>
                        <div className="h-28 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden p-2 mb-3">
                          {previewSrc ? (
                            <img
                              src={previewSrc}
                              alt={slot.label}
                              className="max-h-full max-w-full object-contain"
                            />
                          ) : (
                            <span className="text-xs text-slate-400">Default Illustrator SVG</span>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <input
                          type="text"
                          value={currentVal}
                          onChange={(e) =>
                            setDraftSettings((prev) => ({
                              ...prev,
                              media: { ...prev.media, [slot.key]: e.target.value },
                            }))
                          }
                          placeholder="/images/... or https://..."
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-mono"
                        />
                        <label className="w-full inline-flex items-center justify-center gap-1.5 bg-[#E5F5FA] hover:bg-sky-100 text-[#1C538A] font-bold text-xs py-2 rounded-xl cursor-pointer transition-colors">
                          <Upload className="w-3.5 h-3.5" />
                          <span>
                            {uploadingKey === slot.key ? 'Uploading...' : 'Upload Image'}
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) handleUploadMediaFile(slot.key, file);
                              e.target.value = '';
                            }}
                          />
                        </label>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================= SETTINGS & EFFECTS ================= */}
          {view === 'settings' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs max-w-3xl space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    key: 'snowEnabledDefault' as const,
                    label: ui.settings.snowLabel,
                    desc: ui.settings.snowDesc,
                  },
                  {
                    key: 'show3DKids' as const,
                    label: ui.settings.kids3dLabel,
                    desc: ui.settings.kids3dDesc,
                  },
                  {
                    key: 'announcementEnabled' as const,
                    label: ui.settings.announcementLabel,
                    desc: ui.settings.announcementDesc,
                  },
                ].map((toggle) => (
                  <label
                    key={toggle.key}
                    className="flex items-start gap-3 p-4 rounded-2xl border border-slate-200 bg-slate-50 cursor-pointer hover:border-[#2397C8]"
                  >
                    <input
                      type="checkbox"
                      checked={draftSettings[toggle.key]}
                      onChange={(e) =>
                        setDraftSettings((prev) => ({ ...prev, [toggle.key]: e.target.checked }))
                      }
                      className="mt-1 w-4 h-4 accent-[#00958C]"
                    />
                    <div>
                      <div className="text-sm font-bold text-[#1C538A]">{toggle.label}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{toggle.desc}</div>
                    </div>
                  </label>
                ))}
              </div>

              {/* Website Display Languages ON/OFF Toggles */}
              <div className="space-y-3 bg-[#F4FAFC] p-5 rounded-2xl border border-sky-200">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-[#1C538A] flex items-center gap-2">
                      <Globe className="w-4 h-4 text-[#2397C8]" />
                      <span>
                        {uiLang === 'th'
                          ? 'เปิด/ปิด ภาษาที่แสดงผลบนหน้าเว็บไซต์'
                          : uiLang === 'zh'
                          ? '前台显示语言开关'
                          : uiLang === 'no'
                          ? 'Vis / skjul språk på nettsiden'
                          : 'Website Display Languages (ON / OFF)'}
                      </span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {uiLang === 'th'
                        ? 'เลือกภาษาที่ต้องการให้แสดงในแถบเมนูด้านบนของหน้าเว็บ (ต้องเปิดอย่างน้อย 1 ภาษา)'
                        : uiLang === 'zh'
                        ? '选择要在网站顶部导航栏显示的语言（至少保持 1 种语言开启）'
                        : uiLang === 'no'
                        ? 'Velg hvilke språk som vises i toppmenyen (minst 1 språk må være på)'
                        : 'Toggle which languages appear in the public website language switcher (at least 1 must stay ON).'}
                    </p>
                  </div>
                  <span className="text-xs font-extrabold text-[#00958C] bg-white border border-sky-200 px-3 py-1 rounded-full">
                    {(['en', 'zh', 'th', 'no'] as Language[]).filter(
                      (c) => (draftSettings.enabledLanguages || DEFAULT_ENABLED_LANGUAGES)[c] !== false
                    ).length}{' '}
                    / 4 Active
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {(
                    [
                      { code: 'en' as Language, flag: '🇬🇧', name: 'English (EN)', sub: 'Primary' },
                      { code: 'zh' as Language, flag: '🇨🇳', name: '中文 (ZH)', sub: 'Chinese' },
                      { code: 'th' as Language, flag: '🇹🇭', name: 'ภาษาไทย (TH)', sub: 'Thai' },
                      { code: 'no' as Language, flag: '🇳🇴', name: 'Norsk (NO)', sub: 'Norwegian' },
                    ] as const
                  ).map((item) => {
                    const currentMap = draftSettings.enabledLanguages || DEFAULT_ENABLED_LANGUAGES;
                    const isOn = currentMap[item.code] !== false;
                    const activeCount = (['en', 'zh', 'th', 'no'] as Language[]).filter(
                      (c) => currentMap[c] !== false
                    ).length;
                    const isLastActive = isOn && activeCount <= 1;

                    return (
                      <label
                        key={item.code}
                        className={`flex items-center justify-between gap-3 p-3.5 rounded-xl border transition-all ${
                          isOn
                            ? 'bg-white border-sky-200 shadow-2xs'
                            : 'bg-slate-100/80 border-slate-200 opacity-70'
                        } ${isLastActive ? 'cursor-not-allowed' : 'cursor-pointer hover:border-[#2397C8]'}`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-lg" aria-hidden="true">
                            {item.flag}
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[#1C538A] truncate">
                              {item.name}
                            </div>
                            <div className="text-[10px] font-semibold text-slate-400">
                              {isOn ? 'ON • Visible' : 'OFF • Hidden'}
                            </div>
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          checked={isOn}
                          disabled={isLastActive}
                          aria-label={`Toggle ${item.name}`}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            if (!checked && activeCount <= 1) return;
                            setDraftSettings((prev) => ({
                              ...prev,
                              enabledLanguages: {
                                ...(prev.enabledLanguages || DEFAULT_ENABLED_LANGUAGES),
                                [item.code]: checked,
                              },
                            }));
                          }}
                          className="w-4 h-4 accent-[#00958C] shrink-0"
                        />
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3 bg-[#E5F5FA]/60 p-5 rounded-2xl border border-sky-100">
                <h3 className="text-sm font-bold text-[#1C538A]">
                  {ui.settings.announcementHeader}
                </h3>
                {(['th', 'en', 'no', 'zh'] as Language[]).map((l) => (
                  <div key={l}>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                      {l}
                    </label>
                    <input
                      type="text"
                      value={draftSettings.announcementText[l]}
                      onChange={(e) =>
                        setDraftSettings((prev) => ({
                          ...prev,
                          announcementText: { ...prev.announcementText, [l]: e.target.value },
                        }))
                      }
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm"
                    />
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={handleSaveSettings}
                className="inline-flex items-center gap-2 bg-[#FAA819] hover:bg-[#e5960b] text-white font-bold text-sm px-6 py-3 rounded-xl shadow-sm cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{ui.settings.saveBtn}</span>
              </button>
            </div>
          )}

          {/* ================= MEMBERS MANAGEMENT ================= */}
          {view === 'members' && (
            <div className="space-y-5">
              {/* Add Member Form */}
              <form
                onSubmit={handleCreateMember}
                className="bg-white border border-slate-200 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-6 gap-2.5 items-end shadow-2xs"
              >
                <input
                  required
                  placeholder={ui.members.namePlaceholder}
                  value={newMember.full_name}
                  onChange={(e) => setNewMember((p) => ({ ...p, full_name: e.target.value }))}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
                />
                <input
                  required
                  type="email"
                  placeholder={ui.members.emailPlaceholder}
                  value={newMember.email}
                  onChange={(e) => setNewMember((p) => ({ ...p, email: e.target.value }))}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
                />
                <input
                  placeholder={ui.members.passwordPlaceholder}
                  value={newMember.password}
                  onChange={(e) => setNewMember((p) => ({ ...p, password: e.target.value }))}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
                />
                <select
                  value={newMember.role}
                  onChange={(e) => setNewMember((p) => ({ ...p, role: e.target.value }))}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
                >
                  <option value="parent">parent</option>
                  <option value="teacher">teacher</option>
                  <option value="admin">admin</option>
                </select>
                <input
                  placeholder={ui.members.childPlaceholder}
                  value={newMember.child_name}
                  onChange={(e) => setNewMember((p) => ({ ...p, child_name: e.target.value }))}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1 bg-[#00958C] hover:bg-[#007a73] text-white font-bold text-xs py-2.5 rounded-xl cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{ui.members.addBtn}</span>
                </button>
              </form>

              {/* Search & Role Filter */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <div className="relative flex-1 max-w-sm">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={memberSearch}
                      onChange={(e) => setMemberSearch(e.target.value)}
                      placeholder={ui.members.searchPlaceholder}
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                  <div className="flex gap-1.5">
                    {['all', 'admin', 'teacher', 'parent'].map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setMemberRoleFilter(r)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize cursor-pointer ${
                          memberRoleFilter === r
                            ? 'bg-[#1C538A] text-white'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 uppercase">
                      <tr>
                        <th className="px-4 py-3">{ui.members.colId}</th>
                        <th className="px-4 py-3">{ui.members.colMember}</th>
                        <th className="px-4 py-3">{ui.members.colRole}</th>
                        <th className="px-4 py-3">{ui.members.colChildPhone}</th>
                        <th className="px-4 py-3 text-right">{ui.members.colActions}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredMembers.map((m) => (
                        <tr key={m.id} className="hover:bg-slate-50/70">
                          <td className="px-4 py-3 font-mono text-slate-400">#{m.id}</td>
                          <td className="px-4 py-3">
                            <div className="font-bold text-[#1C538A]">{m.full_name}</div>
                            <div className="text-slate-500">{m.email}</div>
                          </td>
                          <td className="px-4 py-3">
                            <select
                              value={m.role}
                              onChange={(e) => handleRoleChange(m.id, e.target.value)}
                              className="rounded-lg border border-slate-200 px-2.5 py-1 font-bold text-[#1C538A]"
                            >
                              <option value="parent">parent</option>
                              <option value="teacher">teacher</option>
                              <option value="admin">admin</option>
                            </select>
                          </td>
                          <td className="px-4 py-3 text-slate-600">
                            {m.child_name || '-'} {m.phone ? `• ${m.phone}` : ''}
                          </td>
                          <td className="px-4 py-3 text-right">
                            {m.id !== user.id && (
                              <button
                                type="button"
                                onClick={() => handleDeleteMember(m.id)}
                                className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================= INQUIRIES PIPELINE ================= */}
          {view === 'inquiries' && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {['all', 'new', 'contacted', 'scheduled', 'enrolled'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setInquiryStatusFilter(st)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase cursor-pointer ${
                      inquiryStatusFilter === st
                        ? 'bg-[#1C538A] text-white'
                        : 'bg-white border border-slate-200 text-slate-600'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              {filteredInquiries.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500 text-sm">
                  {ui.inquiries.empty}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3">
                  {filteredInquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs flex flex-col lg:flex-row justify-between gap-4"
                    >
                      <div className="space-y-1.5 text-xs flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-sm text-[#1C538A]">
                            #{inq.id} • {inq.parent_name}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full font-bold uppercase text-[10px] border ${
                              STATUS_STYLE[inq.status] || 'bg-slate-100'
                            }`}
                          >
                            {inq.status}
                          </span>
                          <span className="text-[#00958C] font-semibold">{inq.child_age}</span>
                        </div>
                        <div className="text-slate-600">
                          📞 {inq.phone_or_line} {inq.email ? `• ✉️ ${inq.email}` : ''}
                        </div>
                        {inq.message && (
                          <p className="text-slate-700 bg-slate-50 rounded-xl px-3.5 py-2">
                            {inq.message}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
                        <input
                          type="text"
                          value={notesDraft[inq.id] ?? ''}
                          onChange={(e) =>
                            setNotesDraft((prev) => ({ ...prev, [inq.id]: e.target.value }))
                          }
                          placeholder={ui.inquiries.notePlaceholder}
                          className="rounded-xl border border-slate-200 px-3 py-2 text-xs min-w-[200px]"
                        />
                        <select
                          value={inq.status}
                          onChange={(e) =>
                            handleUpdateInquiry(inq.id, e.target.value, notesDraft[inq.id] ?? '')
                          }
                          className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-[#1C538A]"
                        >
                          <option value="new">new</option>
                          <option value="contacted">contacted</option>
                          <option value="scheduled">scheduled</option>
                          <option value="enrolled">enrolled</option>
                        </select>
                        <button
                          type="button"
                          onClick={() =>
                            handleUpdateInquiry(inq.id, inq.status, notesDraft[inq.id] ?? '')
                          }
                          className="bg-[#00958C] hover:bg-[#007a73] text-white text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer"
                        >
                          {ui.inquiries.saveNoteBtn}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ================= MCP SERVER ================= */}
          {view === 'mcp' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 space-y-4">
                <div className="rounded-2xl bg-[#133B63] text-white p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FAA819]">
                      <Cpu className="w-4 h-4" />
                      <span>{ui.mcp.title}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-full">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      LIVE
                    </span>
                  </div>
                  <p className="text-xs text-sky-100/90 leading-relaxed mb-3">
                    {ui.mcp.desc}
                  </p>
                  <div className="text-xs font-mono bg-black/30 rounded-xl p-3 space-y-1 text-sky-200">
                    <div>HTTP MCP: {mcpInfo?.httpUrl || 'http://localhost:4000/mcp'}</div>
                    <div>Stdio CLI: {mcpInfo?.stdioCommand || 'npm run mcp'}</div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-600">MCP Client Config (JSON)</span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(mcpConfigSnippet);
                        setCopiedConfig(true);
                        setTimeout(() => setCopiedConfig(false), 2000);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#2397C8] hover:underline cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copiedConfig ? 'Copied!' : 'Copy JSON'}</span>
                    </button>
                  </div>
                  <pre className="text-[11px] font-mono bg-slate-950 text-sky-100 rounded-xl p-4 overflow-x-auto">
                    {mcpConfigSnippet}
                  </pre>
                </div>
              </div>

              <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
                <h3 className="text-sm font-bold text-[#1C538A]">
                  {ui.mcp.testerTitle}
                </h3>
                <select
                  value={selectedTool}
                  onChange={(e) => {
                    const name = e.target.value;
                    setSelectedTool(name);
                    const found = mcpInfo?.tools.find((t) => t.name === name);
                    setToolArgsJson(JSON.stringify(found?.exampleArgs || {}, null, 2));
                  }}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-bold text-[#1C538A]"
                >
                  {(mcpInfo?.tools || []).map((t) => (
                    <option key={t.name} value={t.name}>
                      {t.name} — {t.description}
                    </option>
                  ))}
                </select>
                <textarea
                  rows={5}
                  value={toolArgsJson}
                  onChange={(e) => setToolArgsJson(e.target.value)}
                  spellCheck={false}
                  className="w-full font-mono text-xs bg-slate-950 text-amber-200 rounded-xl p-3"
                />
                <button
                  type="button"
                  onClick={handleRunMcpTool}
                  className="inline-flex items-center gap-2 bg-[#00958C] hover:bg-[#007a73] text-white font-bold text-xs px-5 py-2.5 rounded-xl cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{ui.mcp.runBtn}</span>
                </button>
                {mcpOutput && (
                  <pre className="text-[11px] font-mono bg-slate-900 text-emerald-300 rounded-xl p-3 max-h-60 overflow-auto">
                    {mcpOutput}
                  </pre>
                )}
              </div>
            </div>
          )}

          {/* ================= INBOX MAIL ================= */}
          {view === 'inbox' && (
            <AdminInboxPanel
              mails={inboxMails}
              token={token}
              uiLang={uiLang}
              draftSettings={draftSettings}
              setDraftSettings={setDraftSettings}
              onSaveSettings={handleSaveSettings}
              onReload={loadAdminData}
              showToast={showToast}
            />
          )}

          {/* ================= LINE OA LIVE CHAT & MANAGER ================= */}
          {view === 'lineoa' && (
            <AdminLineOaPanel
              token={token}
              adminEmail={user?.email || 'admin@kfbangkok.com'}
              uiLang={uiLang}
              showToast={showToast}
            />
          )}

          {/* ================= SEO & KEYWORDS OPTIMIZER ================= */}
          {view === 'seo' && (
            <AdminSeoPanel
              draftSettings={draftSettings}
              setDraftSettings={setDraftSettings}
              onSave={handleSaveSettings}
              uiLang={uiLang}
            />
          )}

          {/* ================= AI CHAT, LINE OA & FACEBOOK PAGE ================= */}
          {view === 'channels' && (
            <AdminChannelsPanel
              draftSettings={draftSettings}
              setDraftSettings={setDraftSettings}
              onSave={handleSaveSettings}
              token={token}
              uiLang={uiLang}
            />
          )}

          {/* ================= USER GUIDE (สอนการใช้งาน) ================= */}
          {view === 'guide' && (
            <div className="max-w-5xl space-y-6">
              <div className="rounded-3xl bg-gradient-to-r from-[#133B63] via-[#1C538A] to-[#00958C] text-white p-6 sm:p-8 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-white/15 px-3.5 py-1 rounded-full mb-3">
                    <HelpCircle className="w-4 h-4 text-[#FAA819]" />
                    <span>{ui.guide.badge}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold mb-2">{ui.guide.title}</h2>
                  <p className="text-sm text-sky-100/90 max-w-2xl leading-relaxed">
                    {ui.guide.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setView('overview');
                    setWalkthroughStep(0);
                  }}
                  className="shrink-0 inline-flex items-center gap-2 bg-[#FAA819] hover:bg-[#e5960b] text-white font-bold text-sm px-5 py-3 rounded-2xl shadow-lg cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  <span>{uiLang === 'th' ? 'เริ่มทัวร์สอนใช้งาน (10 ขั้น)' : 'Start 10-Step Walkthrough'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {ui.guide.chapters.map((ch, idx) => {
                  const targets: DashboardView[] = ['content', 'settings', 'inquiries', 'mcp'];
                  return (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#2397C8] bg-[#E5F5FA] px-3 py-1 rounded-full">
                          {ch.tag}
                        </span>
                        <button
                          type="button"
                          onClick={() => setView(targets[idx] || 'overview')}
                          className="text-xs font-bold text-[#00958C] hover:underline cursor-pointer"
                        >
                          {ch.cta}
                        </button>
                      </div>
                      <h3 className="text-base font-bold text-[#1C538A]">{ch.title}</h3>
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                        {ch.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#00958C] font-bold">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-[#FEF4E5] border border-amber-200 p-5 flex items-start gap-3.5">
                <ShieldCheck className="w-6 h-6 text-[#FAA819] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <strong className="text-[#1C538A]">{ui.guide.securityTitle}</strong>{' '}
                  {ui.guide.securityBody}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* INTERACTIVE STEP-BY-STEP WALKTHROUGH WIZARD */}
      {walkthroughStep !== null && WALKTHROUGH_STEPS[walkthroughStep] && (
        <div className="fixed bottom-5 right-5 z-50 max-w-md w-[calc(100%-2.5rem)] bg-white rounded-3xl shadow-2xl border-2 border-[#FAA819] p-5">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FAA819] bg-[#FEF4E5] px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Walkthrough</span>
            </span>
            <button
              type="button"
              onClick={() => setWalkthroughStep(null)}
              className="p-1 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
              aria-label="Close walkthrough"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <h3 className="text-base font-bold text-[#1C538A] mb-1.5">
            {WALKTHROUGH_STEPS[walkthroughStep].title[uiLang]}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
            {WALKTHROUGH_STEPS[walkthroughStep].desc[uiLang]}
          </p>
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={walkthroughStep === 0}
              onClick={() => {
                const prev = Math.max(0, walkthroughStep - 1);
                setWalkthroughStep(prev);
                setView(WALKTHROUGH_STEPS[prev].view);
              }}
              className="px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
            >
              ← Back
            </button>
            <div className="flex gap-1">
              {WALKTHROUGH_STEPS.map((_, idx) => (
                <span
                  key={idx}
                  className={`w-2 h-2 rounded-full ${
                    idx === walkthroughStep ? 'bg-[#FAA819]' : 'bg-slate-200'
                  }`}
                />
              ))}
            </div>
            {walkthroughStep < WALKTHROUGH_STEPS.length - 1 ? (
              <button
                type="button"
                onClick={() => {
                  const next = walkthroughStep + 1;
                  setWalkthroughStep(next);
                  setView(WALKTHROUGH_STEPS[next].view);
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[#1C538A] hover:bg-[#143d66] text-white cursor-pointer"
              >
                Next →
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  markAdminOnboardingDone('walkthrough');
                  setWalkthroughStep(null);
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[#00958C] hover:bg-[#007a73] text-white cursor-pointer"
              >
                Finish ✓
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
