import React, { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Globe,
  MessageCircle,
  Plus,
  Save,
  Search,
  Sparkles,
  Tag,
  X,
  Zap,
} from 'lucide-react';
import {
  DEFAULT_SITE_AI_CHAT,
  DEFAULT_SITE_CHANNELS,
  DEFAULT_SITE_SEO,
  SiteSettings,
} from '../i18n/LanguageContext';
import { Language } from '../i18n/translations';

interface AdminSeoPanelProps {
  draftSettings: SiteSettings;
  setDraftSettings: React.Dispatch<React.SetStateAction<SiteSettings>>;
  onSave: () => Promise<void>;
  uiLang: Language;
}

const KEYWORD_SUGGESTIONS = [
  'Norwegian International School Bangkok',
  'LK20 curriculum Thailand',
  'ICDP kindergarten Bangkok',
  'Nordic early childhood education',
  'Organic school meals Bangkok',
  'PM2.5 safe school Bangkok',
  '曼谷挪威国际学校',
  '曼谷北欧幼儿园',
  'โรงเรียนนานาชาตินอร์เวย์ กรุงเทพ',
  'อนุบาลหลักสูตรนอร์เวย์',
  'Norsk skole i Bangkok',
];

export const AdminSeoPanel: React.FC<AdminSeoPanelProps> = ({
  draftSettings,
  setDraftSettings,
  onSave,
  uiLang,
}) => {
  const [newKeyword, setNewKeyword] = useState('');
  const seo = draftSettings.seo || DEFAULT_SITE_SEO;

  const pick = (th: string, en: string, no: string, zh: string) =>
    uiLang === 'th' ? th : uiLang === 'zh' ? zh : uiLang === 'no' ? no : en;

  const updateSeo = (patch: Partial<SiteSettings['seo']>) => {
    setDraftSettings((prev) => ({
      ...prev,
      seo: { ...(prev.seo || DEFAULT_SITE_SEO), ...patch },
    }));
  };

  const addKeyword = (kw: string) => {
    const trimmed = kw.trim();
    if (!trimmed) return;
    if ((seo.keywords || []).some((k) => k.toLowerCase() === trimmed.toLowerCase())) {
      setNewKeyword('');
      return;
    }
    updateSeo({ keywords: [...(seo.keywords || []), trimmed] });
    setNewKeyword('');
  };

  const removeKeyword = (kw: string) => {
    updateSeo({ keywords: (seo.keywords || []).filter((k) => k !== kw) });
  };

  // Real-time SEO Health Score (0-100)
  const titleLen = (seo.metaTitle || '').trim().length;
  const descLen = (seo.metaDescription || '').trim().length;
  const kwCount = (seo.keywords || []).length;
  const checks = [
    {
      ok: titleLen >= 30 && titleLen <= 68,
      label: pick(
        `Meta Title ความยาวเหมาะสม (${titleLen}/65 ตัวอักษร)`,
        `Meta Title optimal length (${titleLen}/65 chars)`,
        `Meta-tittel optimal lengde (${titleLen}/65 tegn)`,
        `Meta 标题长度合适 (${titleLen}/65 字符)`
      ),
    },
    {
      ok: descLen >= 100 && descLen <= 170,
      label: pick(
        `Meta Description ความยาวเหมาะสม (${descLen}/160 ตัวอักษร)`,
        `Meta Description optimal length (${descLen}/160 chars)`,
        `Meta-beskrivelse optimal lengde (${descLen}/160 tegn)`,
        `Meta 描述长度合适 (${descLen}/160 字符)`
      ),
    },
    {
      ok: kwCount >= 5,
      label: pick(
        `มีคีย์เวิร์ดเป้าหมายอย่างน้อย 5 คำ (ปัจจุบัน ${kwCount} คำ)`,
        `At least 5 target keywords configured (${kwCount} active)`,
        `Minst 5 nøkkelord konfigurert (${kwCount} aktive)`,
        `至少配置 5 个目标关键词（当前 ${kwCount} 个）`
      ),
    },
    {
      ok: Boolean(seo.canonicalUrl?.trim()),
      label: pick('ตั้งค่า Canonical URL แล้ว', 'Canonical URL configured', 'Canonical URL satt', '已设置 Canonical URL'),
    },
    {
      ok: Boolean(seo.schemaOrgEnabled),
      label: pick(
        'เปิดใช้งาน Schema.org JSON-LD (School + WebSite)',
        'Schema.org JSON-LD structured data enabled',
        'Schema.org JSON-LD aktivert',
        '已启用 Schema.org JSON-LD 结构化数据'
      ),
    },
  ];
  const score = Math.round((checks.filter((c) => c.ok).length / checks.length) * 100);

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header + SEO Health Score */}
      <div className="bg-gradient-to-br from-[#133B63] via-[#1C538A] to-[#2397C8] text-white rounded-3xl p-6 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 bg-white/15 border border-white/20 text-[#FAA819] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
            <Search className="w-3.5 h-3.5" />
            <span>{pick('ตัวช่วยปรับแต่ง SEO & Keyword', 'SEO & Keyword Optimizer', 'SEO & Nøkkelord', 'SEO 与关键词优化助手')}</span>
          </div>
          <h2 className="text-xl font-bold">
            {pick(
              'ปรับแต่ง Meta Tags, Keywords และ Google Search Preview',
              'Optimize Meta Tags, Keywords & Google Search Preview',
              'Optimaliser Meta-tagger, nøkkelord og Google-forhåndsvisning',
              '优化 Meta 标签、关键词与 Google 搜索预览'
            )}
          </h2>
          <p className="text-xs sm:text-sm text-sky-100">
            {pick(
              'ทุกการแก้ไขจะอัปเดตลง <head> และ Schema.org JSON-LD ของเว็บไซต์จริงทันทีหลังกดบันทึก',
              'All changes automatically update live <head> meta tags, Open Graph tags, and Schema.org JSON-LD upon saving.',
              'Alle endringer oppdaterer <head>-tagger og Schema.org JSON-LD umiddelbart.',
              '保存后将实时更新网站 <head> 元标签、Open Graph 及 Schema.org JSON-LD。'
            )}
          </p>
        </div>

        <div className="shrink-0 bg-white/15 backdrop-blur-xs border border-white/25 rounded-2xl px-5 py-3.5 text-center min-w-[140px]">
          <div className="text-[11px] font-bold uppercase tracking-wider text-sky-100">
            SEO Score
          </div>
          <div className="text-3xl font-extrabold text-[#FAA819] mt-0.5">{score}/100</div>
          <div className="text-[11px] text-emerald-200 font-semibold">
            {score >= 80
              ? pick('ยอดเยี่ยม ✓', 'Excellent ✓', 'Utmerket ✓', '优秀 ✓')
              : pick('ปรับเพิ่มได้อีก', 'Can Improve', 'Kan forbedres', '可继续优化')}
          </div>
        </div>
      </div>

      {/* Live Google SERP Preview + Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              {pick('ตัวอย่างการแสดงผลบน Google Search', 'Live Google SERP Preview', 'Google-forhåndsvisning', 'Google 搜索结果实时预览')}
            </span>
            <Globe className="w-4 h-4 text-[#2397C8]" />
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1">
            <div className="text-xs text-slate-500 truncate">
              {seo.canonicalUrl || 'https://kf-bangkok.sorachetkevin.workers.dev/'}
            </div>
            <div className="text-base sm:text-lg font-semibold text-[#1a0dab] leading-snug">
              {seo.metaTitle || 'KF Bangkok International School'}
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
              {seo.metaDescription || 'Norwegian International School in Bangkok.'}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs space-y-2.5">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            {pick('เช็กลิสต์สุขภาพ SEO', 'SEO Health Checklist', 'SEO-sjekkliste', 'SEO 健康检查')}
          </div>
          <ul className="space-y-2">
            {checks.map((c, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs">
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                    c.ok ? 'text-[#00958C]' : 'text-amber-400'
                  }`}
                />
                <span className={c.ok ? 'text-slate-700 font-medium' : 'text-slate-500'}>
                  {c.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Meta Title & Description */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-4">
        <h3 className="font-bold text-[#1C538A] text-sm">
          {pick('Meta Title & Meta Description', 'Meta Title & Meta Description', 'Meta-tittel & Beskrivelse', 'Meta 标题与描述')}
        </h3>
        <div>
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 mb-1">
            <span>Meta Title</span>
            <span className={titleLen > 68 ? 'text-rose-500' : 'text-[#00958C]'}>
              {titleLen} / 65 chars
            </span>
          </div>
          <input
            type="text"
            value={seo.metaTitle}
            onChange={(e) => updateSeo({ metaTitle: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 mb-1">
            <span>Meta Description</span>
            <span className={descLen > 170 ? 'text-rose-500' : 'text-[#00958C]'}>
              {descLen} / 160 chars
            </span>
          </div>
          <textarea
            rows={3}
            value={seo.metaDescription}
            onChange={(e) => updateSeo({ metaDescription: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      {/* Keyword Manager & One-Click Suggestions */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-[#1C538A] text-sm flex items-center gap-2">
            <Tag className="w-4 h-4 text-[#FAA819]" />
            <span>{pick('จัดการ Target Keywords', 'Target Keywords Manager', 'Målnøkkelord', '目标关键词管理')}</span>
          </h3>
          <span className="text-xs font-bold text-slate-500">{kwCount} keywords</span>
        </div>

        {/* Active Keyword Tags */}
        <div className="flex flex-wrap gap-2">
          {(seo.keywords || []).map((kw) => (
            <span
              key={kw}
              className="inline-flex items-center gap-1.5 bg-[#E5F5FA] border border-sky-200 text-[#1C538A] text-xs font-semibold px-3 py-1 rounded-full"
            >
              <span>{kw}</span>
              <button
                type="button"
                onClick={() => removeKeyword(kw)}
                aria-label={`Remove ${kw}`}
                className="hover:text-rose-600 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          ))}
        </div>

        {/* Add Custom Keyword */}
        <div className="flex gap-2">
          <input
            type="text"
            value={newKeyword}
            onChange={(e) => setNewKeyword(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addKeyword(newKeyword);
              }
            }}
            placeholder={pick(
              'พิมพ์คีย์เวิร์ดใหม่แล้วกดเพิ่ม...',
              'Type a new keyword and press Add...',
              'Skriv inn nytt nøkkelord...',
              '输入新关键词并点击添加...'
            )}
            className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
          <button
            type="button"
            onClick={() => addKeyword(newKeyword)}
            className="inline-flex items-center gap-1.5 bg-[#1C538A] hover:bg-[#143d66] text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{pick('เพิ่ม', 'Add', 'Legg til', '添加')}</span>
          </button>
        </div>

        {/* One-Click Suggested Keywords */}
        <div className="pt-2 border-t border-slate-100">
          <div className="text-[11px] font-bold text-slate-500 mb-2 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#FAA819]" />
            <span>
              {pick(
                'คีย์เวิร์ดแนะนำสำหรับ KF Bangkok (คลิกเพื่อเพิ่มทันที):',
                'Recommended Keywords for KF Bangkok (click to add):',
                'Anbefalte nøkkelord (klikk for å legge til):',
                '推荐关键词（点击即可添加）：'
              )}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {KEYWORD_SUGGESTIONS.filter(
              (sug) => !(seo.keywords || []).some((k) => k.toLowerCase() === sug.toLowerCase())
            ).map((sug) => (
              <button
                key={sug}
                type="button"
                onClick={() => addKeyword(sug)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold bg-slate-50 hover:bg-[#FEF4E5] border border-slate-200 hover:border-[#FAA819] text-slate-600 hover:text-[#1C538A] px-2.5 py-1 rounded-full transition-colors cursor-pointer"
              >
                <Plus className="w-3 h-3 text-[#FAA819]" />
                <span>{sug}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Technical SEO & Open Graph */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-4">
        <h3 className="font-bold text-[#1C538A] text-sm">
          {pick('Open Graph & Technical SEO', 'Open Graph & Technical SEO', 'Open Graph & Teknisk SEO', 'Open Graph 与技术 SEO')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Canonical URL</label>
            <input
              type="url"
              value={seo.canonicalUrl}
              onChange={(e) => updateSeo({ canonicalUrl: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Robots Meta Directive</label>
            <select
              value={seo.robots}
              onChange={(e) => updateSeo({ robots: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm bg-white"
            >
              <option value="index, follow">index, follow (Recommended)</option>
              <option value="noindex, follow">noindex, follow</option>
              <option value="noindex, nofollow">noindex, nofollow</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Open Graph Title (Facebook / LINE Share)</label>
            <input
              type="text"
              value={seo.ogTitle}
              onChange={(e) => updateSeo({ ogTitle: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Open Graph Image URL</label>
            <input
              type="text"
              value={seo.ogImage}
              onChange={(e) => updateSeo({ ogImage: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Google Site Verification Code</label>
            <input
              type="text"
              value={seo.googleSiteVerification}
              onChange={(e) => updateSeo({ googleSiteVerification: e.target.value })}
              placeholder="google-site-verification=..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Google Analytics (GA4 Measurement ID)</label>
            <input
              type="text"
              value={seo.googleAnalyticsId}
              onChange={(e) => updateSeo({ googleAnalyticsId: e.target.value })}
              placeholder="G-XXXXXXXXXX"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
          </div>
        </div>

        <label className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 px-4 py-3 cursor-pointer">
          <div>
            <div className="text-sm font-bold text-[#1C538A]">
              Schema.org JSON-LD (@graph: School + WebSite + BreadcrumbList)
            </div>
            <div className="text-xs text-slate-500">
              {pick(
                'ช่วยให้ Google และ AI Search เข้าใจข้อมูลโรงเรียน เบอร์โทร อีเมล และช่องทางโซเชียลได้แม่นยำขึ้น',
                'Helps Google & AI search engines accurately index KF Bangkok’s school profile, contact info, and social links.',
                'Hjelper Google og AI-søk med å indeksere skolens profil og kontaktinfo.',
                '帮助 Google 与 AI 搜索引擎准确抓取学校信息与社交链接。'
              )}
            </div>
          </div>
          <input
            type="checkbox"
            checked={Boolean(seo.schemaOrgEnabled)}
            onChange={(e) => updateSeo({ schemaOrgEnabled: e.target.checked })}
            className="w-5 h-5 accent-[#00958C]"
          />
        </label>

        <div className="pt-2">
          <button
            type="button"
            onClick={onSave}
            className="inline-flex items-center gap-2 bg-[#00958C] hover:bg-[#007a73] text-white font-bold text-sm px-6 py-3 rounded-xl shadow-sm cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{pick('บันทึกการตั้งค่า SEO & Keyword', 'Save SEO & Keyword Settings', 'Lagre SEO-innstillinger', '保存 SEO 与关键词设置')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface AdminChannelsPanelProps {
  draftSettings: SiteSettings;
  setDraftSettings: React.Dispatch<React.SetStateAction<SiteSettings>>;
  onSave: () => Promise<void>;
  token: string | null;
  uiLang: Language;
}

export const AdminChannelsPanel: React.FC<AdminChannelsPanelProps> = ({
  draftSettings,
  setDraftSettings,
  onSave,
  token,
  uiLang,
}) => {
  const aiChat = draftSettings.aiChat || DEFAULT_SITE_AI_CHAT;
  const channels = draftSettings.channels || DEFAULT_SITE_CHANNELS;
  const [testingChannel, setTestingChannel] = useState<'line' | 'facebook' | null>(null);
  const [testResult, setTestResult] = useState<{ channel: string; ok: boolean; message: string } | null>(null);
  const [copiedWebhook, setCopiedWebhook] = useState<string | null>(null);

  const pick = (th: string, en: string, no: string, zh: string) =>
    uiLang === 'th' ? th : uiLang === 'zh' ? zh : uiLang === 'no' ? no : en;

  const updateAiChat = (patch: Partial<SiteSettings['aiChat']>) => {
    setDraftSettings((prev) => ({
      ...prev,
      aiChat: { ...(prev.aiChat || DEFAULT_SITE_AI_CHAT), ...patch },
    }));
  };

  const updateChannels = (patch: Partial<SiteSettings['channels']>) => {
    setDraftSettings((prev) => ({
      ...prev,
      channels: { ...(prev.channels || DEFAULT_SITE_CHANNELS), ...patch },
    }));
  };

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://kf-bangkok.sorachetkevin.workers.dev';
  const lineWebhookUrl = `${origin}/api/webhooks/line`;
  const fbWebhookUrl = `${origin}/api/webhooks/facebook`;

  const copyText = (key: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedWebhook(key);
    setTimeout(() => setCopiedWebhook(null), 2000);
  };

  const handleTestChannel = async (channel: 'line' | 'facebook') => {
    setTestingChannel(channel);
    setTestResult(null);
    try {
      const res = await fetch('/api/channels/test', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          channel,
          config: channels,
        }),
      });
      const data = await res.json();
      setTestResult({
        channel,
        ok: Boolean(res.ok && data.ok),
        message: data.message || (res.ok ? 'Connected!' : data.error || 'Connection check failed'),
      });
    } catch {
      setTestResult({
        channel,
        ok: false,
        message: 'Network error while testing channel',
      });
    } finally {
      setTestingChannel(null);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Banner */}
      <div className="bg-gradient-to-r from-[#133B63] via-[#1C538A] to-[#00958C] text-white rounded-3xl p-6 shadow-md">
        <div className="inline-flex items-center gap-1.5 bg-white/15 border border-white/20 text-[#FAA819] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
          <MessageCircle className="w-3.5 h-3.5" />
          <span>{pick('AI Mascot Chat + LINE OA + Facebook Page', 'AI Mascot Chat + LINE OA + Facebook Page', 'AI-chat + LINE OA + Facebook', 'AI 吉祥物聊天 + LINE OA + Facebook')}</span>
        </div>
        <h2 className="text-xl font-bold">
          {pick(
            'ตั้งค่ามาสคอต AI แชตมุมขวาล่าง และเชื่อมต่อ LINE OA / Facebook Page',
            'Configure Floating AI Mascot Chat & Connect LINE OA / Facebook Page',
            'Konfigurer AI-maskotchat og koble til LINE OA / Facebook',
            '配置右下角 AI 吉祥物聊天，并对接 LINE OA 与 Facebook 主页'
          )}
        </h2>
        <p className="text-xs sm:text-sm text-sky-100 mt-1">
          {pick(
            'ผู้ปกครองสามารถแชตกับน้อง Wilhelm AI ได้ทันทีที่มุมขวาล่าง และกดเชื่อมต่อเข้า LINE OA หรือ Facebook Messenger ของโรงเรียนได้ในคลิกเดียว',
            'Parents can chat with the floating Wilhelm AI Mascot at the bottom-right corner and jump straight into LINE OA or Facebook Messenger in one click.',
            'Foreldre kan chatte med Wilhelm AI nederst til høyre eller gå rett til LINE OA og Facebook Messenger.',
            '家长可在右下角与 Wilhelm AI 吉祥物实时对话，并一键跳转至学校 LINE OA 或 Facebook Messenger。'
          )}
        </p>
      </div>

      {/* 1. AI Floating Mascot Chat Settings */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <img
              src={aiChat.mascotAvatar || '/images/mascot-wilhelm.webp'}
              alt="Mascot"
              className="w-10 h-10 rounded-full object-contain border-2 border-[#FAA819] bg-sky-50 p-0.5"
            />
            <div>
              <h3 className="font-bold text-[#1C538A] text-base">
                {pick('AI Floating Mascot Chat (มุมขวาล่าง)', 'AI Floating Mascot Chat (Bottom-Right)', 'AI-maskotchat (nederst til høyre)', '右下角 AI 吉祥物悬浮聊天')}
              </h3>
              <p className="text-xs text-slate-500">
                {pick('ตอบคำถาม 4 ภาษาอัตโนมัติพร้อมปุ่มลัด LINE OA และ Facebook', '4-language AI assistant with quick LINE OA & Facebook handoff', '4-språks AI-assistent med LINE OA og Facebook', '4 语言自动问答，支持一键转接 LINE OA 与 Facebook')}
              </p>
            </div>
          </div>
          <label className="inline-flex items-center gap-2 text-xs font-bold text-[#1C538A] cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(aiChat.enabled)}
              onChange={(e) => updateAiChat({ enabled: e.target.checked })}
              className="w-5 h-5 accent-[#00958C]"
            />
            <span>{aiChat.enabled ? 'ON' : 'OFF'}</span>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Mascot Name</label>
            <input
              type="text"
              value={aiChat.mascotName}
              onChange={(e) => updateAiChat({ mascotName: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Mascot Avatar</label>
            <select
              value={aiChat.mascotAvatar}
              onChange={(e) => updateAiChat({ mascotAvatar: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm bg-white"
            >
              <option value="/images/mascot-wilhelm.webp">Wilhelm Giraffe (/images/mascot-wilhelm.webp)</option>
              <option value="/images/mascot-wilma.webp">Wilma Giraffe (/images/mascot-wilma.webp)</option>
              <option value="/images/mascot-sun.png">Nordic Sun Mascot (/images/mascot-sun.png)</option>
              <option value="/images/mascot-enrolment.png">Enrolment Mascot (/images/mascot-enrolment.png)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {(['en', 'zh', 'th', 'no'] as const).map((code) => (
            <div key={code}>
              <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                Welcome Message ({code.toUpperCase()})
              </label>
              <textarea
                rows={2}
                value={aiChat.welcomeMessage?.[code] || ''}
                onChange={(e) =>
                  updateAiChat({
                    welcomeMessage: { ...aiChat.welcomeMessage, [code]: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 2. LINE OA & 3. Facebook Page Integration Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* LINE Official Account */}
        <div className="bg-white rounded-2xl p-6 border border-emerald-200 shadow-2xs space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-[#06C755] text-white flex items-center justify-center font-extrabold text-xs shadow-xs">
                LINE
              </div>
              <div>
                <h3 className="font-bold text-[#1C538A] text-sm">LINE Official Account (LINE OA)</h3>
                <p className="text-[11px] text-slate-500">Add Friend Link + Messaging API Webhook</p>
              </div>
            </div>
            <label className="inline-flex items-center gap-1.5 text-xs font-bold text-[#06C755] cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(channels.lineOaEnabled)}
                onChange={(e) => updateChannels({ lineOaEnabled: e.target.checked })}
                className="w-4 h-4 accent-[#06C755]"
              />
              <span>{channels.lineOaEnabled ? 'Active' : 'Off'}</span>
            </label>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">LINE OA ID</label>
              <input
                type="text"
                value={channels.lineOaId}
                onChange={(e) => updateChannels({ lineOaId: e.target.value })}
                placeholder="@KFBangkok"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">LINE OA Add-Friend URL</label>
              <input
                type="url"
                value={channels.lineOaUrl}
                onChange={(e) => updateChannels({ lineOaUrl: e.target.value })}
                placeholder="https://line.me/R/ti/p/@KFBangkok"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                Channel Access Token (Optional — for Messaging API)
              </label>
              <input
                type="password"
                value={channels.lineChannelAccessToken}
                onChange={(e) => updateChannels({ lineChannelAccessToken: e.target.value })}
                placeholder="Paste LINE Messaging API Channel Access Token"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
            </div>
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(channels.lineNotifyOnInquiry)}
                onChange={(e) => updateChannels({ lineNotifyOnInquiry: e.target.checked })}
                className="w-4 h-4 accent-[#06C755]"
              />
              <span>
                {pick(
                  'แจ้งเตือนเข้า LINE OA อัตโนมัติเมื่อมีผู้ปกครองนัดเยี่ยมชม',
                  'Notify LINE OA automatically on new campus visit inquiry',
                  'Varsle LINE OA ved nye skolebesøk-forespørsler',
                  '有新校园参观预约时自动通知 LINE OA'
                )}
              </span>
            </label>

            {/* LINE Webhook URL */}
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                LINE Developers Webhook Endpoint
              </div>
              <div className="flex items-center justify-between gap-2">
                <code className="text-[11px] text-[#1C538A] truncate">{lineWebhookUrl}</code>
                <button
                  type="button"
                  onClick={() => copyText('line', lineWebhookUrl)}
                  className="shrink-0 inline-flex items-center gap-1 text-[11px] font-bold text-[#06C755] hover:underline cursor-pointer"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copiedWebhook === 'line' ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                disabled={testingChannel === 'line'}
                onClick={() => handleTestChannel('line')}
                className="inline-flex items-center gap-1.5 bg-[#06C755] hover:bg-[#05b04b] text-white text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer disabled:opacity-60"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>{testingChannel === 'line' ? 'Testing...' : 'Test LINE OA Connection'}</span>
              </button>
              {channels.lineOaUrl && (
                <a
                  href={channels.lineOaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#1C538A] hover:underline"
                >
                  <span>Open LINE</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Facebook Page & Messenger */}
        <div className="bg-white rounded-2xl p-6 border border-blue-200 shadow-2xs space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-[#1877F2] text-white flex items-center justify-center font-extrabold text-sm shadow-xs">
                f
              </div>
              <div>
                <h3 className="font-bold text-[#1C538A] text-sm">Facebook Page & Messenger</h3>
                <p className="text-[11px] text-slate-500">Page Link + Messenger Handoff + Meta Webhook</p>
              </div>
            </div>
            <label className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1877F2] cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(channels.facebookEnabled)}
                onChange={(e) => updateChannels({ facebookEnabled: e.target.checked })}
                className="w-4 h-4 accent-[#1877F2]"
              />
              <span>{channels.facebookEnabled ? 'Active' : 'Off'}</span>
            </label>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Facebook Page Name</label>
                <input
                  type="text"
                  value={channels.facebookPageName}
                  onChange={(e) => updateChannels({ facebookPageName: e.target.value })}
                  placeholder="KF Bangkok International School"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Page ID / Handle</label>
                <input
                  type="text"
                  value={channels.facebookPageId}
                  onChange={(e) => updateChannels({ facebookPageId: e.target.value })}
                  placeholder="kfbangkok"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Facebook Page URL</label>
              <input
                type="url"
                value={channels.facebookPageUrl}
                onChange={(e) => updateChannels({ facebookPageUrl: e.target.value })}
                placeholder="https://www.facebook.com/kfbangkok"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Facebook Messenger URL (m.me)</label>
              <input
                type="url"
                value={channels.facebookMessengerUrl}
                onChange={(e) => updateChannels({ facebookMessengerUrl: e.target.value })}
                placeholder="https://m.me/kfbangkok"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Meta Webhook Verify Token</label>
              <input
                type="text"
                value={channels.facebookVerifyToken}
                onChange={(e) => updateChannels({ facebookVerifyToken: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-mono"
              />
            </div>

            {/* Facebook Webhook URL */}
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Meta / Facebook Messenger Webhook Endpoint
              </div>
              <div className="flex items-center justify-between gap-2">
                <code className="text-[11px] text-[#1C538A] truncate">{fbWebhookUrl}</code>
                <button
                  type="button"
                  onClick={() => copyText('fb', fbWebhookUrl)}
                  className="shrink-0 inline-flex items-center gap-1 text-[11px] font-bold text-[#1877F2] hover:underline cursor-pointer"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copiedWebhook === 'fb' ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                disabled={testingChannel === 'facebook'}
                onClick={() => handleTestChannel('facebook')}
                className="inline-flex items-center gap-1.5 bg-[#1877F2] hover:bg-[#1465d1] text-white text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer disabled:opacity-60"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>{testingChannel === 'facebook' ? 'Testing...' : 'Test Facebook Page'}</span>
              </button>
              {channels.facebookPageUrl && (
                <a
                  href={channels.facebookPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#1C538A] hover:underline"
                >
                  <span>Open Page</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Live Channel Test Output */}
      {testResult && (
        <div
          className={`rounded-2xl px-4 py-3 text-xs font-bold border flex items-center gap-2 ${
            testResult.ok
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-amber-50 border-amber-200 text-amber-800'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>
            [{testResult.channel.toUpperCase()}] {testResult.message}
          </span>
        </div>
      )}

      {/* Save Button */}
      <div>
        <button
          type="button"
          onClick={onSave}
          className="inline-flex items-center gap-2 bg-[#00958C] hover:bg-[#007a73] text-white font-bold text-sm px-6 py-3 rounded-xl shadow-sm cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>
            {pick(
              'บันทึกการตั้งค่า AI Chat, LINE OA และ Facebook Page',
              'Save AI Chat, LINE OA & Facebook Settings',
              'Lagre AI-chat, LINE OA og Facebook',
              '保存 AI 聊天、LINE OA 与 Facebook 设置'
            )}
          </span>
        </button>
      </div>
    </div>
  );
};
