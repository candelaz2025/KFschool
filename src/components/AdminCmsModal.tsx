import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  ClipboardList,
  Copy,
  Cpu,
  FileEdit,
  Play,
  Plus,
  RefreshCw,
  Save,
  Settings,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useAuth, MemberProfile } from '../context/AuthContext';
import { useLanguage, SiteSettings } from '../i18n/LanguageContext';
import { Language } from '../i18n/translations';

interface AdminCmsModalProps {
  open: boolean;
  onClose: () => void;
}

type CmsTab = 'content' | 'settings' | 'members' | 'inquiries' | 'mcp';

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

const CMS_SECTIONS = [
  'hero',
  'intro',
  'whoWeAre',
  'curriculum',
  'coreValues',
  'teachers',
  'admission',
  'ageRange',
  'empowered',
  'calendar',
  'contact',
  'collaboration',
  'footer',
  'nav',
] as const;

export const AdminCmsModal: React.FC<AdminCmsModalProps> = ({ open, onClose }) => {
  const { token, user } = useAuth();
  const { allContent, settings, refreshCms } = useLanguage();

  const [tab, setTab] = useState<CmsTab>('content');
  const [editLang, setEditLang] = useState<Language>('th');
  const [editSection, setEditSection] = useState<string>('hero');
  const [sectionJson, setSectionJson] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Site Settings state
  const [draftSettings, setDraftSettings] = useState<SiteSettings>(settings);

  // Members state
  const [members, setMembers] = useState<MemberProfile[]>([]);
  const [newMember, setNewMember] = useState({
    full_name: '',
    email: '',
    password: '',
    role: 'parent',
    phone: '',
    child_name: '',
  });

  // Inquiries state
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);

  // MCP state
  const [mcpInfo, setMcpInfo] = useState<McpInfo | null>(null);
  const [selectedTool, setSelectedTool] = useState('get_site_settings');
  const [toolArgsJson, setToolArgsJson] = useState('{}');
  const [mcpOutput, setMcpOutput] = useState('');
  const [copiedConfig, setCopiedConfig] = useState(false);

  const showToast = (msg: string) => {
    setErrorMsg('');
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  useEffect(() => {
    const langObj = allContent[editLang] as unknown as Record<string, unknown>;
    if (langObj && langObj[editSection] !== undefined) {
      setSectionJson(JSON.stringify(langObj[editSection], null, 2));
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
        setInquiries(d.inquiries || []);
      }
      if (mcpRes.ok) {
        const d = await mcpRes.json();
        setMcpInfo(d);
      }
    } catch {
      // ignore
    }
  }, [token, open]);

  useEffect(() => {
    loadAdminData();
  }, [loadAdminData]);

  if (!open || user?.role !== 'admin') return null;

  const handleSaveSection = async () => {
    if (!token) return;
    setErrorMsg('');
    try {
      const parsed = JSON.parse(sectionJson);
      const res = await fetch(`/api/cms/${editLang}/${editSection}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(parsed),
      });
      if (!res.ok) {
        const d = await res.json();
        setErrorMsg(d.error || 'Failed to save section');
        return;
      }
      await refreshCms();
      showToast(`Saved ${editLang.toUpperCase()} → ${editSection} live!`);
    } catch (e) {
      setErrorMsg(`Invalid JSON: ${e instanceof Error ? e.message : 'parse error'}`);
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
      showToast('Site settings updated live!');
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
      setErrorMsg(d.error || 'Could not create member');
      return;
    }
    setNewMember({ full_name: '', email: '', password: '', role: 'parent', phone: '', child_name: '' });
    await loadAdminData();
    showToast(`Member ${d.member.email} added!`);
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
    showToast('Member role updated');
  };

  const handleDeleteMember = async (id: number) => {
    if (!token) return;
    const res = await fetch(`/api/members/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      await loadAdminData();
      showToast('Member removed');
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
      showToast(`Inquiry #${id} updated to ${status}`);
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
      setErrorMsg(`Invalid JSON args: ${e instanceof Error ? e.message : 'parse error'}`);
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

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-6xl w-full h-[90vh] flex flex-col shadow-2xl border border-sky-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Admin Header */}
        <div className="bg-gradient-to-r from-[#133B63] via-[#1C538A] to-[#00958C] px-6 py-4 flex items-center justify-between text-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FAA819] flex items-center justify-center shadow-sm">
              <Settings className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-base sm:text-lg leading-tight">
                KF Bangkok Admin CMS & MCP Control Center
              </h2>
              <p className="text-xs text-sky-100/90">
                ปรับแต่งเนื้อหาทุกส่วน 3 ภาษา • จัดการสมาชิก • เชื่อมต่อ MCP Server
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {statusMsg && (
              <span className="hidden sm:inline-flex items-center gap-1.5 bg-emerald-500/25 border border-emerald-300/40 text-emerald-100 text-xs font-bold px-3 py-1.5 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {statusMsg}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-slate-50 border-b border-slate-200 px-4 py-2.5 flex flex-wrap gap-1.5 shrink-0">
          {(
            [
              { id: 'content', label: 'แก้ไขเนื้อหา 3 ภาษา (CMS)', icon: FileEdit },
              { id: 'settings', label: 'ตั้งค่าเว็บ & Effects', icon: Settings },
              { id: 'members', label: `สมาชิก (${members.length})`, icon: Users },
              { id: 'inquiries', label: `นัดเยี่ยมชม (${inquiries.length})`, icon: ClipboardList },
              { id: 'mcp', label: 'MCP Server', icon: Cpu },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  setErrorMsg('');
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#1C538A] text-white shadow-xs'
                    : 'text-slate-600 hover:bg-white hover:text-[#1C538A]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {errorMsg && (
          <div className="mx-6 mt-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold px-4 py-2.5">
            {errorMsg}
          </div>
        )}

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* TAB 1: FULL 3-LANGUAGE CONTENT EDITOR */}
          {tab === 'content' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
              <div className="lg:col-span-3 space-y-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    เลือกภาษา (Language)
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['th', 'en', 'no'] as Language[]).map((l) => (
                      <button
                        key={l}
                        type="button"
                        onClick={() => setEditLang(l)}
                        className={`py-2 rounded-xl text-xs font-bold uppercase cursor-pointer ${
                          editLang === l
                            ? 'bg-[#FAA819] text-white shadow-xs'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    เลือกส่วนที่ต้องการแก้ไข
                  </div>
                  <div className="space-y-1 max-h-[420px] overflow-y-auto pr-1">
                    {CMS_SECTIONS.map((sec) => (
                      <button
                        key={sec}
                        type="button"
                        onClick={() => setEditSection(sec)}
                        className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                          editSection === sec
                            ? 'bg-[#E5F5FA] text-[#1C538A] border border-sky-200'
                            : 'text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {sec}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-9 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-bold text-[#1C538A]">
                    Editing: <span className="uppercase text-[#D91C5C]">{editLang}</span> /{' '}
                    <span className="text-[#00958C]">{editSection}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleSaveSection}
                    className="inline-flex items-center gap-1.5 bg-[#00958C] hover:bg-[#007a73] text-white text-xs font-bold px-4 py-2 rounded-xl shadow-xs cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>บันทึกและอัปเดตหน้าเว็บทันที</span>
                  </button>
                </div>
                <textarea
                  value={sectionJson}
                  onChange={(e) => setSectionJson(e.target.value)}
                  spellCheck={false}
                  className="flex-1 min-h-[420px] w-full font-mono text-xs bg-slate-950 text-sky-100 rounded-2xl p-4 border border-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2397C8]"
                />
              </div>
            </div>
          )}

          {/* TAB 2: SITE SETTINGS */}
          {tab === 'settings' && (
            <div className="max-w-2xl space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    key: 'snowEnabledDefault' as const,
                    label: '❄️ Snow Effect Default',
                    desc: 'เปิดเอฟเฟกต์หิมะอัตโนมัติ',
                  },
                  {
                    key: 'show3DKids' as const,
                    label: '🧊 3D Kids Playground',
                    desc: 'แสดงฉากเด็ก 3 มิติ Three.js',
                  },
                  {
                    key: 'announcementEnabled' as const,
                    label: '📢 Announcement Bar',
                    desc: 'แสดงแถบประกาศด้านบนสุด',
                  },
                ].map((toggle) => (
                  <label
                    key={toggle.key}
                    className="flex items-start gap-3 p-4 rounded-2xl border border-slate-200 bg-slate-50 cursor-pointer"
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
                      <div className="text-xs text-slate-500">{toggle.desc}</div>
                    </div>
                  </label>
                ))}
              </div>

              <div className="space-y-3 bg-[#E5F5FA]/60 p-5 rounded-2xl border border-sky-100">
                <h3 className="text-sm font-bold text-[#1C538A]">
                  ข้อความแถบประกาศ (Top Announcement Bar — 3 ภาษา)
                </h3>
                {(['th', 'en', 'no'] as Language[]).map((l) => (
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

          {/* TAB 3: MEMBERS CRUD */}
          {tab === 'members' && (
            <div className="space-y-6">
              <form
                onSubmit={handleCreateMember}
                className="bg-[#E5F5FA]/70 border border-sky-200 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-6 gap-2.5 items-end"
              >
                <input
                  required
                  placeholder="ชื่อ-นามสกุล *"
                  value={newMember.full_name}
                  onChange={(e) => setNewMember((p) => ({ ...p, full_name: e.target.value }))}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
                />
                <input
                  required
                  type="email"
                  placeholder="Email *"
                  value={newMember.email}
                  onChange={(e) => setNewMember((p) => ({ ...p, email: e.target.value }))}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
                />
                <input
                  placeholder="Password (default: member1234)"
                  value={newMember.password}
                  onChange={(e) => setNewMember((p) => ({ ...p, password: e.target.value }))}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
                />
                <select
                  value={newMember.role}
                  onChange={(e) => setNewMember((p) => ({ ...p, role: e.target.value }))}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
                >
                  <option value="parent">parent</option>
                  <option value="teacher">teacher</option>
                  <option value="admin">admin</option>
                </select>
                <input
                  placeholder="ชื่อน้อง"
                  value={newMember.child_name}
                  onChange={(e) => setNewMember((p) => ({ ...p, child_name: e.target.value }))}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1 bg-[#00958C] hover:bg-[#007a73] text-white font-bold text-xs py-2.5 rounded-xl cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>เพิ่มสมาชิก</span>
                </button>
              </form>

              <div className="overflow-x-auto border border-slate-200 rounded-2xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 uppercase">
                    <tr>
                      <th className="px-4 py-3">ID</th>
                      <th className="px-4 py-3">Name & Email</th>
                      <th className="px-4 py-3">Role</th>
                      <th className="px-4 py-3">Child / Phone</th>
                      <th className="px-4 py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {members.map((m) => (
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
                            className="rounded-lg border border-slate-200 px-2 py-1 font-bold text-[#1C538A]"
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
          )}

          {/* TAB 4: INQUIRIES */}
          {tab === 'inquiries' && (
            <div className="space-y-3">
              {inquiries.length === 0 ? (
                <div className="text-center py-12 text-slate-500 text-sm">
                  ยังไม่มีรายการนัดเยี่ยมชมที่ส่งเข้ามาจากหน้าเว็บ
                </div>
              ) : (
                inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="rounded-2xl border border-slate-200 p-4 flex flex-col md:flex-row justify-between gap-4"
                  >
                    <div className="space-y-1 text-xs">
                      <div className="font-bold text-sm text-[#1C538A]">
                        #{inq.id} • {inq.parent_name}{' '}
                        <span className="text-[#00958C]">({inq.child_age})</span>
                      </div>
                      <div className="text-slate-600">
                        📞 {inq.phone_or_line} {inq.email ? `• ✉️ ${inq.email}` : ''}
                      </div>
                      {inq.message && (
                        <p className="text-slate-700 bg-slate-50 rounded-lg px-3 py-2 mt-1">
                          {inq.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
                      <select
                        defaultValue={inq.status}
                        onChange={(e) =>
                          handleUpdateInquiry(inq.id, e.target.value, inq.admin_notes)
                        }
                        className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-[#1C538A]"
                      >
                        <option value="new">new</option>
                        <option value="contacted">contacted</option>
                        <option value="scheduled">scheduled</option>
                        <option value="enrolled">enrolled</option>
                      </select>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 5: MCP SERVER INTEGRATION & LIVE TESTER */}
          {tab === 'mcp' && (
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
                    เชื่อมต่อ AI Agent (Antigravity, Claude Desktop, Cursor) เข้ากับฐานข้อมูล CMS และระบบสมาชิกของ KF Bangkok ได้โดยตรงผ่าน Streamable HTTP หรือ Stdio:
                  </p>
                  <div className="text-xs font-mono bg-black/30 rounded-xl p-3 space-y-1 text-sky-200">
                    <div>HTTP MCP: {mcpInfo?.httpUrl || 'http://localhost:4000/mcp'}</div>
                    <div>Stdio CLI: {mcpInfo?.stdioCommand || 'npm run mcp'}</div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-slate-600">
                      MCP Client Config (JSON)
                    </span>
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
                  <pre className="text-[11px] font-mono bg-slate-950 text-sky-100 rounded-2xl p-4 overflow-x-auto">
                    {mcpConfigSnippet}
                  </pre>
                </div>
              </div>

              {/* Interactive MCP Tool Tester */}
              <div className="lg:col-span-6 space-y-4">
                <div className="rounded-2xl border border-slate-200 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[#1C538A]">
                      ทดสอบเรียกใช้ MCP Tool สดๆ (Interactive MCP Tester)
                    </h3>
                    <button
                      type="button"
                      onClick={loadAdminData}
                      className="text-slate-400 hover:text-[#1C538A] cursor-pointer"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                  </div>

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
                    <pre className="text-[11px] font-mono bg-slate-900 text-emerald-300 rounded-xl p-3 max-h-56 overflow-auto">
                      {mcpOutput}
                    </pre>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
