import React, { useCallback, useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Copy,
  Cpu,
  KeyRound,
  Lock,
  Play,
  Plus,
  ShieldCheck,
  Terminal,
  Trash2,
  Unlock,
} from 'lucide-react';
import { Language } from '../i18n/translations';

interface McpToolDef {
  name: string;
  description: string;
  exampleArgs: Record<string, unknown>;
}

export interface McpServerInfo {
  name: string;
  version: string;
  httpUrl: string;
  stdioCommand: string;
  tools: McpToolDef[];
  resources: string[];
}

interface McpApiKeyItem {
  id: string;
  name: string;
  scope: 'read' | 'write';
  prefix: string;
  active: boolean;
  createdAt: string;
  lastUsedAt: string | null;
}

interface McpOauthClientItem {
  id: string;
  name: string;
  clientId: string;
  secretPrefix: string;
  scope: 'read' | 'write';
  createdAt: string;
}

interface AdminMcpPanelProps {
  token: string | null;
  mcpInfo: McpServerInfo | null;
  uiLang: Language;
  showToast: (msg: string) => void;
  onRefreshAll: () => Promise<void>;
}

export const AdminMcpPanel: React.FC<AdminMcpPanelProps> = ({
  token,
  mcpInfo,
  uiLang,
  showToast,
  onRefreshAll,
}) => {
  const [requireAuth, setRequireAuth] = useState(false);
  const [apiKeys, setApiKeys] = useState<McpApiKeyItem[]>([]);
  const [oauthClients, setOauthClients] = useState<McpOauthClientItem[]>([]);

  // Generator inputs
  const [keyName, setKeyName] = useState('Antigravity / Cursor Agent');
  const [keyScope, setKeyScope] = useState<'write' | 'read'>('write');
  const [freshApiKey, setFreshApiKey] = useState<string>('');
  const [generatingKey, setGeneratingKey] = useState(false);

  const [oauthName, setOauthName] = useState('MCP OAuth App');
  const [oauthScope, setOauthScope] = useState<'write' | 'read'>('write');
  const [freshOauth, setFreshOauth] = useState<{
    clientId: string;
    clientSecret: string;
    accessToken?: string;
  } | null>(null);
  const [generatingOauth, setGeneratingOauth] = useState(false);
  const [exchangingToken, setExchangingToken] = useState(false);

  // Guide & Tester
  const [guideTab, setGuideTab] = useState<'antigravity' | 'claude' | 'oauth'>('antigravity');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedTool, setSelectedTool] = useState('get_site_settings');
  const [toolArgsJson, setToolArgsJson] = useState('{}');
  const [testBearerToken, setTestBearerToken] = useState('');
  const [mcpOutput, setMcpOutput] = useState('');

  const pick = (th: string, en: string, no: string, zh: string) =>
    uiLang === 'th' ? th : uiLang === 'zh' ? zh : uiLang === 'no' ? no : en;

  const origin =
    typeof window !== 'undefined'
      ? window.location.origin
      : 'https://kf-bangkok.sorachetkevin.workers.dev';
  const mcpUrl = `${origin}/mcp`;
  const oauthTokenUrl = `${origin}/oauth/token`;

  const copyText = (id: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const loadMcpSecurity = useCallback(async () => {
    if (!token) return;
    const headers = { Authorization: `Bearer ${token}` };
    try {
      const [cfgRes, kRes, oRes] = await Promise.all([
        fetch('/api/mcp/auth-config', { headers }),
        fetch('/api/mcp/keys', { headers }),
        fetch('/api/mcp/oauth/clients', { headers }),
      ]);
      if (cfgRes.ok) {
        const d = await cfgRes.json();
        setRequireAuth(Boolean(d.config?.requireAuth));
      }
      if (kRes.ok) {
        const d = await kRes.json();
        setApiKeys(d.keys || []);
      }
      if (oRes.ok) {
        const d = await oRes.json();
        setOauthClients(d.clients || []);
      }
    } catch {
      // ignore transient errors
    }
  }, [token]);

  useEffect(() => {
    loadMcpSecurity();
  }, [loadMcpSecurity]);

  const handleToggleRequireAuth = async (nextVal: boolean) => {
    if (!token) return;
    setRequireAuth(nextVal);
    const res = await fetch('/api/mcp/auth-config', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ requireAuth: nextVal }),
    });
    if (res.ok) {
      showToast(
        nextVal
          ? pick('เปิดบังคับใช้ API Key / OAuth บน /mcp แล้ว!', 'MCP Authentication enforced on /mcp!', 'MCP-autentisering aktivert!', '已开启 /mcp API Key / OAuth 强制认证！')
          : pick('เปิดโหมด Public /mcp (ไม่ต้องใช้ Key)', 'Public /mcp mode enabled', 'Åpen /mcp-modus', '已切换为公开 /mcp 模式')
      );
    }
  };

  const handleGenerateApiKey = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !keyName.trim()) return;
    setGeneratingKey(true);
    try {
      const res = await fetch('/api/mcp/keys', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ name: keyName.trim(), scope: keyScope }),
      });
      const d = await res.json();
      if (res.ok && d.apiKey) {
        setFreshApiKey(d.apiKey);
        setTestBearerToken(d.apiKey);
        setApiKeys(d.keys || []);
        showToast(pick('สร้าง MCP API Key สำเร็จ! กรุณาคัดลอกเก็บไว้ทันที', 'MCP API Key generated! Copy it now.', 'MCP API-nøkkel opprettet!', 'MCP API Key 已生成，请立即复制保存！'));
      }
    } finally {
      setGeneratingKey(false);
    }
  };

  const handleDeleteApiKey = async (id: string) => {
    if (!token) return;
    const res = await fetch(`/api/mcp/keys/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const d = await res.json();
      setApiKeys(d.keys || []);
      showToast(pick('เพิกถอน API Key แล้ว', 'API Key revoked', 'API-nøkkel slettet', '已撤销 API Key'));
    }
  };

  const handleGenerateOauthClient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !oauthName.trim()) return;
    setGeneratingOauth(true);
    try {
      const res = await fetch('/api/mcp/oauth/clients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ name: oauthName.trim(), scope: oauthScope }),
      });
      const d = await res.json();
      if (res.ok && d.clientId && d.clientSecret) {
        setFreshOauth({ clientId: d.clientId, clientSecret: d.clientSecret });
        setOauthClients(d.clients || []);
        showToast(pick('สร้าง OAuth 2.0 Client สำเร็จ!', 'OAuth 2.0 Client generated!', 'OAuth-klient opprettet!', 'OAuth 2.0 客户端已生成！'));
      }
    } finally {
      setGeneratingOauth(false);
    }
  };

  const handleExchangeOauthToken = async () => {
    if (!freshOauth) return;
    setExchangingToken(true);
    try {
      const res = await fetch('/oauth/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grant_type: 'client_credentials',
          client_id: freshOauth.clientId,
          client_secret: freshOauth.clientSecret,
        }),
      });
      const d = await res.json();
      if (res.ok && d.access_token) {
        setFreshOauth((prev) => (prev ? { ...prev, accessToken: d.access_token } : prev));
        setTestBearerToken(d.access_token);
        showToast(pick('แลก OAuth Access Token สำเร็จ! นำไปทดสอบยิง /mcp ได้เลย', 'OAuth Access Token issued!', 'OAuth-token mottatt!', '成功换取 OAuth Access Token！'));
      }
    } finally {
      setExchangingToken(false);
    }
  };

  const handleDeleteOauthClient = async (id: string) => {
    if (!token) return;
    const res = await fetch(`/api/mcp/oauth/clients/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const d = await res.json();
      setOauthClients(d.clients || []);
      showToast(pick('ลบ OAuth Client แล้ว', 'OAuth Client revoked', 'OAuth-klient slettet', '已删除 OAuth 客户端'));
    }
  };

  const handleTestLiveMcpJsonRpc = async () => {
    setMcpOutput('Calling POST /mcp ...');
    try {
      const parsedArgs = JSON.parse(toolArgsJson || '{}');
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/event-stream',
      };
      if (testBearerToken.trim()) {
        headers.Authorization = `Bearer ${testBearerToken.trim()}`;
      }
      const res = await fetch('/mcp', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: Date.now(),
          method: 'tools/call',
          params: {
            name: selectedTool,
            arguments: parsedArgs,
          },
        }),
      });
      const text = await res.text();
      let pretty = text;
      try {
        pretty = JSON.stringify(JSON.parse(text), null, 2);
      } catch {
        // keep SSE or raw text
      }
      setMcpOutput(`HTTP ${res.status}\n${pretty}`);
      await loadMcpSecurity();
      await onRefreshAll();
    } catch (err) {
      setMcpOutput(`Error: ${err instanceof Error ? err.message : 'Invalid JSON arguments'}`);
    }
  };

  const sampleToken = freshApiKey || freshOauth?.accessToken || 'kf_mcp_YOUR_GENERATED_API_KEY';

  const antigravitySnippet = JSON.stringify(
    {
      mcpServers: {
        'kf-bangkok-cms': {
          serverUrl: mcpUrl,
          headers: {
            Authorization: `Bearer ${sampleToken}`,
          },
        },
      },
    },
    null,
    2
  );

  const claudeDesktopSnippet = JSON.stringify(
    {
      mcpServers: {
        'kf-bangkok-cms': {
          command: 'npx',
          args: [
            '-y',
            'mcp-remote',
            mcpUrl,
            '--header',
            `Authorization: Bearer ${sampleToken}`,
          ],
        },
      },
    },
    null,
    2
  );

  const oauthCurlSnippet = `# 1) ขอแลก OAuth 2.0 Access Token ด้วย client_id + client_secret
curl -s -X POST "${oauthTokenUrl}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "grant_type": "client_credentials",
    "client_id": "${freshOauth?.clientId || 'kf_oauth_YOUR_CLIENT_ID'}",
    "client_secret": "${freshOauth?.clientSecret || 'kf_sec_YOUR_CLIENT_SECRET'}"
  }'

# 2) เรียกใช้งาน MCP Server (/mcp) ด้วย API Key หรือ OAuth Access Token
curl -s -X POST "${mcpUrl}" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer ${sampleToken}" \\
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/list",
    "params": {}
  }'`;

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Top Banner + Auth Enforcement Switch */}
      <div className="rounded-3xl bg-gradient-to-r from-[#133B63] via-[#1C538A] to-[#00958C] text-white p-6 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 bg-white/15 border border-white/20 text-[#FAA819] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
            <Cpu className="w-3.5 h-3.5" />
            <span>MCP Server • API Key & OAuth 2.0 Generator</span>
          </div>
          <h2 className="text-xl font-bold">
            {pick(
              'เชื่อมต่อ AI Agent เข้ากับ KF Bangkok CMS ด้วย API Key หรือ OAuth 2.0',
              'Connect AI Agents to KF Bangkok MCP via API Key or OAuth 2.0',
              'Koble AI-agenter til KF Bangkok MCP med API-nøkkel eller OAuth 2.0',
              '通过 API Key 或 OAuth 2.0 安全连接 KF Bangkok MCP 服务器'
            )}
          </h2>
          <div className="flex flex-wrap items-center gap-2 text-xs text-sky-100 pt-1">
            <span className="font-mono bg-black/25 px-2.5 py-1 rounded-lg">{mcpUrl}</span>
            <button
              type="button"
              onClick={() => copyText('mcp-url', mcpUrl)}
              className="inline-flex items-center gap-1 bg-white/15 hover:bg-white/25 px-2.5 py-1 rounded-lg font-bold cursor-pointer"
            >
              <Copy className="w-3 h-3" />
              <span>{copiedId === 'mcp-url' ? 'Copied!' : 'Copy URL'}</span>
            </button>
          </div>
        </div>

        {/* Enforce Auth Switch */}
        <div className="bg-white/15 backdrop-blur-xs border border-white/25 rounded-2xl p-4 flex items-center justify-between gap-4 shrink-0">
          <div>
            <div className="text-xs font-extrabold flex items-center gap-1.5">
              {requireAuth ? (
                <Lock className="w-4 h-4 text-[#FAA819]" />
              ) : (
                <Unlock className="w-4 h-4 text-emerald-300" />
              )}
              <span>
                {requireAuth
                  ? pick('บังคับใช้ API Key / OAuth (ปลอดภัย)', 'Auth Required (Protected)', 'Låst med nøkkel', '已启用密钥保护')
                  : pick('โหมดเปิด (ไม่บังคับ Token)', 'Optional Auth (Open)', 'Åpen modus', '公开模式（可选密钥）')}
              </span>
            </div>
            <p className="text-[11px] text-sky-100 mt-0.5">
              {pick(
                'เมื่อเปิด จะต้องส่ง Bearer API Key หรือ OAuth Token ทุกครั้งที่เรียก /mcp',
                'When ON, /mcp rejects unauthenticated calls with HTTP 401.',
                'Når PÅ krever /mcp gyldig API-nøkkel eller OAuth-token.',
                '开启后，调用 /mcp 必须携带有效 API Key 或 OAuth Token。'
              )}
            </p>
          </div>
          <input
            type="checkbox"
            checked={requireAuth}
            aria-label="Require authentication on /mcp"
            onChange={(e) => handleToggleRequireAuth(e.target.checked)}
            className="w-5 h-5 accent-[#FAA819] cursor-pointer"
          />
        </div>
      </div>

      {/* 2-Column Generators: API Key Generator + OAuth 2.0 Generator */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* 1. API Key Generator */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-[#1C538A] text-base flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-[#FAA819]" />
              <span>1. สร้าง MCP API Key (`kf_mcp_...`)</span>
            </h3>
            <span className="text-xs font-bold text-slate-400">{apiKeys.length} keys</span>
          </div>
          <p className="text-xs text-slate-500">
            {pick(
              'วิธีที่ง่ายที่สุดสำหรับ Antigravity, Cursor และ Claude Desktop — สร้างคีย์แล้วนำไปใส่ใน Header Authorization: Bearer ได้เลย',
              'Recommended for Antigravity, Cursor & Claude Desktop. Pass in Authorization: Bearer <API_KEY> or X-API-Key.',
              'Anbefalt for Antigravity, Cursor og Claude Desktop.',
              '最适合 Antigravity、Cursor 与 Claude Desktop，直接放入 Authorization: Bearer 请求头即可。'
            )}
          </p>

          <form onSubmit={handleGenerateApiKey} className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              required
              value={keyName}
              onChange={(e) => setKeyName(e.target.value)}
              placeholder="ชื่อคีย์ เช่น Antigravity IDE"
              className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-xs sm:text-sm"
            />
            <select
              value={keyScope}
              onChange={(e) => setKeyScope(e.target.value as 'write' | 'read')}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold bg-white text-slate-700"
            >
              <option value="write">Read & Write</option>
              <option value="read">Read Only</option>
            </select>
            <button
              type="submit"
              disabled={generatingKey}
              className="inline-flex items-center justify-center gap-1.5 bg-[#1C538A] hover:bg-[#143d66] text-white text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>{generatingKey ? '...' : pick('สร้าง API Key', 'Generate Key', 'Opprett nøkkel', '生成 API Key')}</span>
            </button>
          </form>

          {/* Newly Generated Plaintext Key Reveal */}
          {freshApiKey && (
            <div className="rounded-2xl bg-[#FEF4E5] border-2 border-[#FAA819] p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-[#1C538A]">
                  {pick('✨ API Key ใหม่ของคุณ (แสดงครั้งเดียว กรุณาคัดลอกเก็บไว้):', '✨ Your new MCP API Key (shown once — copy now):', '✨ Din nye API-nøkkel:', '✨ 新生成的 API Key（仅显示一次，请立即复制）：')}
                </span>
                <button
                  type="button"
                  onClick={() => copyText('fresh-key', freshApiKey)}
                  className="inline-flex items-center gap-1 bg-[#1C538A] text-white text-xs font-bold px-3 py-1 rounded-lg cursor-pointer"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copiedId === 'fresh-key' ? 'Copied!' : 'Copy Key'}</span>
                </button>
              </div>
              <code className="block text-xs font-mono bg-white border border-amber-200 rounded-xl p-2.5 break-all text-slate-800">
                {freshApiKey}
              </code>
            </div>
          )}

          {/* Active Keys List */}
          <div className="space-y-2 pt-1">
            {apiKeys.length === 0 ? (
              <div className="text-xs text-slate-400 bg-slate-50 rounded-xl p-3.5 text-center">
                {pick('ยังไม่มี API Key — กดปุ่ม "สร้าง API Key" ด้านบนได้เลย', 'No API keys generated yet.', 'Ingen API-nøkler ennå.', '暂无 API Key，点击上方按钮即可生成。')}
              </div>
            ) : (
              apiKeys.map((k) => (
                <div
                  key={k.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-bold text-[#1C538A] flex items-center gap-2">
                      <span className="truncate">{k.name}</span>
                      <span className="text-[10px] uppercase bg-[#E5F5FA] text-[#2397C8] px-2 py-0.5 rounded-full">
                        {k.scope}
                      </span>
                    </div>
                    <div className="font-mono text-[11px] text-slate-400 mt-0.5">
                      {k.prefix}
                      {k.lastUsedAt && ` • Used ${new Date(k.lastUsedAt).toLocaleTimeString()}`}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteApiKey(k.id)}
                    title="Revoke API Key"
                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 2. OAuth 2.0 Client Credentials Generator */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-[#1C538A] text-base flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#00958C]" />
              <span>2. สร้าง OAuth 2.0 Client (`client_id` & `secret`)</span>
            </h3>
            <span className="text-xs font-bold text-slate-400">{oauthClients.length} clients</span>
          </div>
          <p className="text-xs text-slate-500">
            {pick(
              'สำหรับระบบที่รองรับมาตรฐาน OAuth 2.0 Client Credentials (แลก Bearer Token ผ่าน POST /oauth/token พร้อม /.well-known Discovery)',
              'Standard OAuth 2.0 Client Credentials flow via POST /oauth/token with /.well-known discovery endpoints.',
              'Standard OAuth 2.0 Client Credentials via POST /oauth/token.',
              '标准 OAuth 2.0 客户端凭证模式，通过 POST /oauth/token 换取临时访问令牌。'
            )}
          </p>

          <form onSubmit={handleGenerateOauthClient} className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              required
              value={oauthName}
              onChange={(e) => setOauthName(e.target.value)}
              placeholder="ชื่อแอป เช่น Automation Pipeline"
              className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-xs sm:text-sm"
            />
            <select
              value={oauthScope}
              onChange={(e) => setOauthScope(e.target.value as 'write' | 'read')}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold bg-white text-slate-700"
            >
              <option value="write">Read & Write</option>
              <option value="read">Read Only</option>
            </select>
            <button
              type="submit"
              disabled={generatingOauth}
              className="inline-flex items-center justify-center gap-1.5 bg-[#00958C] hover:bg-[#007a73] text-white text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>{generatingOauth ? '...' : pick('สร้าง OAuth', 'Generate OAuth', 'Opprett OAuth', '生成 OAuth')}</span>
            </button>
          </form>

          {/* Newly Generated OAuth Credentials Reveal */}
          {freshOauth && (
            <div className="rounded-2xl bg-emerald-50/80 border-2 border-[#00958C] p-4 space-y-2.5 text-xs">
              <div className="font-extrabold text-[#1C538A]">
                ✨ OAuth 2.0 Credentials (Token URL: <code className="font-mono">{oauthTokenUrl}</code>)
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between bg-white rounded-xl px-3 py-2 border border-emerald-200">
                  <span className="font-mono break-all">
                    <strong>client_id:</strong> {freshOauth.clientId}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText('cid', freshOauth.clientId)}
                    className="text-[#00958C] font-bold ml-2 shrink-0 cursor-pointer"
                  >
                    {copiedId === 'cid' ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <div className="flex items-center justify-between bg-white rounded-xl px-3 py-2 border border-emerald-200">
                  <span className="font-mono break-all">
                    <strong>client_secret:</strong> {freshOauth.clientSecret}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText('csec', freshOauth.clientSecret)}
                    className="text-[#00958C] font-bold ml-2 shrink-0 cursor-pointer"
                  >
                    {copiedId === 'csec' ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  disabled={exchangingToken}
                  onClick={handleExchangeOauthToken}
                  className="inline-flex items-center gap-1.5 bg-[#1C538A] hover:bg-[#143d66] text-white font-bold px-3.5 py-1.5 rounded-xl cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FAA819]" />
                  <span>
                    {exchangingToken
                      ? 'Exchanging...'
                      : pick('ทดสอบแลก Access Token จริง (/oauth/token)', 'Exchange Access Token Now', 'Hent Access Token', '立即换取 Access Token')}
                  </span>
                </button>
              </div>

              {freshOauth.accessToken && (
                <div className="bg-white rounded-xl p-2.5 border border-emerald-300 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-emerald-800">Issued Bearer access_token (24h):</span>
                    <button
                      type="button"
                      onClick={() => copyText('oat', freshOauth.accessToken || '')}
                      className="text-[#1C538A] font-bold cursor-pointer"
                    >
                      {copiedId === 'oat' ? 'Copied!' : 'Copy Token'}
                    </button>
                  </div>
                  <code className="block font-mono text-[11px] break-all text-slate-700">
                    {freshOauth.accessToken}
                  </code>
                </div>
              )}
            </div>
          )}

          {/* Active OAuth Clients List */}
          <div className="space-y-2 pt-1">
            {oauthClients.length === 0 ? (
              <div className="text-xs text-slate-400 bg-slate-50 rounded-xl p-3.5 text-center">
                {pick('ยังไม่มี OAuth Client — กดปุ่ม "สร้าง OAuth" ด้านบนได้เลย', 'No OAuth clients created yet.', 'Ingen OAuth-klienter ennå.', '暂无 OAuth 客户端，点击上方按钮即可创建。')}
              </div>
            ) : (
              oauthClients.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-bold text-[#1C538A] flex items-center gap-2">
                      <span className="truncate">{c.name}</span>
                      <span className="text-[10px] uppercase bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full">
                        {c.scope}
                      </span>
                    </div>
                    <div className="font-mono text-[11px] text-slate-400 mt-0.5 truncate">
                      ID: {c.clientId} • Secret: {c.secretPrefix}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteOauthClient(c.id)}
                    title="Revoke OAuth Client"
                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Step-by-Step Connection Guide + Live /mcp Tester */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 7 cols: Step-by-Step How to Connect */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-[#1C538A] text-base flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#2397C8]" />
              <span>
                {pick('3. วิธีเชื่อมต่อ MCP Server (Step-by-Step)', '3. How to Connect (Step-by-Step Guide)', '3. Slik kobler du til', '3. MCP 连接配置指南（自动填入密钥）')}
              </span>
            </h3>
          </div>

          <ol className="list-decimal list-inside text-xs text-slate-600 space-y-1 bg-[#F4FAFC] border border-sky-100 rounded-xl p-3.5">
            <li>
              {pick(
                'กดปุ่ม "สร้าง API Key" (หรือ "สร้าง OAuth") ด้านบน — ระบบจะนำคีย์ที่เพิ่งสร้างมาใส่ในตัวอย่างโค้ดด้านล่างให้อัตโนมัติ',
                'Generate an API Key (or OAuth Token) above — it is automatically inserted into the config snippets below.',
                'Opprett en API-nøkkel ovenfor — den settes automatisk inn i oppsettet nedenfor.',
                '在上方生成 API Key（或 OAuth 令牌），下方配置代码会自动填入该密钥。'
              )}
            </li>
            <li>
              {pick(
                'เปิดสวิตช์ "บังคับใช้ API Key / OAuth" ที่แถบสีน้ำเงินด้านบนเพื่อล็อกความปลอดภัยให้เฉพาะผู้ที่มีคีย์เท่านั้น',
                'Turn ON the "Auth Required" toggle in the top banner to lock /mcp against unauthorized access.',
                'Slå PÅ autentisering i toppbanneret for å beskytte /mcp.',
                '开启顶部横幅中的“启用密钥保护”开关以保护 /mcp 接口。'
              )}
            </li>
            <li>
              {pick(
                'คัดลอก Config ตามโปรแกรม AI ที่ใช้งาน (Antigravity / Cursor / Claude Desktop / cURL) ไปวางแล้วใช้งานทั้ง 8 Tools ได้ทันที!',
                'Copy the config for your AI client below, paste it into your MCP settings, and start using all 8 tools!',
                'Kopier oppsettet for din AI-klient nedenfor og bruk alle 8 verktøyene!',
                '复制对应 AI 客户端的配置代码粘贴即可调用全部 8 个工具！'
              )}
            </li>
          </ol>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'antigravity', label: 'Antigravity / Cursor (HTTP)' },
                { id: 'claude', label: 'Claude Desktop (mcp-remote)' },
                { id: 'oauth', label: 'OAuth 2.0 & cURL' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setGuideTab(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                  guideTab === tab.id
                    ? 'bg-[#1C538A] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-sky-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-500">
                {guideTab === 'antigravity'
                  ? 'mcp_config.json (Antigravity / Cursor)'
                  : guideTab === 'claude'
                  ? 'claude_desktop_config.json'
                  : 'OAuth 2.0 Token Exchange + MCP JSON-RPC cURL'}
              </span>
              <button
                type="button"
                onClick={() =>
                  copyText(
                    'snippet',
                    guideTab === 'antigravity'
                      ? antigravitySnippet
                      : guideTab === 'claude'
                      ? claudeDesktopSnippet
                      : oauthCurlSnippet
                  )
                }
                className="inline-flex items-center gap-1 font-bold text-[#2397C8] hover:underline cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedId === 'snippet' ? 'Copied!' : 'Copy Config'}</span>
              </button>
            </div>
            <pre className="text-[11px] font-mono bg-slate-950 text-sky-100 rounded-xl p-4 overflow-x-auto leading-relaxed">
              {guideTab === 'antigravity'
                ? antigravitySnippet
                : guideTab === 'claude'
                ? claudeDesktopSnippet
                : oauthCurlSnippet}
            </pre>
          </div>
        </div>

        {/* Right 5 cols: Live /mcp JSON-RPC Tester with Bearer Auth */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-3">
          <h3 className="font-bold text-[#1C538A] text-base flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#00958C]" />
            <span>
              {pick('4. ทดสอบยิง /mcp จริงพร้อมคีย์', '4. Live /mcp Auth & Tool Tester', '4. Test /mcp direkte', '4. 在线测试 /mcp 密钥与工具调用')}
            </span>
          </h3>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">
              Bearer Token (API Key `kf_mcp_...` หรือ OAuth `kf_oat_...`)
            </label>
            <input
              type="text"
              value={testBearerToken}
              onChange={(e) => setTestBearerToken(e.target.value)}
              placeholder="วาง kf_mcp_... หรือเว้นว่างเพื่อทดสอบตอนล็อก 401"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-mono"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">เลือก MCP Tool</label>
            <select
              value={selectedTool}
              onChange={(e) => {
                const name = e.target.value;
                setSelectedTool(name);
                const found = mcpInfo?.tools.find((t) => t.name === name);
                setToolArgsJson(JSON.stringify(found?.exampleArgs || {}, null, 2));
              }}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-[#1C538A] bg-white"
            >
              {(mcpInfo?.tools || []).map((t) => (
                <option key={t.name} value={t.name}>
                  {t.name} — {t.description}
                </option>
              ))}
            </select>
          </div>

          <textarea
            rows={4}
            value={toolArgsJson}
            onChange={(e) => setToolArgsJson(e.target.value)}
            spellCheck={false}
            className="w-full font-mono text-xs bg-slate-950 text-amber-200 rounded-xl p-3"
          />

          <button
            type="button"
            onClick={handleTestLiveMcpJsonRpc}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#00958C] hover:bg-[#007a73] text-white font-bold text-xs py-2.5 rounded-xl cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{pick('ทดสอบเรียก POST /mcp จริง', 'Call Live POST /mcp', 'Kjør POST /mcp', '调用真实 POST /mcp')}</span>
          </button>

          {mcpOutput && (
            <pre className="text-[11px] font-mono bg-slate-900 text-emerald-300 rounded-xl p-3 max-h-56 overflow-auto whitespace-pre-wrap">
              {mcpOutput}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
};
