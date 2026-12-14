import React, { useCallback, useEffect, useState } from 'react';
import {
  Bot,
  CheckCircle2,
  Download,
  KeyRound,
  LayoutGrid,
  Plus,
  Save,
  Send,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';

export interface FlexTemplateItem {
  id: string;
  name: string;
  altText: string;
  flexJson: Record<string, unknown>;
  createdAt: string;
}

export interface KeywordRuleItem {
  id: string;
  name?: string;
  keyword?: string;
  keywords?: string[];
  reply: string;
}

export interface AiKeyItem {
  id: string;
  provider: string;
  label: string;
  baseUrl: string;
  apiKey: string;
  createdAt: string;
}

export interface AiBotItem {
  id: string;
  name: string;
  apiKeyId: string;
  model: string;
  systemPrompt: string;
  enabled: boolean;
  createdAt: string;
}

interface RichMenuZone {
  id: string;
  label: string;
  actionType: 'message' | 'uri';
  value: string;
}

const DEFAULT_RICH_ZONES: RichMenuZone[] = [
  { id: 'A', label: 'หลักสูตร LK20', actionType: 'message', value: 'หลักสูตร' },
  { id: 'B', label: 'นัดเยี่ยมชมโรงเรียน', actionType: 'message', value: 'นัดเยี่ยมชม' },
  { id: 'C', label: 'ค่าเล่าเรียน', actionType: 'message', value: 'ค่าเทอม' },
  { id: 'D', label: 'เว็บไซต์ KF Bangkok', actionType: 'uri', value: 'https://kf-bangkok.sorachetkevin.workers.dev/' },
  { id: 'E', label: 'แผนที่โรงเรียน', actionType: 'uri', value: 'https://www.google.com/maps/search/?api=1&query=77+Ramindra+51+Alley+Bangkok' },
  { id: 'F', label: 'ติดต่อแอดมิน', actionType: 'message', value: 'ติดต่อแอดมิน' },
];

/* ============================================================
   1. BROADCAST TAB (Screenshot 1)
   ============================================================ */
export const LineBroadcastTab: React.FC<{
  token: string | null;
  flexTemplates: FlexTemplateItem[];
  showToast: (msg: string) => void;
}> = ({ token, flexTemplates, showToast }) => {
  const [sourceMode, setSourceMode] = useState<'new' | 'template'>('new');
  const [messageType, setMessageType] = useState<'text' | 'image' | 'flex'>('text');
  const [text, setText] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [altText, setAltText] = useState('ประกาศจาก KF Bangkok');
  const [flexJsonText, setFlexJsonText] = useState('');
  const [selectedTplId, setSelectedTplId] = useState('');
  const [sending, setSending] = useState(false);
  const [resultMsg, setResultMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const sendBroadcast = async (testOnly: boolean) => {
    if (!token) return;
    setSending(true);
    setResultMsg(null);
    try {
      let payload: Record<string, unknown> = { testOnly };
      if (sourceMode === 'template') {
        const tpl = flexTemplates.find((t) => t.id === selectedTplId);
        if (!tpl) {
          setResultMsg({ ok: false, text: 'กรุณาเลือกเทมเพลต Flex ที่บันทึกไว้ก่อน' });
          setSending(false);
          return;
        }
        payload = { testOnly, messageType: 'flex', altText: tpl.altText, flexJson: tpl.flexJson };
      } else {
        payload = { testOnly, messageType, text, imageUrl, altText, flexJson: flexJsonText };
      }
      const res = await fetch('/api/line-oa/broadcast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      });
      const d = await res.json();
      if (res.ok && d.ok) {
        setResultMsg({ ok: true, text: d.message });
        showToast(d.message);
      } else {
        setResultMsg({ ok: false, text: d.error || 'ส่งบรอดแคสต์ไม่สำเร็จ' });
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-5 max-w-4xl">
      <div>
        <h3 className="text-lg font-bold text-slate-900">บรอดแคสต์ข้อความ LINE OA (Broadcast)</h3>
        <p className="text-xs text-slate-500 mt-0.5">
          ส่งข้อความประกาศ โปรโมชัน รูปภาพ ปุ่มตอบด่วน หรือการ์ด Flex Message ถึงเพื่อนทุกคนใน LINE OA พร้อมปุ่มส่งทดสอบก่อนส่งจริง
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSourceMode('new')}
          className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
            sourceMode === 'new'
              ? 'bg-[#C85A17] text-white shadow-xs'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          พิมพ์ข้อความใหม่
        </button>
        <button
          type="button"
          onClick={() => setSourceMode('template')}
          className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
            sourceMode === 'template'
              ? 'bg-[#C85A17] text-white shadow-xs'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          เลือกจากเทมเพลต / Flex ที่บันทึกไว้ ({flexTemplates.length})
        </button>
      </div>

      {sourceMode === 'new' ? (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">ประเภทข้อความ</label>
            <select
              value={messageType}
              onChange={(e) => setMessageType(e.target.value as 'text' | 'image' | 'flex')}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm"
            >
              <option value="text">ข้อความ (Text)</option>
              <option value="image">รูปภาพ (Image HTTPS)</option>
              <option value="flex">การ์ด Flex Message (JSON)</option>
            </select>
          </div>

          {messageType === 'text' && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">ข้อความที่จะบรอดแคสต์</label>
              <textarea
                rows={5}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="พิมพ์ประกาศรับสมัคร งาน Open House หรือข่าวสารถึงเพื่อน LINE OA..."
                className="w-full rounded-xl border border-slate-200 p-3.5 text-sm"
              />
            </div>
          )}

          {messageType === 'image' && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">URL รูปภาพ (ต้องเป็น HTTPS)</label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://..."
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
          )}

          {messageType === 'flex' && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">ข้อความแจ้งเตือน (Alt Text)</label>
                <input
                  type="text"
                  value={altText}
                  onChange={(e) => setAltText(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Flex Bubble / Carousel JSON</label>
                <textarea
                  rows={6}
                  value={flexJsonText}
                  onChange={(e) => setFlexJsonText(e.target.value)}
                  placeholder='{"type":"bubble","body":{...}}'
                  className="w-full rounded-xl border border-slate-200 p-3 font-mono text-xs"
                />
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-2">
          {flexTemplates.length === 0 ? (
            <p className="text-xs text-slate-500 bg-slate-50 rounded-xl p-4">
              ยังไม่มีเทมเพลต Flex ที่บันทึกไว้ — สร้างการ์ดในแท็บ <strong>Flex Message Studio</strong> แล้วกดบันทึกได้เลยครับ
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {flexTemplates.map((tpl) => (
                <label
                  key={tpl.id}
                  className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer ${
                    selectedTplId === tpl.id
                      ? 'border-[#C85A17] bg-[#FEF4E5]/50'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="flexTpl"
                    checked={selectedTplId === tpl.id}
                    onChange={() => setSelectedTplId(tpl.id)}
                    className="mt-1 accent-[#C85A17]"
                  />
                  <div>
                    <div className="text-sm font-bold text-slate-900">{tpl.name}</div>
                    <div className="text-xs text-slate-500">{tpl.altText}</div>
                  </div>
                </label>
              ))}
            </div>
          )}
        </div>
      )}

      {resultMsg && (
        <div
          className={`rounded-xl px-4 py-3 text-xs font-bold border ${
            resultMsg.ok
              ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
              : 'bg-rose-50 border-rose-200 text-rose-700'
          }`}
        >
          {resultMsg.text}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="button"
          disabled={sending}
          onClick={() => sendBroadcast(true)}
          className="inline-flex items-center gap-2 border border-slate-300 hover:bg-slate-50 text-slate-800 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl cursor-pointer disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
          <span>ส่งทดสอบถึงผู้รับแจ้งเตือน</span>
        </button>
        <button
          type="button"
          disabled={sending}
          onClick={() => sendBroadcast(false)}
          className="inline-flex items-center gap-2 bg-[#C85A17] hover:bg-[#a84910] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-xs cursor-pointer disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
          <span>{sending ? 'กำลังส่ง...' : 'ส่งบรอดแคสต์ถึงเพื่อนทุกคน'}</span>
        </button>
      </div>
    </div>
  );
};

/* ============================================================
   2. KEYWORD AUTO-REPLY TAB (Screenshot 3)
   ============================================================ */
export const LineKeywordsTab: React.FC<{
  rules: KeywordRuleItem[];
  onSaveRules: (next: KeywordRuleItem[]) => Promise<void>;
}> = ({ rules, onSaveRules }) => {
  const [ruleName, setRuleName] = useState('');
  const [kwInput, setKwInput] = useState('');
  const [keywords, setKeywords] = useState<string[]>(['ค่าเทอม', 'หลักสูตร']);
  const [replyText, setReplyText] = useState('');

  const addTag = () => {
    const t = kwInput.trim();
    if (!t || keywords.includes(t)) {
      setKwInput('');
      return;
    }
    setKeywords((prev) => [...prev, t]);
    setKwInput('');
  };

  const handleAddRule = async () => {
    if (keywords.length === 0 || !replyText.trim()) return;
    const newRule: KeywordRuleItem = {
      id: `kw-${Date.now()}`,
      name: ruleName.trim() || `กฎตอบกลับ (${keywords[0]})`,
      keyword: keywords[0],
      keywords,
      reply: replyText.trim(),
    };
    await onSaveRules([newRule, ...rules]);
    setRuleName('');
    setKeywords([]);
    setReplyText('');
  };

  return (
    <div className="space-y-5 max-w-4xl">
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            สร้างข้อความตอบกลับอัตโนมัติ (Keyword Auto-Reply)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            เมื่อเพื่อน LINE พิมพ์คำที่ตรงกับคีย์เวิร์ด ระบบจะตอบกลับทันทีฟรีผ่าน Reply API (ไม่นับโควตาข้อความส่งออก)
          </p>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">ชื่อกฎตอบกลับ</label>
          <input
            type="text"
            value={ruleName}
            onChange={(e) => setRuleName(e.target.value)}
            placeholder="เช่น ตอบเรื่องค่าเทอมและหลักสูตร LK20"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">คีย์เวิร์ดที่ลูกค้าพิมพ์</label>
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 bg-white">
            {keywords.map((kw) => (
              <span
                key={kw}
                className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 text-xs font-semibold px-2.5 py-1 rounded-lg"
              >
                <span>{kw}</span>
                <button
                  type="button"
                  onClick={() => setKeywords((prev) => prev.filter((k) => k !== kw))}
                  className="hover:text-rose-600 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            <input
              type="text"
              value={kwInput}
              onChange={(e) => setKwInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addTag();
                }
              }}
              placeholder="พิมพ์คำแล้วกด Enter..."
              className="flex-1 min-w-[140px] text-xs outline-none py-1"
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-1">พิมพ์แล้วกด Enter เพื่อเพิ่มหลายคำในกฎเดียว</p>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">ข้อความตอบกลับอัตโนมัติ</label>
          <textarea
            rows={4}
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="สวัสดีคุณ {ชื่อลูกค้า} ขอบคุณที่สนใจ KF Bangkok..."
            className="w-full rounded-xl border border-slate-200 p-3.5 text-sm"
          />
          <p className="text-[11px] text-slate-400 mt-1">รองรับตัวแปร {'{ชื่อลูกค้า}'} (ระบบจะแทนที่ด้วยชื่อ LINE จริงอัตโนมัติ)</p>
        </div>

        <button
          type="button"
          onClick={handleAddRule}
          disabled={keywords.length === 0 || !replyText.trim()}
          className="inline-flex items-center gap-2 bg-[#C85A17] hover:bg-[#a84910] disabled:opacity-40 text-white font-bold text-sm px-5 py-2.5 rounded-xl cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>เพิ่มกฎตอบกลับอัตโนมัติ</span>
        </button>
      </div>

      {/* Saved Rules List */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-3">
        <h4 className="text-sm font-bold text-slate-900">รายการข้อความตอบกลับของ LINE OA ({rules.length})</h4>
        {rules.length === 0 ? (
          <p className="text-xs text-slate-400">ยังไม่มีกฎตอบกลับอัตโนมัติ สร้างจากฟอร์มด้านบนได้เลย</p>
        ) : (
          <div className="space-y-2.5">
            {rules.map((r) => {
              const tags = Array.isArray(r.keywords) ? r.keywords : r.keyword ? [r.keyword] : [];
              return (
                <div
                  key={r.id}
                  className="rounded-xl border border-slate-200 p-3.5 flex items-start justify-between gap-3"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="text-xs font-bold text-[#1C538A]">{r.name || tags[0]}</div>
                    <div className="flex flex-wrap gap-1">
                      {tags.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-bold bg-[#E5F5FA] text-[#1C538A] px-2 py-0.5 rounded-md"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-slate-600 whitespace-pre-wrap">{r.reply}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSaveRules(rules.filter((x) => x.id !== r.id))}
                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================
   3. LINE FLEX MESSAGE STUDIO TAB (Screenshot 6)
   ============================================================ */
export const LineFlexStudioTab: React.FC<{
  token: string | null;
  templates: FlexTemplateItem[];
  onReload: () => Promise<void>;
  showToast: (msg: string) => void;
}> = ({ token, templates, onReload, showToast }) => {
  const [mode, setMode] = useState<'simple' | 'json'>('simple');
  const [tplName, setTplName] = useState('การ์ดรับสมัครเรียน KF Bangkok 2025/2026');
  const [altText, setAltText] = useState('เปิดรับสมัครนักเรียนใหม่ KF Bangkok');
  const [badge, setBadge] = useState('เปิดรับสมัครแล้ว');
  const [accentColor, setAccentColor] = useState('#06C755');
  const [heroUrl, setHeroUrl] = useState('https://kf-bangkok.sorachetkevin.workers.dev/images/hero-kids.png');
  const [heading, setHeading] = useState('KF Bangkok International School');
  const [highlight, setHighlight] = useState('หลักสูตรนอร์เวย์ LK20 + ICDP (อายุ 1–12 ปี)');
  const [desc, setDesc] = useState('อาหารออร์แกนิก 3 มื้อ ห้องเรียนปลอด PM2.5 นัดเยี่ยมชมโรงเรียนแบบส่วนตัวได้ทุกวันจันทร์–ศุกร์');
  const [ctaLabel, setCtaLabel] = useState('นัดเยี่ยมชมโรงเรียน');
  const [ctaUrl, setCtaUrl] = useState('https://kf-bangkok.sorachetkevin.workers.dev/#contact');
  const [secondaryLabel, setSecondaryLabel] = useState('สอบถามแอดมิน');
  const [rawJson, setRawJson] = useState('');

  const buildFlexJson = () => ({
    type: 'bubble',
    ...(heroUrl.trim()
      ? {
          hero: {
            type: 'image',
            url: heroUrl.trim(),
            size: 'full',
            aspectRatio: '20:13',
            aspectMode: 'cover',
          },
        }
      : {}),
    body: {
      type: 'box',
      layout: 'vertical',
      spacing: 'sm',
      contents: [
        ...(badge.trim()
          ? [{ type: 'text', text: badge.trim(), weight: 'bold', color: accentColor, size: 'xs' }]
          : []),
        { type: 'text', text: heading.trim() || 'KF Bangkok', weight: 'bold', size: 'lg', wrap: true },
        ...(highlight.trim()
          ? [{ type: 'text', text: highlight.trim(), weight: 'bold', color: accentColor, size: 'sm', wrap: true }]
          : []),
        ...(desc.trim()
          ? [{ type: 'text', text: desc.trim(), size: 'xs', color: '#64748B', wrap: true }]
          : []),
      ],
    },
    footer: {
      type: 'box',
      layout: 'vertical',
      spacing: 'sm',
      contents: [
        {
          type: 'button',
          style: 'primary',
          color: accentColor,
          action: {
            type: 'uri',
            label: ctaLabel.trim() || 'ดูรายละเอียด',
            uri: ctaUrl.trim() || 'https://kf-bangkok.sorachetkevin.workers.dev/',
          },
        },
        ...(secondaryLabel.trim()
          ? [
              {
                type: 'button',
                style: 'secondary',
                action: { type: 'message', label: secondaryLabel.trim(), text: secondaryLabel.trim() },
              },
            ]
          : []),
      ],
    },
  });

  const applyPreset = (preset: 'enrol' | 'lk20' | 'visit' | 'contact') => {
    if (preset === 'enrol') {
      setTplName('การ์ดรับสมัครเรียน KF Bangkok');
      setBadge('เปิดรับสมัคร 2025/2026');
      setAccentColor('#06C755');
      setHeading('เปิดรับสมัครเด็กอายุ 1–12 ปี');
      setHighlight('Barnehage & Barneskole (LK20)');
      setDesc('หลักสูตรนอร์เวย์ + อาหารออร์แกนิก 3 มื้อ + ห้องเรียนฟอกอากาศ PM2.5');
      setCtaLabel('นัดเยี่ยมชมโรงเรียน');
    } else if (preset === 'lk20') {
      setTplName('การ์ดแนะนำหลักสูตรนอร์เวย์ LK20');
      setBadge('Norwegian Curriculum');
      setAccentColor('#1C538A');
      setHeading('หลักสูตรนอร์เวย์ LK20 + ICDP');
      setHighlight('8 วิชาหลัก เรียนรู้ผ่านการลงมือทำ');
      setDesc('เน้นความรัก ความปลอดภัย และพัฒนาการรอบด้านจากนอร์เวย์สู่กรุงเทพฯ');
      setCtaLabel('อ่านรายละเอียดหลักสูตร');
    } else if (preset === 'visit') {
      setTplName('การ์ดยืนยันนัดเยี่ยมชมโรงเรียน');
      setBadge('Campus Tour');
      setAccentColor('#FAA819');
      setHeading('ยินดีต้อนรับสู่ KF Bangkok');
      setHighlight('จันทร์–ศุกร์ 09:00–15:00 น.');
      setDesc('77 ซอยรามอินทรา 51 แขวงท่าแร้ง เขตบางเขน กรุงเทพฯ โทร +66 97 345 2525');
      setCtaLabel('เปิดแผนที่ Google Maps');
    } else {
      setTplName('การ์ดติดต่อโรงเรียน & เวลาเปิด');
      setBadge('Contact KF Bangkok');
      setAccentColor('#00958C');
      setHeading('ติดต่อทีมรับสมัคร KF Bangkok');
      setHighlight('โทร +66 97 345 2525');
      setDesc('เปิดทำการ จันทร์–ศุกร์ 08:00–17:00 น. | Email: KFBangkok@nexusfellowship.com');
      setCtaLabel('เข้าชมเว็บไซต์');
    }
  };

  const handleSaveFlex = async () => {
    if (!token) return;
    let flexJson: Record<string, unknown>;
    if (mode === 'json') {
      try {
        flexJson = JSON.parse(rawJson);
      } catch {
        showToast('รูปแบบ JSON ไม่ถูกต้อง');
        return;
      }
    } else {
      flexJson = buildFlexJson();
    }
    const res = await fetch('/api/line-oa/flex-templates', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ name: tplName, altText, flexJson }),
    });
    if (res.ok) {
      showToast('บันทึกเทมเพลต Flex Message เรียบร้อยแล้ว!');
      await onReload();
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-5">
      <div>
        <h3 className="text-lg font-bold text-slate-900">LINE Flex Message Studio</h3>
        <p className="text-xs text-slate-500 mt-0.5">
          สร้างการ์ด Flex แบบเดี่ยว หรือวาง JSON จาก LINE Flex Simulator พร้อมพรีวิวสด บันทึกเป็นเทมเพลต และส่งบรอดแคสต์ได้ทันที
        </p>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode('simple')}
          className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
            mode === 'simple' ? 'bg-[#C85A17] text-white' : 'border border-slate-200 text-slate-700'
          }`}
        >
          สร้างแบบง่าย
        </button>
        <button
          type="button"
          onClick={() => {
            setRawJson(JSON.stringify(buildFlexJson(), null, 2));
            setMode('json');
          }}
          className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
            mode === 'json' ? 'bg-[#C85A17] text-white' : 'border border-slate-200 text-slate-700'
          }`}
        >
          แก้ไข JSON
        </button>
      </div>

      {/* Starter Presets */}
      <div>
        <div className="text-xs font-bold text-slate-700 mb-2">เทมเพลตสำเร็จรูป (คลิกเพื่อเริ่มเร็ว)</div>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'enrol' as const, label: '✨ การ์ดรับสมัคร & Open House' },
            { id: 'lk20' as const, label: '✨ การ์ดหลักสูตร LK20' },
            { id: 'visit' as const, label: '✨ การ์ดยืนยันนัดเยี่ยมชม' },
            { id: 'contact' as const, label: '✨ การ์ดติดต่อโรงเรียน & เวลาเปิด' },
          ].map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p.id)}
              className="text-xs font-semibold border border-slate-200 hover:border-[#FAA819] hover:bg-[#FEF4E5] px-3 py-1.5 rounded-xl cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Builder + Live LINE Mobile Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-3">
          {mode === 'simple' ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">ชื่อเทมเพลต Flex</label>
                  <input type="text" value={tplName} onChange={(e) => setTplName(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">ข้อความแจ้งเตือน (Alt Text)</label>
                  <input type="text" value={altText} onChange={(e) => setAltText(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">ป้ายกำกับด้านบน (Badge)</label>
                  <input type="text" value={badge} onChange={(e) => setBadge(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">สีหลักของปุ่มและป้าย</label>
                  <div className="flex items-center gap-2">
                    <input type="color" value={accentColor} onChange={(e) => setAccentColor(e.target.value)} className="w-10 h-9 rounded-lg border border-slate-200 cursor-pointer" />
                    <input type="text" value={accentColor} onChange={(e) => setAccentColor(e.target.value)} className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-mono" />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">URL รูปภาพด้านบน (HTTPS)</label>
                <input type="url" value={heroUrl} onChange={(e) => setHeroUrl(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">หัวข้อหลัก</label>
                  <input type="text" value={heading} onChange={(e) => setHeading(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">ข้อความไฮไลต์ / ราคา</label>
                  <input type="text" value={highlight} onChange={(e) => setHighlight(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">รายละเอียด</label>
                <textarea rows={2} value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">ข้อความปุ่มหลัก (CTA)</label>
                  <input type="text" value={ctaLabel} onChange={(e) => setCtaLabel(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">ลิงก์ปุ่มหลัก (HTTPS)</label>
                  <input type="url" value={ctaUrl} onChange={(e) => setCtaUrl(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">ข้อความปุ่มรอง (ส่งข้อความ)</label>
                <input type="text" value={secondaryLabel} onChange={(e) => setSecondaryLabel(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
              </div>
            </>
          ) : (
            <textarea
              rows={16}
              value={rawJson}
              onChange={(e) => setRawJson(e.target.value)}
              spellCheck={false}
              className="w-full rounded-xl border border-slate-200 bg-slate-950 text-emerald-300 font-mono text-xs p-3.5"
            />
          )}

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              onClick={handleSaveFlex}
              className="inline-flex items-center gap-2 bg-[#C85A17] hover:bg-[#a84910] text-white font-bold text-xs px-5 py-2.5 rounded-xl cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>บันทึกเป็นเทมเพลต Flex</span>
            </button>
          </div>
        </div>

        {/* Live Mobile LINE Screen Preview */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="text-xs font-bold text-slate-700 mb-2">ตัวอย่างบนหน้าจอ LINE</div>
          <div className="w-full max-w-[300px] rounded-3xl bg-[#849EBF] p-4 shadow-inner">
            <div className="bg-white rounded-2xl overflow-hidden shadow-md">
              {heroUrl && (
                <img src={heroUrl} alt="Flex Hero" className="w-full h-36 object-cover bg-slate-100" />
              )}
              <div className="p-4 space-y-1.5">
                {badge && (
                  <div className="text-[11px] font-bold" style={{ color: accentColor }}>
                    {badge}
                  </div>
                )}
                <div className="font-bold text-sm text-slate-900 leading-snug">{heading}</div>
                {highlight && (
                  <div className="text-xs font-bold" style={{ color: accentColor }}>
                    {highlight}
                  </div>
                )}
                {desc && <p className="text-[11px] text-slate-500 leading-relaxed">{desc}</p>}
                <div className="pt-2 space-y-1.5">
                  <div
                    className="w-full text-center text-white text-xs font-bold py-2 rounded-lg"
                    style={{ backgroundColor: accentColor }}
                  >
                    {ctaLabel || 'ดูรายละเอียด'}
                  </div>
                  {secondaryLabel && (
                    <div className="w-full text-center bg-slate-100 text-slate-700 text-xs font-bold py-2 rounded-lg">
                      {secondaryLabel}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Saved Flex Templates */}
          {templates.length > 0 && (
            <div className="w-full mt-4 space-y-1.5">
              <div className="text-[11px] font-bold text-slate-500">เทมเพลตที่บันทึกไว้ ({templates.length})</div>
              {templates.map((t) => (
                <div key={t.id} className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs">
                  <span className="font-semibold text-slate-700 truncate">{t.name}</span>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!token) return;
                      await fetch(`/api/line-oa/flex-templates/${t.id}`, {
                        method: 'DELETE',
                        headers: { Authorization: `Bearer ${token}` },
                      });
                      await onReload();
                    }}
                    className="text-rose-500 hover:text-rose-700 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   4. RICH MENU EDITOR TAB (Screenshot 5 — Real LINE API)
   ============================================================ */
export const LineRichMenuTab: React.FC<{
  token: string | null;
  showToast: (msg: string) => void;
}> = ({ token, showToast }) => {
  const [name, setName] = useState('KF Bangkok Rich Menu');
  const [chatBarText, setChatBarText] = useState('เมนู KF Bangkok');
  const [zones, setZones] = useState<RichMenuZone[]>(DEFAULT_RICH_ZONES);
  const [selectedZoneId, setSelectedZoneId] = useState('A');
  const [imageDataUrl, setImageDataUrl] = useState('');
  const [publishedId, setPublishedId] = useState('');
  const [publishing, setPublishing] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    if (!token) return;
    fetch('/api/line-oa/richmenu', { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.richMenu) {
          if (d.richMenu.name) setName(d.richMenu.name);
          if (d.richMenu.chatBarText) setChatBarText(d.richMenu.chatBarText);
          if (Array.isArray(d.richMenu.zones)) setZones(d.richMenu.zones);
          if (d.richMenu.imageDataUrl) setImageDataUrl(d.richMenu.imageDataUrl);
          if (d.richMenu.richMenuId) setPublishedId(d.richMenu.richMenuId);
        }
      })
      .catch(() => {});
  }, [token]);

  const activeZone = zones.find((z) => z.id === selectedZoneId) || zones[0];

  const updateZone = (patch: Partial<RichMenuZone>) => {
    setZones((prev) => prev.map((z) => (z.id === activeZone.id ? { ...z, ...patch } : z)));
  };

  const downloadTemplatePng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 2500;
    canvas.height = 1686;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#1C538A';
    ctx.fillRect(0, 0, 2500, 1686);
    ctx.strokeStyle = '#FAA819';
    ctx.lineWidth = 8;
    const w = 2500 / 3;
    const h = 1686 / 2;
    zones.forEach((z, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      ctx.strokeRect(col * w + 10, row * h + 10, w - 20, h - 20);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 90px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(z.id, col * w + w / 2, row * h + h / 2 - 40);
      ctx.font = 'bold 54px sans-serif';
      ctx.fillStyle = '#E5F5FA';
      ctx.fillText(z.label || 'ยังไม่ตั้งชื่อ', col * w + w / 2, row * h + h / 2 + 60);
    });
    const link = document.createElement('a');
    link.download = 'kf-bangkok-richmenu-2500x1686.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handlePublishRealRichMenu = async () => {
    if (!token) return;
    setPublishing(true);
    setStatusMsg(null);
    try {
      const res = await fetch('/api/line-oa/richmenu/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ name, chatBarText, zones, imageDataUrl }),
      });
      const d = await res.json();
      if (res.ok && d.ok) {
        setPublishedId(d.richMenuId);
        setStatusMsg({ ok: true, text: d.message });
        showToast(d.message);
      } else {
        setStatusMsg({ ok: false, text: d.error || 'เผยแพร่ Rich Menu ไม่สำเร็จ' });
      }
    } finally {
      setPublishing(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Rich Menu (เมนูใต้แชท LINE OA)</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            เมนูปุ่มด้านล่างแชท LINE OA Layout 6 ช่อง (3×2 · 2500×1686px) — กดเผยแพร่เพื่ออัปโหลดขึ้น LINE OA จริงทันที
          </p>
          <span
            className={`inline-flex items-center gap-1.5 mt-2 text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
              publishedId ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-600'
            }`}
          >
            <LayoutGrid className="w-3 h-3" />
            <span>{publishedId ? `เผยแพร่แล้ว (${publishedId})` : 'ร่าง ยังไม่เผยแพร่ · Layout 6 ช่อง (3×2) · 2500×1686'}</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={publishing}
            onClick={handlePublishRealRichMenu}
            className="inline-flex items-center gap-2 bg-[#C85A17] hover:bg-[#a84910] disabled:opacity-50 text-white font-bold text-xs px-5 py-2.5 rounded-xl cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{publishing ? 'กำลังเผยแพร่ขึ้น LINE...' : 'เผยแพร่ Rich Menu ขึ้น LINE OA จริง'}</span>
          </button>
        </div>
      </div>

      {statusMsg && (
        <div
          className={`rounded-xl px-4 py-3 text-xs font-bold border ${
            statusMsg.ok
              ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
              : 'bg-rose-50 border-rose-200 text-rose-700'
          }`}
        >
          {statusMsg.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Visual 3x2 Interactive Grid */}
        <div className="lg:col-span-7 space-y-3">
          <div
            className="relative grid grid-cols-3 grid-rows-2 rounded-2xl overflow-hidden border-2 border-slate-300 aspect-[2500/1686] bg-[#3E3530]"
            style={imageDataUrl ? { backgroundImage: `url(${imageDataUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
          >
            {zones.map((z) => {
              const active = z.id === activeZone.id;
              return (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setSelectedZoneId(z.id)}
                  className={`flex flex-col items-center justify-center p-2 border border-rose-400/50 transition-all cursor-pointer ${
                    active
                      ? 'bg-[#B33A0B]/85 text-white ring-2 ring-inset ring-amber-300'
                      : imageDataUrl
                      ? 'bg-black/35 hover:bg-black/50 text-white'
                      : 'bg-[#3E3530]/90 hover:bg-[#4e433d] text-slate-100'
                  }`}
                >
                  <span className="text-xs font-extrabold">{z.id}</span>
                  <span className="text-xs sm:text-sm font-bold text-center mt-0.5 line-clamp-1">
                    {z.label || 'ยังไม่ตั้งชื่อ'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-bold px-4 py-2 rounded-xl cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              <span>อัปโหลดภาพพื้นหลัง (PNG/JPEG · 2500×1686)</span>
              <input
                type="file"
                accept="image/png,image/jpeg"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = () => setImageDataUrl(String(reader.result || ''));
                  reader.readAsDataURL(file);
                }}
              />
            </label>
            <button
              type="button"
              onClick={downloadTemplatePng}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C85A17] hover:underline cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>ดาวน์โหลดภาพแม่แบบ 2500×1686 (มีเส้นแบ่งพื้นที่)</span>
            </button>
          </div>
        </div>

        {/* Right: Zone Inspector */}
        <div className="lg:col-span-5 bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-4">
          <div className="text-sm font-bold text-slate-900">พื้นที่ {activeZone.id}</div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">ชื่อปุ่ม</label>
            <input
              type="text"
              value={activeZone.label}
              onChange={(e) => updateZone({ label: e.target.value })}
              placeholder="เช่น ดูหลักสูตร"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">เมื่อลูกค้ากดปุ่มนี้</label>
            <select
              value={activeZone.actionType}
              onChange={(e) => updateZone({ actionType: e.target.value as 'message' | 'uri' })}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              <option value="message">ส่งข้อความแทนลูกค้า</option>
              <option value="uri">เปิดลิงก์เว็บไซต์ (URL)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {activeZone.actionType === 'uri' ? 'URL ปลายทาง (HTTPS)' : 'ข้อความที่ส่ง (จับคู่กับ Keyword Auto-Reply)'}
            </label>
            <input
              type="text"
              value={activeZone.value}
              onChange={(e) => updateZone({ value: e.target.value })}
              placeholder={activeZone.actionType === 'uri' ? 'https://...' : 'เช่น นัดเยี่ยมชม'}
              className={`w-full rounded-xl border bg-white px-3 py-2 text-sm ${
                !activeZone.value.trim() ? 'border-rose-400' : 'border-slate-200'
              }`}
            />
            {!activeZone.value.trim() && (
              <p className="text-[11px] text-rose-600 font-semibold mt-1">× ยังไม่มีค่า ใส่ก่อนเผยแพร่</p>
            )}
          </div>
          <div className="pt-2 border-t border-slate-200 space-y-2">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-1">ข้อความแถบเมนูด้านล่าง (Chat Bar Text)</label>
              <input
                type="text"
                maxLength={14}
                value={chatBarText}
                onChange={(e) => setChatBarText(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   5. AI BOTS & MULTI-PROVIDER API KEYS TAB (Screenshots 2 & 4)
   ============================================================ */
export const LineAiBotsTab: React.FC<{
  token: string | null;
  showToast: (msg: string) => void;
}> = ({ token, showToast }) => {
  const [bots, setBots] = useState<AiBotItem[]>([]);
  const [keys, setKeys] = useState<AiKeyItem[]>([]);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [showBotModal, setShowBotModal] = useState(false);

  // Key form
  const [provider, setProvider] = useState('openai');
  const [keyLabel, setKeyLabel] = useState('');
  const [apiKeyVal, setApiKeyVal] = useState('');
  const [baseUrl, setBaseUrl] = useState('https://api.openai.com/v1');

  // Bot form
  const [botName, setBotName] = useState('KF Admissions AI Bot');
  const [botKeyId, setBotKeyId] = useState('');
  const [botModel, setBotModel] = useState('gpt-4o-mini');
  const [botPrompt, setBotPrompt] = useState(
    'คุณคือผู้ช่วย AI ของโรงเรียนนานาชาติ KF Bangkok (หลักสูตรนอร์เวย์ LK20 + ICDP, อายุ 1–12 ปี, อาหารออร์แกนิก 3 มื้อ, มาตรฐาน PM2.5 > 100) ตอบคำถามผู้ปกครองอย่างสุภาพและเชิญชวนนัดเยี่ยมชมโรงเรียน'
  );

  const loadAiData = useCallback(async () => {
    if (!token) return;
    const headers = { Authorization: `Bearer ${token}` };
    const [bRes, kRes] = await Promise.all([
      fetch('/api/line-oa/ai-bots', { headers }),
      fetch('/api/line-oa/ai-keys', { headers }),
    ]);
    if (bRes.ok) setBots((await bRes.json()).bots || []);
    if (kRes.ok) setKeys((await kRes.json()).keys || []);
  }, [token]);

  useEffect(() => {
    loadAiData();
  }, [loadAiData]);

  const handleSaveKey = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !apiKeyVal.trim()) return;
    const res = await fetch('/api/line-oa/ai-keys', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ provider, label: keyLabel || `${provider.toUpperCase()} Key`, apiKey: apiKeyVal.trim(), baseUrl }),
    });
    if (res.ok) {
      setApiKeyVal('');
      setKeyLabel('');
      setShowKeyModal(false);
      showToast('บันทึก API Key เรียบร้อยแล้ว!');
      await loadAiData();
    }
  };

  const handleCreateBot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !botName.trim()) return;
    const res = await fetch('/api/line-oa/ai-bots', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ name: botName, apiKeyId: botKeyId || keys[0]?.id || '', model: botModel, systemPrompt: botPrompt, enabled: true }),
    });
    if (res.ok) {
      setShowBotModal(false);
      showToast('สร้าง AI Bot เรียบร้อยแล้ว! บอทจะช่วยตอบข้อความ LINE OA อัตโนมัติ');
      await loadAiData();
    }
  };

  return (
    <div className="space-y-5 max-w-5xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#C85A17]" />
            <span>AI Bots (เชื่อมต่อ LLM จริงสำหรับตอบแชต LINE OA)</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            บอทตอบแชตผู้ปกครองใน LINE OA ด้วย AI ที่คุณเลือก (OpenAI, Grok, Gemini, Claude, DeepSeek/OpenRouter) เมื่อข้อความไม่ตรงกับกฎคีย์เวิร์ด
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowBotModal(true)}
          className="inline-flex items-center gap-1.5 bg-[#C85A17] hover:bg-[#a84910] text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>สร้างบอท</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Bots + API Keys */}
        <div className="lg:col-span-5 space-y-5">
          {/* Your Bots */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs space-y-3">
            <div className="text-sm font-bold text-slate-900">บอทของคุณ ({bots.length})</div>
            {bots.length === 0 ? (
              <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center space-y-3">
                <Bot className="w-8 h-8 mx-auto text-slate-400" />
                <div className="font-bold text-sm text-slate-800">ยังไม่มีบอท</div>
                <p className="text-xs text-slate-500">
                  สร้างบอทเพื่อตอบผู้ปกครองอัตโนมัติใน LINE OA ด้วย OpenAI, Gemini, Claude หรือ Grok
                </p>
                <button
                  type="button"
                  onClick={() => setShowBotModal(true)}
                  className="inline-flex items-center gap-1.5 bg-[#C85A17] hover:bg-[#a84910] text-white font-bold text-xs px-4 py-2 rounded-xl cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>สร้างบอทแรก</span>
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                {bots.map((b) => (
                  <div key={b.id} className="rounded-xl border border-slate-200 p-3.5 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-xs text-[#1C538A]">{b.name}</span>
                      <div className="flex items-center gap-1.5">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${b.enabled ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                          {b.enabled ? 'Active' : 'Paused'}
                        </span>
                        <button
                          type="button"
                          onClick={async () => {
                            if (!token) return;
                            await fetch(`/api/line-oa/ai-bots/${b.id}`, {
                              method: 'DELETE',
                              headers: { Authorization: `Bearer ${token}` },
                            });
                            await loadAiData();
                          }}
                          className="text-rose-500 hover:text-rose-700 p-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="text-[11px] font-mono text-slate-500">Model: {b.model}</div>
                    <p className="text-[11px] text-slate-600 line-clamp-2">{b.systemPrompt}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* API Keys Card */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <KeyRound className="w-4 h-4 text-[#C85A17]" />
                <span>API keys ({keys.length})</span>
              </div>
              <button
                type="button"
                onClick={() => setShowKeyModal(true)}
                className="inline-flex items-center gap-1 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold px-3 py-1.5 rounded-xl cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>เพิ่ม key</span>
              </button>
            </div>
            <p className="text-[11px] text-slate-400">
              เก็บแบบปลอดภัย ไม่แสดงกลับหลังบันทึก · รองรับ OpenAI, Grok, Google Gemini, Anthropic Claude และ OpenAI-compatible
            </p>
            {keys.length === 0 ? (
              <div className="text-xs text-slate-400">ยังไม่มี key</div>
            ) : (
              <div className="space-y-2">
                {keys.map((k) => (
                  <div key={k.id} className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs">
                    <div>
                      <div className="font-bold text-slate-800">{k.label} ({k.provider})</div>
                      <div className="text-[11px] font-mono text-slate-400">{k.apiKey}</div>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!token) return;
                        await fetch(`/api/line-oa/ai-keys/${k.id}`, {
                          method: 'DELETE',
                          headers: { Authorization: `Bearer ${token}` },
                        });
                        await loadAiData();
                      }}
                      className="text-rose-500 hover:text-rose-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Quick Setup Info */}
        <div className="lg:col-span-7 bg-gradient-to-br from-[#F4FAFC] to-white rounded-2xl p-6 border border-sky-200 space-y-3">
          <h4 className="font-bold text-sm text-[#1C538A]">วิธีทำงานร่วมกับ LINE OA Webhook จริง</h4>
          <ol className="list-decimal list-inside space-y-2 text-xs text-slate-600 leading-relaxed">
            <li>กด <strong>+ เพิ่ม key</strong> เพื่อเชื่อมต่อ API Key ของค่าย AI ที่ต้องการ (OpenAI ChatGPT, xAI Grok, Google Gemini, Anthropic Claude, หรือ DeepSeek / OpenRouter / Typhoon)</li>
            <li>กด <strong>+ สร้างบอท</strong> เพื่อตั้งชื่อบอท เลือก Model และเขียน System Prompt ข้อมูลโรงเรียน KF Bangkok</li>
            <li>เมื่อผู้ปกครองส่งข้อความเข้า LINE OA จริง ระบบจะเช็ก <strong>Keyword Auto-Reply</strong> ก่อน หากไม่ตรงจะเรียก AI Bot ที่เปิดใช้งานเพื่อตอบกลับบน LINE ทันที</li>
          </ol>
        </div>
      </div>

      {/* Add API Key Modal (matching Screenshot 4) */}
      {showKeyModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4" onClick={() => setShowKeyModal(false)}>
          <form onSubmit={handleSaveKey} onClick={(e) => e.stopPropagation()} className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-slate-900">เพิ่ม API key</h3>
              <button type="button" onClick={() => setShowKeyModal(false)} className="p-1 rounded-full hover:bg-slate-100 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">ผู้ให้บริการ</label>
              <select
                value={provider}
                onChange={(e) => {
                  const p = e.target.value;
                  setProvider(p);
                  if (p === 'openai') setBaseUrl('https://api.openai.com/v1');
                  else if (p === 'grok') setBaseUrl('https://api.x.ai/v1');
                  else if (p === 'gemini' || p === 'claude') setBaseUrl('');
                }}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm bg-white"
              >
                <option value="openai">OpenAI (ChatGPT)</option>
                <option value="grok">xAI (Grok)</option>
                <option value="gemini">Google Gemini</option>
                <option value="claude">Anthropic Claude</option>
                <option value="openai-compatible">OpenAI-compatible (DeepSeek, OpenRouter, Typhoon, Mistral...)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">ชื่อเรียก (Label)</label>
              <input type="text" value={keyLabel} onChange={(e) => setKeyLabel(e.target.value)} placeholder="เช่น OpenAI Production" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">API key *</label>
              <input type="password" required value={apiKeyVal} onChange={(e) => setApiKeyVal(e.target.value)} placeholder="sk-..." className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Base URL (ไม่บังคับ)</label>
              <input type="text" value={baseUrl} onChange={(e) => setBaseUrl(e.target.value)} placeholder="https://api.openai.com/v1" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono" />
              <p className="text-[11px] text-slate-400 mt-1">สำหรับ API ที่เข้ากันได้กับ OpenAI เช่น DeepSeek, OpenRouter, Typhoon, Mistral</p>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setShowKeyModal(false)} className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer">
                ยกเลิก
              </button>
              <button type="submit" className="px-5 py-2 rounded-xl bg-[#C85A17] hover:bg-[#a84910] text-white text-xs font-bold cursor-pointer">
                ตรวจสอบและบันทึก
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Create Bot Modal */}
      {showBotModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4" onClick={() => setShowBotModal(false)}>
          <form onSubmit={handleCreateBot} onClick={(e) => e.stopPropagation()} className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-slate-900">สร้าง AI Bot ใหม่</h3>
              <button type="button" onClick={() => setShowBotModal(false)} className="p-1 rounded-full hover:bg-slate-100 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">ชื่อบอท</label>
                <input type="text" required value={botName} onChange={(e) => setBotName(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Model</label>
                <input type="text" value={botModel} onChange={(e) => setBotModel(e.target.value)} placeholder="gpt-4o-mini / gemini-2.5-flash" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">เลือก API Key</label>
              <select value={botKeyId} onChange={(e) => setBotKeyId(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white">
                <option value="">ใช้ Built-in KF Knowledge (ไม่ต้องใช้ Key)</option>
                {keys.map((k) => (
                  <option key={k.id} value={k.id}>{k.label} ({k.provider})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">System Prompt (บุคลิกและข้อมูลโรงเรียน)</label>
              <textarea rows={4} value={botPrompt} onChange={(e) => setBotPrompt(e.target.value)} className="w-full rounded-xl border border-slate-200 p-3 text-xs" />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setShowBotModal(false)} className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer">
                ยกเลิก
              </button>
              <button type="submit" className="px-5 py-2 rounded-xl bg-[#C85A17] hover:bg-[#a84910] text-white text-xs font-bold cursor-pointer">
                สร้างบอท
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
