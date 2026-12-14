import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bot,
  CheckCircle2,
  Copy,
  Image as ImageIcon,
  LayoutGrid,
  Megaphone,
  MessageCircle,
  Palette,
  RefreshCw,
  Save,
  Search,
  Send,
  Settings,
  Sparkles,
  Trash2,
  UserCheck,
  X,
  Zap,
} from 'lucide-react';
import { Language } from '../i18n/translations';
import {
  FlexTemplateItem,
  KeywordRuleItem,
  LineAiBotsTab,
  LineBroadcastTab,
  LineFlexStudioTab,
  LineKeywordsTab,
  LineRichMenuTab,
} from './AdminLineOaStudioTabs';

interface LineMessage {
  id: string;
  sender: 'user' | 'admin' | 'bot';
  senderName: string;
  type: 'text' | 'image';
  text: string;
  imageUrl?: string;
  delivery?: string;
  createdAt: string;
}

interface LineConversation {
  id: string;
  channel: 'line' | 'messenger';
  externalUserId: string;
  displayName: string;
  pictureUrl: string;
  status: 'open' | 'closed';
  assignee: string;
  botActive: boolean;
  tags: string[];
  unreadCount: number;
  updatedAt: string;
  messages: LineMessage[];
}

interface KeywordRule {
  id: string;
  keyword: string;
  reply: string;
}

interface ReplyTemplate {
  id: string;
  title: string;
  body: string;
}

interface LineOaConfig {
  connected: boolean;
  hasToken?: boolean;
  hasSecret?: boolean;
  channelAccessToken: string;
  channelSecret: string;
  botName: string;
  basicId: string;
  pictureUrl: string;
  teamAlertUserId: string;
  responseMode: 'hybrid' | 'bot' | 'manual';
  autoResponseEnabled: boolean;
  aiBotEnabled: boolean;
  greetingEnabled: boolean;
  greetingMessage: string;
  awayEnabled: boolean;
  awayMessage: string;
  businessHours: string;
  quotaUsed: number;
  quotaLimit: number;
  lastWebhookAt: string | null;
  webhookVerified: boolean;
  alerts: {
    onInquiry: boolean;
    onUnanswered15m: boolean;
    onNewMember: boolean;
    onContentPublished: boolean;
  };
  keywordRules: KeywordRule[];
  templates: ReplyTemplate[];
}

interface AdminLineOaPanelProps {
  token: string | null;
  adminEmail: string;
  uiLang: Language;
  showToast: (msg: string) => void;
}

const SwitchToggle: React.FC<{ checked: boolean; onChange: (v: boolean) => void; ariaLabel: string }> = ({
  checked,
  onChange,
  ariaLabel,
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={ariaLabel}
    onClick={() => onChange(!checked)}
    className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors cursor-pointer ${
      checked ? 'bg-[#007B6B]' : 'bg-slate-300'
    }`}
  >
    <span
      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform mt-0.5 ${
        checked ? 'translate-x-5.5' : 'translate-x-0.5'
      }`}
    />
  </button>
);

export const AdminLineOaPanel: React.FC<AdminLineOaPanelProps> = ({
  token,
  adminEmail,
  uiLang,
  showToast,
}) => {
  const [subTab, setSubTab] = useState<'manager' | 'chat' | 'broadcast' | 'keywords' | 'flex' | 'richmenu' | 'aibots'>('manager');
  const [config, setConfig] = useState<LineOaConfig | null>(null);
  const [conversations, setConversations] = useState<LineConversation[]>([]);
  const [flexTemplates, setFlexTemplates] = useState<FlexTemplateItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [sendError, setSendError] = useState('');

  // Chat state
  const [statusFilter, setStatusFilter] = useState<'open' | 'closed'>('open');
  const [channelFilter, setChannelFilter] = useState<'all' | 'line' | 'messenger'>('all');
  const [assigneeFilter, setAssigneeFilter] = useState<'all' | 'mine' | 'unassigned' | 'bot'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [composerText, setComposerText] = useState('');
  const [composerImageUrl, setComposerImageUrl] = useState('');
  const [showImageInput, setShowImageInput] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [sendingMsg, setSendingMsg] = useState(false);
  const [showBroadcast, setShowBroadcast] = useState(false);
  const [broadcastText, setBroadcastText] = useState('');
  const [sendingBroadcast, setSendingBroadcast] = useState(false);
  const [newTplTitle, setNewTplTitle] = useState('');
  const [newTplBody, setNewTplBody] = useState('');
  const chatScrollRef = useRef<HTMLDivElement>(null);

  // Manager / Token state
  const [showTokenEditor, setShowTokenEditor] = useState(false);
  const [newAccessToken, setNewAccessToken] = useState('');
  const [newChannelSecret, setNewChannelSecret] = useState('');
  const [connecting, setConnecting] = useState(false);
  const [connectStatusMsg, setConnectStatusMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [copiedWebhook, setCopiedWebhook] = useState(false);
  const [newKwWord, setNewKwWord] = useState('');
  const [newKwReply, setNewKwReply] = useState('');

  const pick = (th: string, en: string, no: string, zh: string) =>
    uiLang === 'th' ? th : uiLang === 'zh' ? zh : uiLang === 'no' ? no : en;

  const loadData = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const [cfgRes, convRes, flexRes] = await Promise.all([
        fetch('/api/line-oa/config', { headers }),
        fetch('/api/line-oa/conversations', { headers }),
        fetch('/api/line-oa/flex-templates', { headers }),
      ]);
      if (cfgRes.ok) {
        const d = await cfgRes.json();
        setConfig(d.config);
      }
      if (convRes.ok) {
        const d = await convRes.json();
        const list: LineConversation[] = d.conversations || [];
        setConversations(list);
        setSelectedId((prev) => prev || list[0]?.id || null);
      }
      if (flexRes.ok) {
        const d = await flexRes.json();
        setFlexTemplates(d.templates || []);
      }
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Auto-switch to Live Chat when connected, and poll real incoming LINE messages every 5s
  useEffect(() => {
    if (config?.connected && conversations.length > 0) {
      setSubTab((prev) => prev);
    }
  }, [config?.connected, conversations.length]);

  useEffect(() => {
    if (!token || subTab !== 'chat') return;
    const interval = setInterval(async () => {
      try {
        const res = await fetch('/api/line-oa/conversations', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const d = await res.json();
          setConversations(d.conversations || []);
        }
      } catch {
        // ignore transient poll errors
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [token, subTab]);

  const filteredConversations = useMemo(() => {
    return conversations.filter((c) => {
      if (c.status !== statusFilter) return false;
      if (channelFilter !== 'all' && c.channel !== channelFilter) return false;
      if (assigneeFilter === 'mine' && c.assignee !== adminEmail) return false;
      if (assigneeFilter === 'unassigned' && c.assignee) return false;
      if (assigneeFilter === 'bot' && !c.botActive) return false;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;
      return (
        c.displayName.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q)) ||
        c.messages.some((m) => m.text.toLowerCase().includes(q))
      );
    });
  }, [conversations, statusFilter, channelFilter, assigneeFilter, searchQuery, adminEmail]);

  const selectedConv =
    filteredConversations.find((c) => c.id === selectedId) || filteredConversations[0] || null;

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [selectedConv?.id, selectedConv?.messages.length]);

  const webhookUrl =
    (typeof window !== 'undefined' ? window.location.origin : 'https://kf-bangkok.sorachetkevin.workers.dev') +
    '/api/webhooks/line';

  const handleSaveConfig = async (override?: Partial<LineOaConfig>) => {
    if (!token || !config) return;
    const payload = { ...config, ...(override || {}) };
    const res = await fetch('/api/line-oa/config', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const d = await res.json();
      setConfig(d.config);
      showToast(pick('บันทึกการตั้งค่า LINE OA เรียบร้อยแล้ว!', 'LINE OA settings saved!', 'LINE OA-innstillinger lagret!', 'LINE OA 设置已保存！'));
    }
  };

  const handleConnectRealLine = async () => {
    if (!token) return;
    setConnecting(true);
    setConnectStatusMsg(null);
    try {
      const res = await fetch('/api/line-oa/connect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          channelAccessToken: newAccessToken.trim() || undefined,
          channelSecret: newChannelSecret.trim() || undefined,
        }),
      });
      const d = await res.json();
      if (res.ok && d.ok) {
        setConfig(d.config);
        setShowTokenEditor(false);
        setNewAccessToken('');
        setNewChannelSecret('');
        setConnectStatusMsg({ ok: true, text: d.message });
        showToast(d.message);
      } else {
        setConnectStatusMsg({ ok: false, text: d.error || 'ไม่สามารถเชื่อมต่อ LINE OA ได้' });
      }
    } finally {
      setConnecting(false);
    }
  };

  const handleDisconnectLine = async () => {
    if (!token) return;
    const res = await fetch('/api/line-oa/disconnect', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const d = await res.json();
      setConfig(d.config);
      setConnectStatusMsg(null);
      showToast(pick('ยกเลิกการเชื่อมต่อ LINE OA แล้ว', 'Disconnected LINE OA', 'Koblet fra LINE OA', '已断开 LINE OA 连接'));
    }
  };

  const handleSendMessage = async () => {
    if (!token || !selectedConv || (!composerText.trim() && !composerImageUrl.trim())) return;
    setSendingMsg(true);
    setSendError('');
    try {
      const res = await fetch(`/api/line-oa/conversations/${selectedConv.id}/send`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          text: composerText.trim(),
          imageUrl: composerImageUrl.trim() || undefined,
        }),
      });
      const d = await res.json();
      if (res.ok && d.ok) {
        setComposerText('');
        setComposerImageUrl('');
        setShowImageInput(false);
        setConversations((prev) =>
          prev.map((c) => (c.id === selectedConv.id ? d.conversation : c))
        );
        showToast('ส่งข้อความเข้า LINE ของผู้ปกครองจริงเรียบร้อย!');
      } else {
        setSendError(d.error || 'ส่งข้อความเข้า LINE ไม่สำเร็จ');
      }
    } finally {
      setSendingMsg(false);
    }
  };

  const handlePatchConv = async (convId: string, patch: Partial<LineConversation>) => {
    if (!token) return;
    const res = await fetch(`/api/line-oa/conversations/${convId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      const d = await res.json();
      setConversations((prev) => prev.map((c) => (c.id === convId ? d.conversation : c)));
    }
  };

  const handleAiDraft = () => {
    if (!selectedConv) return;
    const lastUserMsg = [...selectedConv.messages].reverse().find((m) => m.sender === 'user');
    const q = (lastUserMsg?.text || '').toLowerCase();
    if (q.includes('ค่าเทอม') || q.includes('tuition') || q.includes('fee')) {
      setComposerText(
        `สวัสดีคุณ ${selectedConv.displayName} ครับ ขอบคุณที่สนใจ KF Bangkok! สามารถแจ้งอายุของน้องเพื่อรับตารางค่าเล่าเรียนปี 2025/2026 และนัดเยี่ยมชมโรงเรียนได้เลยครับ 🎓`
      );
    } else if (q.includes('เยี่ยมชม') || q.includes('visit') || q.includes('tour')) {
      setComposerText(
        `ยินดีต้อนรับคุณ ${selectedConv.displayName} ครับ! โรงเรียน KF Bangkok เปิดให้เยี่ยมชมวันจันทร์–ศุกร์ เวลา 09:00–15:00 น. สะดวกเป็นวันไหนดีครับ แอดมินจองคิวให้ทันทีครับ 📍`
      );
    } else {
      setComposerText(
        `ขอบคุณที่ติดต่อเข้ามาครับคุณ ${selectedConv.displayName}! KF Bangkok ใช้หลักสูตรมาตรฐานนอร์เวย์ LK20 + ICDP สำหรับเด็กอายุ 1–12 ปี แจ้งอายุของน้องหรือวันสะดวกเข้าเยี่ยมชมเพื่อให้แอดมินดูแลต่อได้เลยนะครับ 🦒`
      );
    }
  };

  const handleSendBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !broadcastText.trim()) return;
    setSendingBroadcast(true);
    try {
      const res = await fetch('/api/line-oa/broadcast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ text: broadcastText.trim() }),
      });
      const d = await res.json();
      if (res.ok && d.ok) {
        setBroadcastText('');
        setShowBroadcast(false);
        showToast(d.message);
        loadData();
      } else {
        showToast(d.error || 'Broadcast failed');
      }
    } finally {
      setSendingBroadcast(false);
    }
  };

  if (loading && !config) {
    return (
      <div className="bg-white rounded-2xl p-10 border border-slate-200 text-center text-sm text-slate-500">
        Loading LINE OA Manager & Live Chat...
      </div>
    );
  }

  const quotaPct = config
    ? Math.min(100, Math.round(((config.quotaUsed || 0) / Math.max(1, config.quotaLimit || 300)) * 100))
    : 0;

  return (
    <div className="space-y-4">
      {/* Top 7-Tab LINE OA Full Suite Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-white rounded-2xl p-3 border border-slate-200 shadow-2xs">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'manager' as const, label: pick('ตั้งค่า & เชื่อมต่อ', 'LINE OA Manager', 'LINE OA', '连接与设置'), icon: Settings },
              { id: 'chat' as const, label: pick('แชตสด', 'Live Chat', 'Chat', '实时聊天'), icon: MessageCircle, badge: conversations.filter((c) => c.status === 'open').length },
              { id: 'broadcast' as const, label: pick('บรอดแคสต์', 'Broadcast', 'Broadcast', '群发广播'), icon: Megaphone },
              { id: 'keywords' as const, label: pick('คีย์เวิร์ดตอบกลับ', 'Auto-Reply', 'Auto-Reply', '关键词回复'), icon: Zap, badge: config?.keywordRules?.length },
              { id: 'flex' as const, label: pick('Flex Studio', 'Flex Studio', 'Flex Studio', 'Flex 卡片'), icon: Palette, badge: flexTemplates.length || undefined },
              { id: 'richmenu' as const, label: pick('Rich Menu', 'Rich Menu', 'Rich Menu', '图文菜单'), icon: LayoutGrid },
              { id: 'aibots' as const, label: pick('AI Bots & Keys', 'AI Bots & Keys', 'AI Bots', 'AI 机器人'), icon: Sparkles },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? t.id === 'chat'
                      ? 'bg-[#06C755] text-white shadow-xs'
                      : 'bg-[#1C538A] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-sky-50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
                {'badge' in t && t.badge !== undefined && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${active ? 'bg-white/25 text-white' : 'bg-white text-slate-600'}`}>
                    {t.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          {subTab === 'chat' && (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{config?.connected ? 'Live Webhook Sync (5s)' : 'กรุณาเชื่อมต่อ Token ในแท็บจัดการ LINE OA'}</span>
            </span>
          )}
          <button
            type="button"
            onClick={loadData}
            className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
            title="Refresh"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ================= TAB 1: LIVE CHAT (OMNICHANNEL LINE OA + MESSENGER) ================= */}
      {subTab === 'chat' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-[600px]">
          {/* Left Column: Filters & Conversations */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-2xs flex flex-col overflow-hidden">
            <div className="p-3.5 border-b border-slate-100 space-y-2.5">
              {/* Open / Closed */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStatusFilter('open')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                    statusFilter === 'open'
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {pick('เปิดอยู่', 'Open', 'Åpen', '进行中')}
                </button>
                <button
                  type="button"
                  onClick={() => setStatusFilter('closed')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                    statusFilter === 'closed'
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {pick('ปิดแล้ว', 'Closed', 'Lukket', '已关闭')}
                </button>
              </div>

              {/* Search */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={pick('ค้นหาชื่อ ข้อความ แท็ก', 'Search name, message, tag...', 'Søk...', '搜索姓名、消息或标签')}
                  className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>

              {/* Broadcast Button */}
              <button
                type="button"
                onClick={() => setShowBroadcast(true)}
                className="w-full inline-flex items-center justify-center gap-2 border border-slate-200 hover:border-[#06C755] hover:bg-emerald-50/50 text-slate-800 font-bold text-xs py-2 rounded-xl transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 text-[#06C755]" />
                <span>{pick('ส่งหากลุ่มลูกค้า (Broadcast)', 'Broadcast to Followers', 'Send kringkasting', '群发消息 (Broadcast)')}</span>
              </button>

              {/* Channel Filter Pills */}
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setChannelFilter('all')}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold border cursor-pointer ${
                    channelFilter === 'all'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  {pick('ทั้งหมด', 'All', 'Alle', '全部')}
                </button>
                <button
                  type="button"
                  onClick={() => setChannelFilter('line')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border cursor-pointer ${
                    channelFilter === 'line'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-[#06C755]" />
                  <span>LINE OA</span>
                </button>
                <button
                  type="button"
                  onClick={() => setChannelFilter('messenger')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border cursor-pointer ${
                    channelFilter === 'messenger'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-[#8B5CF6]" />
                  <span>Messenger</span>
                </button>
              </div>

              {/* Assignee Filter Pills */}
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'all', label: pick('ทุกคน', 'Everyone', 'Alle', '全部') },
                    { id: 'mine', label: pick('ของฉัน', 'Mine', 'Mine', '我的') },
                    { id: 'unassigned', label: pick('ยังไม่มีคนรับ', 'Unassigned', 'Ufordelt', '未分配') },
                    { id: 'bot', label: pick('🤖 บอทดูแล', '🤖 Bot', '🤖 Bot', '🤖 机器人') },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setAssigneeFilter(f.id)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold border cursor-pointer ${
                      assigneeFilter === f.id
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Conversation List */}
            <div className="flex-1 overflow-y-auto divide-y divide-slate-100 max-h-[430px]">
              {filteredConversations.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-400">
                  {pick('ไม่พบห้องแชตในตัวกรองนี้', 'No conversations match this filter', 'Ingen samtaler funnet', '未找到符合条件的对话')}
                </div>
              ) : (
                filteredConversations.map((c) => {
                  const lastMsg = c.messages[c.messages.length - 1];
                  const active = selectedConv?.id === c.id;
                  return (
                    <div
                      key={c.id}
                      onClick={() => {
                        setSelectedId(c.id);
                        if (c.unreadCount > 0) handlePatchConv(c.id, { unreadCount: 0 });
                      }}
                      className={`p-3.5 flex items-start gap-3 cursor-pointer transition-colors ${
                        active ? 'bg-[#FFF7F0] border-l-4 border-[#FAA819]' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="relative shrink-0">
                        <img
                          src={c.pictureUrl || '/images/mascot-wilhelm.webp'}
                          alt={c.displayName}
                          className="w-10 h-10 rounded-full object-cover border border-slate-200 bg-sky-50"
                        />
                        <span
                          className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white ${
                            c.channel === 'line' ? 'bg-[#06C755]' : 'bg-[#1877F2]'
                          }`}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-xs text-slate-900 truncate">
                            {c.displayName}
                          </span>
                          <span className="text-[10px] text-slate-400 shrink-0">
                            {new Date(c.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 truncate mt-0.5">
                          {lastMsg?.text || (lastMsg?.imageUrl ? '[Image]' : '')}
                        </p>
                        <div className="flex items-center justify-between gap-2 mt-1">
                          <span className="text-[10px] text-slate-400 truncate">
                            {c.channel === 'line' ? 'LINE OA' : 'Messenger'}
                            {c.assignee ? ` • รับโดย ${c.assignee.split('@')[0]}` : c.botActive ? ' • บอทดูแล' : ''}
                          </span>
                          {c.unreadCount > 0 && (
                            <span className="bg-[#06C755] text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                              {c.unreadCount}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Column: Active Chat Thread & Composer */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-2xs flex flex-col overflow-hidden">
            {!selectedConv ? (
              <div className="flex-1 flex flex-col items-center justify-center p-10 text-center text-slate-500 text-xs gap-3">
                <MessageCircle className="w-10 h-10 text-[#06C755]/60" />
                {config?.connected ? (
                  <>
                    <div className="font-bold text-sm text-[#1C538A]">
                      เชื่อมต่อ LINE OA ({config.botName} {config.basicId}) พร้อมรับแชตจริงแล้ว!
                    </div>
                    <p className="max-w-md text-slate-500 leading-relaxed">
                      เมื่อมีผู้ปกครองทักข้อความเข้ามาในแอป LINE ของบัญชี {config.basicId} ข้อความและรูปโปรไฟล์จริงจะปรากฏที่นี่อัตโนมัติ (อัปเดตทุก 5 วินาที)
                    </p>
                  </>
                ) : (
                  <>
                    <div className="font-bold text-sm text-[#1C538A]">
                      ยังไม่ได้เชื่อมต่อบัญชี LINE OA จริง
                    </div>
                    <p className="max-w-md text-slate-500 leading-relaxed">
                      ใส่ Channel Access Token และ Channel Secret จาก LINE Developers Console เพื่อเปิดรับแชตจริงและส่งข้อความเข้า LINE ของผู้ปกครองโดยตรง
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubTab('manager')}
                      className="inline-flex items-center gap-1.5 bg-[#06C755] hover:bg-[#05b04b] text-white font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer"
                    >
                      <Settings className="w-3.5 h-3.5" />
                      <span>ไปหน้าเชื่อมต่อ LINE OA จริง</span>
                    </button>
                  </>
                )}
              </div>
            ) : (
              <>
                {/* Chat Header */}
                <div className="px-5 py-3.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-slate-50/60">
                  <div className="flex items-center gap-3">
                    <img
                      src={selectedConv.pictureUrl || '/images/mascot-wilhelm.webp'}
                      alt={selectedConv.displayName}
                      className="w-9 h-9 rounded-full object-cover border border-slate-200 bg-white"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-[#1C538A]">{selectedConv.displayName}</span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full text-white ${
                            selectedConv.channel === 'line' ? 'bg-[#06C755]' : 'bg-[#1877F2]'
                          }`}
                        >
                          {selectedConv.channel === 'line' ? 'LINE OA' : 'Messenger'}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400">
                        ID: {selectedConv.externalUserId}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handlePatchConv(selectedConv.id, { botActive: !selectedConv.botActive })}
                      className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border cursor-pointer ${
                        selectedConv.botActive
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                          : 'bg-white border-slate-200 text-slate-500'
                      }`}
                    >
                      <Bot className="w-3.5 h-3.5" />
                      <span>{selectedConv.botActive ? 'Bot ON' : 'Bot OFF'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePatchConv(selectedConv.id, { assignee: adminEmail })}
                      className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-sky-50 cursor-pointer"
                    >
                      <UserCheck className="w-3.5 h-3.5 text-[#2397C8]" />
                      <span>{pick('รับดูแลเคสนี้', 'Assign to Me', 'Ta over', '分配给我')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handlePatchConv(selectedConv.id, {
                          status: selectedConv.status === 'open' ? 'closed' : 'open',
                        })
                      }
                      className="text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-700 text-white cursor-pointer"
                    >
                      {selectedConv.status === 'open'
                        ? pick('ปิดเคส', 'Close', 'Lukk', '关闭对话')
                        : pick('เปิดเคสใหม่', 'Reopen', 'Gjenåpne', '重新打开')}
                    </button>
                  </div>
                </div>

                {/* Chat Messages */}
                <div
                  ref={chatScrollRef}
                  className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#F9FAFB] max-h-[380px]"
                >
                  <div className="text-center">
                    <span className="text-[11px] font-semibold bg-slate-200/70 text-slate-500 px-3 py-0.5 rounded-full">
                      {pick('วันนี้', 'Today', 'I dag', '今天')}
                    </span>
                  </div>

                  {selectedConv.messages.map((m) => {
                    const isOutgoing = m.sender === 'admin' || m.sender === 'bot';
                    return (
                      <div
                        key={m.id}
                        className={`flex flex-col ${isOutgoing ? 'items-end' : 'items-start'}`}
                      >
                        <div
                          className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed shadow-2xs ${
                            m.sender === 'admin'
                              ? 'bg-[#171C28] text-white rounded-br-sm'
                              : m.sender === 'bot'
                              ? 'bg-[#007B6B] text-white rounded-br-sm'
                              : 'bg-white text-slate-800 border border-slate-200 rounded-bl-sm'
                          }`}
                        >
                          {m.imageUrl && (
                            <img
                              src={m.imageUrl}
                              alt="Attachment"
                              className="rounded-xl max-h-44 object-cover mb-2"
                            />
                          )}
                          {m.text && <p className="whitespace-pre-wrap">{m.text}</p>}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-1 px-1">
                          {isOutgoing ? `${m.senderName} • ` : ''}
                          {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          {m.delivery === 'pushed_to_line' && ' • ✓ Sent to LINE'}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Composer Area (matching Screenshot 1) */}
                <div className="p-4 border-t border-slate-200 bg-white space-y-2.5">
                  {/* Toolbar: AI Draft, Image, Templates */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleAiDraft}
                      className="inline-flex items-center gap-1.5 border border-slate-200 hover:border-[#FAA819] hover:bg-[#FEF4E5] text-slate-800 text-xs font-bold px-3.5 py-1.5 rounded-full transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#FAA819]" />
                      <span>{pick('ให้ AI ร่างคำตอบ', 'AI Draft Reply', 'AI-utkast', 'AI 生成回复草稿')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowImageInput((v) => !v)}
                      className="inline-flex items-center gap-1.5 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold px-3.5 py-1.5 rounded-full cursor-pointer"
                    >
                      <ImageIcon className="w-3.5 h-3.5 text-slate-500" />
                      <span>{pick('รูปภาพ', 'Image', 'Bilde', '图片')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowTemplates((v) => !v)}
                      className="text-xs font-bold text-[#C85A17] hover:underline px-2 py-1 cursor-pointer"
                    >
                      {pick('สร้างเทมเพลตตอบกลับ', 'Reply Templates', 'Svarmaler', '快捷回复模板')}
                    </button>
                  </div>

                  {/* Optional Image URL Input */}
                  {showImageInput && (
                    <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl p-2">
                      <input
                        type="url"
                        value={composerImageUrl}
                        onChange={(e) => setComposerImageUrl(e.target.value)}
                        placeholder="https://... (HTTPS image URL for LINE Image Message)"
                        className="flex-1 bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setComposerImageUrl('');
                          setShowImageInput(false);
                        }}
                        className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {/* Quick Reply Templates Drawer */}
                  {showTemplates && config && (
                    <div className="bg-[#FEF4E5]/50 border border-amber-200 rounded-2xl p-3 space-y-2.5">
                      <div className="flex flex-wrap gap-1.5">
                        {config.templates.map((tpl) => (
                          <button
                            key={tpl.id}
                            type="button"
                            onClick={() => {
                              setComposerText(tpl.body);
                              setShowTemplates(false);
                            }}
                            className="text-xs font-semibold bg-white hover:bg-[#FEF4E5] border border-amber-200 text-[#1C538A] px-3 py-1.5 rounded-xl cursor-pointer"
                          >
                            {tpl.title}
                          </button>
                        ))}
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-amber-200/70">
                        <input
                          type="text"
                          value={newTplTitle}
                          onChange={(e) => setNewTplTitle(e.target.value)}
                          placeholder="ชื่อเทมเพลตใหม่..."
                          className="sm:w-44 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
                        />
                        <input
                          type="text"
                          value={newTplBody}
                          onChange={(e) => setNewTplBody(e.target.value)}
                          placeholder="ข้อความเทมเพลต..."
                          className="flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
                        />
                        <button
                          type="button"
                          onClick={async () => {
                            if (!newTplTitle.trim() || !newTplBody.trim()) return;
                            const nextTpls = [
                              ...config.templates,
                              { id: `tpl-${Date.now()}`, title: newTplTitle.trim(), body: newTplBody.trim() },
                            ];
                            await handleSaveConfig({ templates: nextTpls });
                            setNewTplTitle('');
                            setNewTplBody('');
                          }}
                          className="bg-[#1C538A] text-white text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer shrink-0"
                        >
                          + บันทึกเทมเพลต
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Message Input + Send */}
                  {sendError && (
                    <div className="rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold px-3 py-2">
                      {sendError}
                    </div>
                  )}
                  <div className="flex items-end gap-2">
                    <textarea
                      rows={2}
                      maxLength={5000}
                      value={composerText}
                      onChange={(e) => {
                        setComposerText(e.target.value);
                        if (e.target.value === '/') setShowTemplates(true);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                      placeholder={pick(
                        'พิมพ์ข้อความ หรือพิมพ์ / เพื่อเลือกเทมเพลต (Enter ส่ง, Shift+Enter ขึ้นบรรทัดใหม่)',
                        'Type a message or / for templates (Enter to send, Shift+Enter newline)',
                        'Skriv melding...',
                        '输入消息或输入 / 选择模板（Enter 发送）'
                      )}
                      className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-[#06C755] resize-none"
                    />
                    <button
                      type="button"
                      disabled={sendingMsg || (!composerText.trim() && !composerImageUrl.trim())}
                      onClick={handleSendMessage}
                      className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-[#06C755] disabled:opacity-40 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors cursor-pointer shrink-0"
                    >
                      <Send className="w-4 h-4" />
                      <span>{pick('ส่ง', 'Send', 'Send', '发送')}</span>
                    </button>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>Enter ส่ง • Shift+Enter ขึ้นบรรทัดใหม่ • เลือกเทมเพลตแล้วยังแก้ได้ก่อนส่ง</span>
                    <span>{composerText.length}/5,000 ตัวอักษร</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ================= TAB 2: LINE OA MANAGER (REAL API CONNECTION) ================= */}
      {subTab === 'manager' && config && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* LEFT COLUMN: Connection Card + Team Alerts */}
          <div className="lg:col-span-5 space-y-5">
            {/* Connection Card (matching Screenshot 2 left-top) */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs space-y-4">
              <div className="text-sm font-bold text-slate-800">
                {pick('การเชื่อมต่อ', 'Connection', 'Tilkobling', 'LINE OA 连接状态')}
              </div>

              {/* Bot Profile Row */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={config.pictureUrl || '/images/mascot-wilhelm.webp'}
                    alt={config.botName || 'LINE OA'}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#FAA819] bg-sky-50 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="font-bold text-sm text-slate-900 truncate">
                      {config.connected && config.botName ? config.botName : 'ยังไม่ได้เชื่อมต่อ LINE OA'}
                    </div>
                    <div className="text-xs text-slate-500">
                      {config.connected && config.basicId ? config.basicId : 'วาง Channel Access Token ด้านล่างเพื่อดึงข้อมูลบอทจริง'}
                    </div>
                  </div>
                </div>
                <span
                  className={`shrink-0 text-[11px] font-bold px-3 py-1 rounded-full ${
                    config.connected || config.webhookVerified
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}
                >
                  {config.connected
                    ? pick('รับข้อความจาก LINE ได้แล้ว', 'Connected to LINE', 'Tilkoblet', '已连接 LINE')
                    : pick('รอใส่ Token เพื่อต่อจริง', 'Ready to Connect', 'Klar til tilkobling', '等待填写 Token')}
                </span>
              </div>

              {/* Token Row */}
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                <span className="text-xs text-slate-500">
                  {config.hasToken
                    ? pick('รหัสบันทึกแบบเข้ารหัสแล้ว', 'Token stored securely', 'Token lagret', 'Token 已安全保存')
                    : pick('ยังไม่ได้ใส่ Channel Access Token', 'No Channel Access Token yet', 'Ingen token ennå', '尚未配置 Token')}
                </span>
                <button
                  type="button"
                  onClick={() => setShowTokenEditor((v) => !v)}
                  className="text-xs font-bold border border-slate-200 hover:bg-slate-50 text-slate-700 px-3 py-1.5 rounded-xl cursor-pointer"
                >
                  {config.hasToken
                    ? pick('เปลี่ยน token', 'Change Token', 'Endre token', '更换 Token')
                    : pick('ใส่ Token ต่อ LINE จริง', 'Enter Token', 'Legg inn token', '填写 Token')}
                </button>
              </div>

              {showTokenEditor && (
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2.5">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      LINE Channel Access Token (Long-lived) *
                    </label>
                    <input
                      type="password"
                      value={newAccessToken}
                      onChange={(e) => setNewAccessToken(e.target.value)}
                      placeholder="วาง Channel Access Token จาก LINE Developers Console..."
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      LINE Channel Secret (Optional)
                    </label>
                    <input
                      type="password"
                      value={newChannelSecret}
                      onChange={(e) => setNewChannelSecret(e.target.value)}
                      placeholder="Channel Secret..."
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-mono"
                    />
                  </div>
                  <button
                    type="button"
                    disabled={connecting || !newAccessToken.trim()}
                    onClick={handleConnectRealLine}
                    className="w-full bg-[#06C755] hover:bg-[#05b04b] disabled:opacity-50 text-white font-bold text-xs py-2 rounded-xl cursor-pointer"
                  >
                    {connecting ? 'กำลังเชื่อมต่อ LINE API...' : 'เชื่อมต่อและซิงก์ Webhook จริง'}
                  </button>
                </div>
              )}

              {/* Webhook URL */}
              <div className="space-y-1.5">
                <div className="text-xs font-bold text-slate-700">
                  Webhook URL ({pick('ที่อยู่ให้ LINE ส่งข้อความเข้ามา นำไปวางใน LINE Developers', 'Paste into LINE Developers Console', 'Lim inn i LINE Developers', '粘贴至 LINE Developers Console')})
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={webhookUrl}
                    className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-mono text-slate-700"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(webhookUrl);
                      setCopiedWebhook(true);
                      setTimeout(() => setCopiedWebhook(false), 2000);
                    }}
                    className="inline-flex items-center gap-1 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold px-3 py-2 rounded-xl cursor-pointer shrink-0"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedWebhook ? 'คัดลอกแล้ว!' : pick('คัดลอก', 'Copy', 'Kopier', '复制')}</span>
                  </button>
                </div>
              </div>

              {/* Test & Sync Webhook Button */}
              <button
                type="button"
                disabled={connecting}
                onClick={() => {
                  if (!config.hasToken && !newAccessToken.trim()) {
                    setShowTokenEditor(true);
                  } else {
                    handleConnectRealLine();
                  }
                }}
                className="w-full inline-flex items-center justify-center gap-2 border border-slate-300 hover:bg-slate-50 text-slate-800 font-bold text-xs py-2.5 rounded-xl cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${connecting ? 'animate-spin' : ''}`} />
                <span>{pick('ตั้งค่าและทดสอบการรับข้อความ', 'Configure & Test Webhook', 'Test Webhook', '配置并测试 Webhook 接收')}</span>
              </button>

              {connectStatusMsg && (
                <div
                  className={`rounded-xl px-3 py-2 text-xs font-bold border ${
                    connectStatusMsg.ok
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                      : 'bg-rose-50 border-rose-200 text-rose-700'
                  }`}
                >
                  {connectStatusMsg.text}
                </div>
              )}

              {config.connected && (
                <button
                  type="button"
                  onClick={handleDisconnectLine}
                  className="text-xs font-bold text-rose-600 border border-rose-200 hover:bg-rose-50 px-3.5 py-2 rounded-xl cursor-pointer"
                >
                  {pick('ยกเลิกการเชื่อมต่อ LINE OA', 'Disconnect LINE OA', 'Koble fra LINE OA', '断开 LINE OA 连接')}
                </button>
              )}

              {/* Monthly Quota Bar */}
              <div className="pt-3 border-t border-slate-100 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-700">{pick('โควตาข้อความเดือนนี้', 'Monthly Message Quota', 'Månedlig kvote', '本月消息配额')}</span>
                  <span className="text-slate-900">
                    {config.quotaUsed || 0} / {config.quotaLimit || 300}
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#007B6B] transition-all"
                    style={{ width: `${Math.max(2, quotaPct)}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {pick(
                    'ข้อความที่ตอบลูกค้าซึ่งทักมาก่อนไม่นับโควตา (Reply API) ส่วนข้อความ Push/Broadcast นับรวม โควตานับใหม่ต้นเดือนถัดไป',
                    'Replies via Reply API do not consume quota. Push & Broadcast messages count toward monthly quota.',
                    'Svar via Reply API teller ikke mot kvoten.',
                    '被动回复（Reply API）不消耗配额，主动推送与群发计入月度配额。'
                  )}
                </p>
              </div>
            </div>

            {/* Team Alerts via LINE (matching Screenshot 2 left-bottom) */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs space-y-3.5">
              <div className="text-sm font-bold text-slate-800">
                {pick('แจ้งเตือนทีมงานผ่าน LINE', 'Team Alerts via LINE', 'Teamvarsler via LINE', '团队 LINE 通知提醒')}
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  LINE User ID / Group ID สำหรับรับแจ้งเตือนทีมงาน (Push จริง)
                </label>
                <input
                  type="text"
                  value={config.teamAlertUserId || ''}
                  onChange={(e) =>
                    setConfig((prev) => (prev ? { ...prev, teamAlertUserId: e.target.value } : prev))
                  }
                  placeholder="เช่น Uxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx หรือ Cxxxxxxxx..."
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-mono"
                />
              </div>
              {(
                [
                  {
                    key: 'onInquiry' as const,
                    title: pick('มีผู้ปกครองนัดเยี่ยมชม / ส่งฟอร์มใหม่', 'New Campus Tour Inquiry', 'Ny forespørsel', '新校园参观预约'),
                    desc: pick('แจ้งเตือนทันทีเมื่อมีฟอร์มเข้า Inbox Mail', 'Instant alert on new inquiry', 'Umiddelbart varsel', '收到新预约立即通知'),
                  },
                  {
                    key: 'onUnanswered15m' as const,
                    title: pick('ข้อความลูกค้าค้างเกิน 15 นาที', 'Customer message waiting > 15 min', 'Melding ubesvart > 15 min', '客户消息超过 15 分钟未回复'),
                    desc: pick('จาก LINE OA และ Messenger รวมถึงตอนบอทส่งต่อให้แอดมิน', 'From LINE OA & Messenger handoffs', 'Fra LINE OA og Messenger', '来自 LINE OA 与 Messenger 转人工'),
                  },
                  {
                    key: 'onNewMember' as const,
                    title: pick('มีผู้ปกครองสมัครสมาชิกใหม่', 'New Member Registration', 'Nytt medlem', '新家长注册会员'),
                    desc: pick('แจ้งเตือนเมื่อมีการสร้างบัญชีสมาชิกบนเว็บไซต์', 'Alert when a parent creates an account', 'Varsel ved ny registrering', '网站新注册会员提醒'),
                  },
                  {
                    key: 'onContentPublished' as const,
                    title: pick('อัปเดตเนื้อหา CMS สำเร็จ', 'CMS Content Published', 'Innhold publisert', 'CMS 内容发布通知'),
                    desc: pick('แจ้งเตือนทีมงานเมื่อมีการอัปเดตประกาศบนหน้าเว็บ', 'Notify team on site announcements', 'Varsle teamet ved oppdatering', '网站公告更新时通知团队'),
                  },
                ] as const
              ).map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-3 py-1.5 border-b last:border-b-0 border-slate-100"
                >
                  <div>
                    <div className="text-xs font-bold text-slate-800">{item.title}</div>
                    <div className="text-[11px] text-slate-400">{item.desc}</div>
                  </div>
                  <SwitchToggle
                    checked={Boolean(config.alerts[item.key])}
                    ariaLabel={item.title}
                    onChange={(v) =>
                      setConfig((prev) =>
                        prev ? { ...prev, alerts: { ...prev.alerts, [item.key]: v } } : prev
                      )
                    }
                  />
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: LINE OA Manager Settings (matching Screenshot 2 right) */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-6">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                {pick('ตั้งค่า LINE OA (เหมือน LINE OA Manager)', 'LINE OA Manager Settings', 'LINE OA-innstillinger', 'LINE OA 完整回复管理设置')}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {pick(
                  'ควบคุมโหมดการตอบกลับ ข้อความทักทายเพื่อนใหม่ (Greeting) และข้อความนอกเวลาทำการ (Away Message)',
                  'Control Response Mode, Auto-Response Keywords, AI Bot, Greeting Message, and Away Message.',
                  'Kontroller svarmodus, nøkkelord, AI-bot, velkomstmelding og fraværsmelding.',
                  '全面管理回复模式、关键词自动回复、AI 机器人、关注欢迎语与非工作时间自动回复。'
                )}
              </p>
              <span className="inline-flex items-center gap-1 mt-2 text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-0.5 rounded-full">
                <CheckCircle2 className="w-3 h-3" />
                <span>{config.webhookVerified ? 'ซิงก์กับ Webhook แล้ว' : 'พร้อมซิงก์ Webhook'}</span>
              </span>
            </div>

            {/* 1. Response Settings */}
            <div className="space-y-4 pt-2 border-t border-slate-100">
              <div className="text-sm font-bold text-slate-900">
                1. โหมดการตอบกลับ (Response Settings)
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  โหมดหลักของบัญชี LINE OA
                </label>
                <select
                  value={config.responseMode}
                  onChange={(e) =>
                    setConfig((prev) =>
                      prev ? { ...prev, responseMode: e.target.value as LineOaConfig['responseMode'] } : prev
                    )
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800"
                >
                  <option value="hybrid">ไฮบริด: ตอบอัตโนมัติ + แชทแอดมิน (แนะนำ)</option>
                  <option value="bot">บอทตอบอัตโนมัติทั้งหมด (Bot Only)</option>
                  <option value="manual">แชทแอดมินเท่านั้น (Manual Chat Only)</option>
                </select>
              </div>

              {/* Auto-Response Keywords Toggle + Rule Manager */}
              <div className="rounded-xl border border-slate-200 p-4 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-slate-800">
                      ข้อความตอบกลับอัตโนมัติ (Auto-Response Keywords)
                    </div>
                    <div className="text-[11px] text-slate-500">
                      ตอบทันทีเมื่อผู้ปกครองพิมพ์คำที่ตรงกับคีย์เวิร์ดที่ตั้งไว้
                    </div>
                  </div>
                  <SwitchToggle
                    checked={config.autoResponseEnabled}
                    ariaLabel="Auto-Response Keywords"
                    onChange={(v) => setConfig((prev) => (prev ? { ...prev, autoResponseEnabled: v } : prev))}
                  />
                </div>

                {config.autoResponseEnabled && (
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    {config.keywordRules.map((rule) => (
                      <div
                        key={rule.id}
                        className="flex items-start justify-between gap-2 bg-slate-50 rounded-xl px-3 py-2 text-xs"
                      >
                        <div className="min-w-0">
                          <span className="inline-block font-bold text-[#1C538A] bg-[#E5F5FA] px-2 py-0.5 rounded-md mr-2">
                            {rule.keyword}
                          </span>
                          <span className="text-slate-600">{rule.reply}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setConfig((prev) =>
                              prev
                                ? { ...prev, keywordRules: prev.keywordRules.filter((r) => r.id !== rule.id) }
                                : prev
                            )
                          }
                          className="text-rose-500 hover:text-rose-700 p-1 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                    <div className="flex flex-col sm:flex-row gap-2 pt-1">
                      <input
                        type="text"
                        value={newKwWord}
                        onChange={(e) => setNewKwWord(e.target.value)}
                        placeholder="คีย์เวิร์ด เช่น ค่าเทอม"
                        className="sm:w-36 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        value={newKwReply}
                        onChange={(e) => setNewKwReply(e.target.value)}
                        placeholder="ข้อความตอบกลับอัตโนมัติ..."
                        className="flex-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!newKwWord.trim() || !newKwReply.trim()) return;
                          setConfig((prev) =>
                            prev
                              ? {
                                  ...prev,
                                  keywordRules: [
                                    ...prev.keywordRules,
                                    { id: `kw-${Date.now()}`, keyword: newKwWord.trim(), reply: newKwReply.trim() },
                                  ],
                                }
                              : prev
                          );
                          setNewKwWord('');
                          setNewKwReply('');
                        }}
                        className="bg-[#1C538A] text-white text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer shrink-0"
                      >
                        + เพิ่มคำตอบ
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* AI Bot Toggle */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-4">
                <div>
                  <div className="text-xs sm:text-sm font-bold text-slate-800">AI Bot ช่วยตอบคำถาม</div>
                  <div className="text-[11px] text-slate-500">
                    ให้ AI Bot ของ KF Bangkok ตอบคำถามทั่วไปอัตโนมัติเมื่อไม่มีคีย์เวิร์ดที่ตรง
                  </div>
                </div>
                <SwitchToggle
                  checked={config.aiBotEnabled}
                  ariaLabel="AI Bot"
                  onChange={(v) => setConfig((prev) => (prev ? { ...prev, aiBotEnabled: v } : prev))}
                />
              </div>
            </div>

            {/* 2. Greeting Message */}
            <div className="space-y-2.5 pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    2. ข้อความทักทายเพื่อนใหม่ (Greeting Message)
                  </div>
                  <div className="text-[11px] text-slate-500">
                    ส่งอัตโนมัติทันทีเมื่อผู้ปกครองกดเพิ่มเพื่อน LINE OA
                  </div>
                </div>
                <SwitchToggle
                  checked={config.greetingEnabled}
                  ariaLabel="Greeting Message"
                  onChange={(v) => setConfig((prev) => (prev ? { ...prev, greetingEnabled: v } : prev))}
                />
              </div>
              {config.greetingEnabled && (
                <textarea
                  rows={3}
                  value={config.greetingMessage}
                  onChange={(e) => setConfig((prev) => (prev ? { ...prev, greetingMessage: e.target.value } : prev))}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs sm:text-sm"
                />
              )}
            </div>

            {/* 3. Away Message */}
            <div className="space-y-2.5 pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    3. ข้อความตอบกลับนอกเวลาทำการ (Away Message)
                  </div>
                  <div className="text-[11px] text-slate-500">
                    ตอบอัตโนมัติเมื่อผู้ปกครองทักเข้ามานอกเวลาทำการของโรงเรียน ({config.businessHours})
                  </div>
                </div>
                <SwitchToggle
                  checked={config.awayEnabled}
                  ariaLabel="Away Message"
                  onChange={(v) => setConfig((prev) => (prev ? { ...prev, awayEnabled: v } : prev))}
                />
              </div>
              {config.awayEnabled && (
                <textarea
                  rows={2}
                  value={config.awayMessage}
                  onChange={(e) => setConfig((prev) => (prev ? { ...prev, awayMessage: e.target.value } : prev))}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs sm:text-sm"
                />
              )}
            </div>

            {/* Save Button (matching Screenshot 2 orange CTA) */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => handleSaveConfig()}
                className="inline-flex items-center gap-2 bg-[#C85A17] hover:bg-[#a84910] text-white font-bold text-sm px-6 py-3 rounded-xl shadow-sm cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{pick('บันทึกการตั้งค่า LINE OA', 'Save LINE OA Settings', 'Lagre LINE OA', '保存 LINE OA 设置')}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 3-7: BROADCAST, KEYWORDS, FLEX STUDIO, RICH MENU, AI BOTS ================= */}
      {subTab === 'broadcast' && (
        <LineBroadcastTab token={token} flexTemplates={flexTemplates} showToast={showToast} />
      )}

      {subTab === 'keywords' && config && (
        <LineKeywordsTab
          rules={config.keywordRules as unknown as KeywordRuleItem[]}
          onSaveRules={async (nextRules) => {
            await handleSaveConfig({ keywordRules: nextRules as unknown as KeywordRule[] });
          }}
        />
      )}

      {subTab === 'flex' && (
        <LineFlexStudioTab
          token={token}
          templates={flexTemplates}
          onReload={loadData}
          showToast={showToast}
        />
      )}

      {subTab === 'richmenu' && (
        <LineRichMenuTab token={token} showToast={showToast} />
      )}

      {subTab === 'aibots' && (
        <LineAiBotsTab token={token} showToast={showToast} />
      )}

      {/* Broadcast Modal */}
      {showBroadcast && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowBroadcast(false)}
        >
          <form
            onSubmit={handleSendBroadcast}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-[#1C538A] flex items-center gap-2">
                <Send className="w-4 h-4 text-[#06C755]" />
                <span>ส่งข้อความ Broadcast หากลุ่มผู้ติดตาม LINE OA</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowBroadcast(false)}
                className="p-1 rounded-full hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <textarea
              rows={4}
              required
              value={broadcastText}
              onChange={(e) => setBroadcastText(e.target.value)}
              placeholder="พิมพ์ข่าวสาร ประกาศรับสมัคร หรือเชิญร่วมงาน Open House เพื่อส่งไปยังผู้ติดตาม LINE OA ทั้งหมด..."
              className="w-full rounded-xl border border-slate-200 p-3 text-sm"
            />
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowBroadcast(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                disabled={sendingBroadcast || !broadcastText.trim()}
                className="inline-flex items-center gap-1.5 bg-[#06C755] hover:bg-[#05b04b] text-white text-xs font-bold px-5 py-2.5 rounded-xl cursor-pointer disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{sendingBroadcast ? 'กำลังส่ง...' : 'ส่ง Broadcast ทันที'}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
