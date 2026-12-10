import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  FileEdit,
  Globe,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Menu,
  Play,
  Plus,
  RefreshCw,
  Save,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useAuth, MemberProfile } from '../context/AuthContext';
import { useLanguage, SiteSettings } from '../i18n/LanguageContext';
import { Language } from '../i18n/translations';
import { CmsVisualEditor } from './CmsVisualEditor';

interface AdminDashboardProps {
  open: boolean;
  onClose: () => void;
}

type DashboardView = 'overview' | 'content' | 'settings' | 'members' | 'inquiries' | 'mcp' | 'guide';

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
  const { allContent, settings, refreshCms } = useLanguage();

  const [view, setView] = useState<DashboardView>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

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

  // Inquiries
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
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
      const [mRes, iRes, mcpRes] = await Promise.all([
        fetch('/api/members', { headers }),
        fetch('/api/inquiries', { headers }),
        fetch('/api/mcp/info'),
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

  const navItems: { id: DashboardView; label: string; icon: React.FC<{ className?: string }>; badge?: number }[] = [
    { id: 'overview', label: 'ภาพรวม (Overview)', icon: LayoutDashboard },
    { id: 'content', label: 'แก้ไขเนื้อหาเว็บ (CMS)', icon: FileEdit },
    { id: 'settings', label: 'ตั้งค่า & Effects', icon: Settings },
    { id: 'members', label: 'จัดการสมาชิก', icon: Users, badge: members.length },
    { id: 'inquiries', label: 'คิวนัดเยี่ยมชม', icon: ClipboardList, badge: inquiryStats.new || undefined },
    { id: 'mcp', label: 'เชื่อมต่อ MCP', icon: Cpu },
    { id: 'guide', label: 'สอนการใช้งาน', icon: BookOpen },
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
            <span>กลับสู่หน้าเว็บไซต์</span>
          </button>

          <div className="flex items-center justify-between px-2 pt-1 text-xs text-sky-200/80">
            <span className="truncate font-medium">{user.full_name}</span>
            <button
              type="button"
              onClick={() => {
                logout();
                onClose();
              }}
              title="ออกจากระบบ"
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
                ระบบจัดการเว็บไซต์ KF Bangkok • เชื่อมต่อ SQLite & MCP Real-time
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
            <button
              type="button"
              onClick={loadAdminData}
              className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
              title="รีเฟรชข้อมูล"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#E5F5FA] hover:bg-sky-100 text-[#1C538A] text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>ดูหน้าเว็บจริง</span>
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
              {/* 4 KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-500">สมาชิกทั้งหมด</span>
                    <div className="w-9 h-9 rounded-xl bg-[#E5F5FA] text-[#2397C8] flex items-center justify-center">
                      <Users className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-[#1C538A]">{members.length}</div>
                  <div className="text-xs text-slate-500 mt-1">ผู้ปกครอง ครู และแอดมิน</div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-500">คิวนัดเยี่ยมชมโรงเรียน</span>
                    <div className="w-9 h-9 rounded-xl bg-[#FEF4E5] text-[#FAA819] flex items-center justify-center">
                      <ClipboardList className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-[#1C538A]">{inquiries.length}</div>
                  <div className="text-xs text-[#D91C5C] font-semibold mt-1">
                    รอติดต่อใหม่ {inquiryStats.new} รายการ
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-500">ระบบภาษาหน้าเว็บ</span>
                    <div className="w-9 h-9 rounded-xl bg-[#E5F3F2] text-[#00958C] flex items-center justify-center">
                      <Globe className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-[#1C538A]">4 ภาษา</div>
                  <div className="text-xs text-slate-500 mt-1">🇹🇭 ไทย • 🇬🇧 EN • 🇳🇴 Norsk • 🇨🇳 中文</div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-500">MCP Server</span>
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <Cpu className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-xl font-bold text-emerald-600 flex items-center gap-2 mt-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>ONLINE</span>
                  </div>
                  <div className="text-xs text-slate-500 mt-2">
                    {mcpInfo?.tools.length || 8} Tools พร้อมใช้งาน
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
                      <span>สถานะผู้สนใจสมัครเรียน (Admissions Pipeline)</span>
                    </h2>
                    <button
                      type="button"
                      onClick={() => setView('inquiries')}
                      className="text-xs font-bold text-[#2397C8] hover:underline cursor-pointer"
                    >
                      ดูทั้งหมด →
                    </button>
                  </div>

                  <div className="space-y-3.5">
                    {[
                      { key: 'new', label: 'เข้ามาใหม่ (New)', count: inquiryStats.new, color: '#2397C8' },
                      { key: 'contacted', label: 'ติดต่อแล้ว (Contacted)', count: inquiryStats.contacted, color: '#FAA819' },
                      { key: 'scheduled', label: 'นัดเยี่ยมชมแล้ว (Scheduled)', count: inquiryStats.scheduled, color: '#8B5CF6' },
                      { key: 'enrolled', label: 'สมัครเรียนแล้ว (Enrolled)', count: inquiryStats.enrolled, color: '#00958C' },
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
                    <span>ทางลัดจัดการระบบ (Quick Actions)</span>
                  </h2>
                  {[
                    {
                      title: 'แก้ไขข้อความหน้าแรก (Hero & Intro)',
                      desc: 'ปรับหัวข้อ คำทักทาย และปุ่ม CTA ทั้ง 3 ภาษา',
                      action: () => {
                        setEditSection('hero');
                        setView('content');
                      },
                    },
                    {
                      title: 'เปิด/ปิด เอฟเฟกต์หิมะ & เด็ก 3D',
                      desc: 'ตั้งค่า Snow Effect, 3D Kids และแถบประกาศด้านบน',
                      action: () => setView('settings'),
                    },
                    {
                      title: 'เพิ่มบัญชีครู / ผู้ปกครอง',
                      desc: 'จัดการสิทธิ์สมาชิกในโรงเรียน',
                      action: () => setView('members'),
                    },
                    {
                      title: 'ทดสอบสั่งงานผ่าน MCP Server',
                      desc: 'ดู Endpoint และลองเรียก Tools โดยตรง',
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
                  <div className="text-xs font-bold text-slate-500 mb-2">1. เลือกภาษาที่ต้องการแก้</div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {(
                      [
                        { code: 'th', label: '🇹🇭 ไทย' },
                        { code: 'en', label: '🇬🇧 EN' },
                        { code: 'no', label: '🇳🇴 NO' },
                        { code: 'zh', label: '🇨🇳 中文' },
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
                  <div className="text-xs font-bold text-slate-500 mb-2">2. เลือกหัวข้อบนหน้าเว็บ</div>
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
                      ภาษาที่กำลังแก้ไข: <strong className="uppercase text-[#D91C5C]">{editLang}</strong>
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
                        ฟอร์มใช้งานง่าย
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
                        <span>JSON</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleSaveSection}
                      className="inline-flex items-center gap-1.5 bg-[#00958C] hover:bg-[#007a73] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      <span>บันทึกการเปลี่ยนแปลง</span>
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

          {/* ================= SETTINGS & EFFECTS ================= */}
          {view === 'settings' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs max-w-3xl space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    key: 'snowEnabledDefault' as const,
                    label: '❄️ Snow Effect',
                    desc: 'เปิดหิมะโปรยปรายบนหน้าเว็บ',
                  },
                  {
                    key: 'show3DKids' as const,
                    label: '🧊 3D Kids Scene',
                    desc: 'แสดงสนามเด็กเล่น 3 มิติ',
                  },
                  {
                    key: 'announcementEnabled' as const,
                    label: '📢 แถบประกาศบนสุด',
                    desc: 'แสดงข้อความต้อนรับด้านบน',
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

              <div className="space-y-3 bg-[#E5F5FA]/60 p-5 rounded-2xl border border-sky-100">
                <h3 className="text-sm font-bold text-[#1C538A]">
                  ข้อความแถบประกาศด้านบน (4 ภาษา)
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
                <span>บันทึกการตั้งค่าเว็บไซต์</span>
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
                  placeholder="ชื่อ-นามสกุล *"
                  value={newMember.full_name}
                  onChange={(e) => setNewMember((p) => ({ ...p, full_name: e.target.value }))}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
                />
                <input
                  required
                  type="email"
                  placeholder="Email *"
                  value={newMember.email}
                  onChange={(e) => setNewMember((p) => ({ ...p, email: e.target.value }))}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
                />
                <input
                  placeholder="Password (default: member1234)"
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
                  placeholder="ชื่อน้อง"
                  value={newMember.child_name}
                  onChange={(e) => setNewMember((p) => ({ ...p, child_name: e.target.value }))}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1 bg-[#00958C] hover:bg-[#007a73] text-white font-bold text-xs py-2.5 rounded-xl cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>เพิ่มสมาชิก</span>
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
                      placeholder="ค้นหาชื่อ, อีเมล หรือชื่อน้อง..."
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
                        <th className="px-4 py-3">ID</th>
                        <th className="px-4 py-3">สมาชิก</th>
                        <th className="px-4 py-3">สิทธิ์ (Role)</th>
                        <th className="px-4 py-3">ชื่อน้อง / เบอร์โทร</th>
                        <th className="px-4 py-3 text-right">จัดการ</th>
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
                  ยังไม่มีรายการนัดเยี่ยมชมในสถานะนี้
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
                          placeholder="บันทึกช่วยจำแอดมิน..."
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
                          บันทึกโน้ต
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
                      <span>KF Bangkok MCP Server</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-full">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      LIVE
                    </span>
                  </div>
                  <p className="text-xs text-sky-100/90 leading-relaxed mb-3">
                    เชื่อมต่อ AI Agent (Antigravity, Claude Desktop, Cursor) เข้ากับระบบ CMS และสมาชิกของ KF Bangkok ได้ทันที:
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
                  ทดสอบเรียกใช้ MCP Tool สดๆ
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
                  <span>Run MCP Tool</span>
                </button>
                {mcpOutput && (
                  <pre className="text-[11px] font-mono bg-slate-900 text-emerald-300 rounded-xl p-3 max-h-60 overflow-auto">
                    {mcpOutput}
                  </pre>
                )}
              </div>
            </div>
          )}

          {/* ================= USER GUIDE (สอนการใช้งาน) ================= */}
          {view === 'guide' && (
            <div className="max-w-5xl space-y-6">
              {/* Top Welcome Banner */}
              <div className="rounded-3xl bg-gradient-to-r from-[#133B63] via-[#1C538A] to-[#00958C] text-white p-6 sm:p-8 shadow-md">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-white/15 px-3.5 py-1 rounded-full mb-3">
                  <HelpCircle className="w-4 h-4 text-[#FAA819]" />
                  <span>คู่มือการใช้งานระบบหลังบ้าน (Admin User Guide)</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold mb-2">
                  ยินดีต้อนรับสู่ระบบจัดการเว็บไซต์ KF Bangkok
                </h2>
                <p className="text-sm text-sky-100/90 max-w-3xl leading-relaxed">
                  คุณสามารถแก้ไขข้อความทั้ง 4 ภาษา (EN / 中文 / TH / NO), เปิด-ปิดเอฟเฟกต์,
                  ดูแลคิวนัดเยี่ยมชมโรงเรียน และจัดการสมาชิกได้ด้วยตัวเองโดยไม่ต้องเขียนโค้ดเลยครับ
                </p>
              </div>

              {/* 4-Step Quick Workflow */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#2397C8] bg-[#E5F5FA] px-3 py-1 rounded-full">
                      บทที่ 1 • แก้ไขเนื้อหาเว็บ
                    </span>
                    <button
                      type="button"
                      onClick={() => setView('content')}
                      className="text-xs font-bold text-[#00958C] hover:underline cursor-pointer"
                    >
                      เปิดหน้าแก้ไขเนื้อหา →
                    </button>
                  </div>
                  <h3 className="text-base font-bold text-[#1C538A]">
                    วิธีแก้ข้อความหน้าเว็บทั้ง 4 ภาษา
                  </h3>
                  <ol className="space-y-2 text-xs sm:text-sm text-slate-600 list-decimal pl-5">
                    <li>ไปที่เมนูซ้าย <strong>“แก้ไขเนื้อหาเว็บ (CMS)”</strong></li>
                    <li>เลือกภาษาที่ต้องการแก้ (<strong>EN / 中文 / TH / NO</strong>)</li>
                    <li>เลือกหัวข้อ เช่น <em>หน้าแรก (Hero)</em>, <em>หลักสูตร</em> หรือ <em>ปฏิทินการศึกษา</em></li>
                    <li>พิมพ์แก้ไขใน <strong>ฟอร์มใช้งานง่าย</strong> แล้วกดปุ่มสีเขียว <strong>“บันทึกการเปลี่ยนแปลง”</strong> หน้าเว็บจริงจะอัปเดตทันที!</li>
                  </ol>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#FAA819] bg-[#FEF4E5] px-3 py-1 rounded-full">
                      บทที่ 2 • ตั้งค่า &amp; เอฟเฟกต์
                    </span>
                    <button
                      type="button"
                      onClick={() => setView('settings')}
                      className="text-xs font-bold text-[#00958C] hover:underline cursor-pointer"
                    >
                      ไปหน้าตั้งค่า →
                    </button>
                  </div>
                  <h3 className="text-base font-bold text-[#1C538A]">
                    วิธีเปิด/ปิด Snow, เด็ก 3D และแถบประกาศ
                  </h3>
                  <ol className="space-y-2 text-xs sm:text-sm text-slate-600 list-decimal pl-5">
                    <li>ไปที่เมนู <strong>“ตั้งค่า &amp; Effects”</strong></li>
                    <li>ติ๊กเปิดหรือปิด <strong>❄️ Snow Effect</strong>, <strong>🧊 3D Kids Scene</strong> หรือ <strong>📢 แถบประกาศบนสุด</strong></li>
                    <li>แก้ไขข้อความแถบประกาศทั้ง 4 ภาษา (เช่น แจ้งวันเปิดเทอม หรือ Open House)</li>
                    <li>กด <strong>“บันทึกการตั้งค่าเว็บไซต์”</strong></li>
                  </ol>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#D91C5C] bg-[#D91C5C]/10 px-3 py-1 rounded-full">
                      บทที่ 3 • คิวนัดเยี่ยมชม
                    </span>
                    <button
                      type="button"
                      onClick={() => setView('inquiries')}
                      className="text-xs font-bold text-[#00958C] hover:underline cursor-pointer"
                    >
                      ดูคิวนัดเยี่ยมชม →
                    </button>
                  </div>
                  <h3 className="text-base font-bold text-[#1C538A]">
                    การติดตามผู้ปกครองที่นัดเยี่ยมชมโรงเรียน
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                    <li>• <strong className="text-sky-700">new</strong> — ผู้ปกครองเพิ่งส่งฟอร์มเข้ามาใหม่</li>
                    <li>• <strong className="text-amber-600">contacted</strong> — ทีมงานติดต่อกลับทางโทร/LINE แล้ว</li>
                    <li>• <strong className="text-purple-700">scheduled</strong> — นัดวันและเวลาเยี่ยมชมแคมปัสเรียบร้อย</li>
                    <li>• <strong className="text-emerald-700">enrolled</strong> — สมัครเข้าเรียนเรียบร้อยแล้ว (บันทึกโน้ตช่วยจำไว้ด้านข้างได้)</li>
                  </ul>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#00958C] bg-[#E5F3F2] px-3 py-1 rounded-full">
                      บทที่ 4 • สมาชิก &amp; AI MCP
                    </span>
                    <button
                      type="button"
                      onClick={() => setView('mcp')}
                      className="text-xs font-bold text-[#00958C] hover:underline cursor-pointer"
                    >
                      ไปหน้า MCP Server →
                    </button>
                  </div>
                  <h3 className="text-base font-bold text-[#1C538A]">
                    จัดการสมาชิก และสั่งงานด้วย AI (MCP)
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                    <li>• <strong>สมาชิก:</strong> เพิ่มบัญชีครู/ผู้ปกครอง ค้นหา หรือเปลี่ยนสิทธิ์ (<code>parent</code> / <code>teacher</code> / <code>admin</code>)</li>
                    <li>• <strong>สั่งงานด้วย AI:</strong> นำลิงก์ <code>/mcp</code> ไปเชื่อมต่อ Antigravity หรือ Claude Desktop แล้วสั่งงานเป็นภาษาพูดได้เลย เช่น <em>“ช่วยเปลี่ยนแถบประกาศเป็นแจ้งปิดปรับปรุง”</em> หรือ <em>“สรุปรายชื่อผู้ปกครองที่นัดเยี่ยมชมวันนี้”</em></li>
                  </ul>
                </div>
              </div>

              {/* Security Tip Box */}
              <div className="rounded-2xl bg-[#FEF4E5] border border-amber-200 p-5 flex items-start gap-3.5">
                <ShieldCheck className="w-6 h-6 text-[#FAA819] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <strong className="text-[#1C538A]">คำแนะนำด้านความปลอดภัย:</strong>{' '}
                  หากนำระบบขึ้น Server จริง อย่าลืมสร้างบัญชี Admin ใหม่ในเมนู <strong>“จัดการสมาชิก”</strong>,
                  ลบบัญชีทดสอบเดิม (<code>admin@kfbangkok.com</code>), และกำหนดรหัสลับ <code>KF_JWT_SECRET</code> ในการตั้งค่า Server ด้วยนะครับ
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
