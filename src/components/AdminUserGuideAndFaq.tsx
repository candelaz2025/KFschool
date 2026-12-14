import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  Compass,
  HelpCircle,
  Play,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { Language } from '../i18n/translations';

export type GuideTargetView =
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

interface AdminUserGuideAndFaqProps {
  uiLang: Language;
  onNavigate: (view: GuideTargetView) => void;
  onStartWalkthrough: () => void;
  onOpenOnboarding: () => void;
}

interface GuideChapter {
  tag: string;
  target: GuideTargetView;
  cta: string;
  title: string;
  items: string[];
}

interface FaqItem {
  id: string;
  category: 'lineoa' | 'inbox' | 'seo' | 'ai' | 'security';
  q: string;
  a: string;
}

export const AdminUserGuideAndFaq: React.FC<AdminUserGuideAndFaqProps> = ({
  uiLang,
  onNavigate,
  onStartWalkthrough,
  onOpenOnboarding,
}) => {
  const [faqQuery, setFaqQuery] = useState('');
  const [faqCategory, setFaqCategory] = useState<'all' | FaqItem['category']>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  const pick = (th: string, en: string, no: string, zh: string) =>
    uiLang === 'th' ? th : uiLang === 'zh' ? zh : uiLang === 'no' ? no : en;

  const chapters: GuideChapter[] = [
    {
      tag: pick('บทที่ 1 • Inbox Mail', 'Chapter 1 • Inbox Mail', 'Kapittel 1 • Innboks', '第 1 章 • 收件箱'),
      target: 'inbox',
      cta: pick('เปิด Inbox Mail →', 'Open Inbox Mail →', 'Åpne Innboks →', '打开收件箱 →'),
      title: pick(
        'กล่องจดหมายอัตโนมัติจากฟอร์มนัดเยี่ยมชม',
        'Automatic Admissions Inbox Mail & Quick Replies',
        'Automatisk innboks fra skolebesøk-skjema',
        '自动接收校园参观预约邮件与快捷回复'
      ),
      items: [
        pick(
          'ทุกครั้งที่ผู้ปกครองกรอกฟอร์ม "Book a Campus Tour / Inquiry" อีเมลจะเด้งเข้า Inbox Mail พร้อมเลข #ID ทันที',
          'Every "Book a Campus Tour / Inquiry" submission arrives in Inbox Mail automatically with a #ID.',
          'Alle innsendte skjemaer leveres automatisk med referansenummer (#ID).',
          '家长每次提交预约表单都会自动生成 #ID 并进入收件箱。'
        ),
        pick(
          'คัดกรอง Inbox / Unread / Starred / Archived, ติดดาว, เก็บถาวร และค้นหาได้ทันที',
          'Filter by Inbox, Unread, Starred, or Archived, and search any parent name or message.',
          'Filtrer etter Ulest, Stjernemerket eller Arkivert og søk raskt.',
          '支持按未读、星标、已归档筛选与全文搜索。'
        ),
        pick(
          'ตอบกลับด้วยเทมเพลต 4 ภาษาในคลิกเดียว ระบบจะซิงก์สถานะใน Inquiries เป็น contacted อัตโนมัติ',
          'Reply in 1 click using 4-language templates — automatically syncs inquiry status to contacted.',
          'Svar med 1 klikk via 4-språks maler som synkroniserer status automatisk.',
          '一键使用 4 语言模板回复，自动将预约状态更新为已联系。'
        ),
        pick(
          'กด Mail Settings เพื่อใส่ Resend API Key หากต้องการส่งอีเมลจริงเข้า Gmail/Outlook ของโรงเรียน',
          'Open Mail Settings to add a Resend API Key for real outbound email delivery.',
          'Legg til Resend API Key i Mail Settings for ekte e-postutsending.',
          '在邮件设置中填写 Resend API Key 即可同步发送真实邮件。'
        ),
      ],
    },
    {
      tag: pick('บทที่ 2 • LINE OA 7 ระบบจริง', 'Chapter 2 • 7-Tab LINE OA Suite', 'Kapittel 2 • LINE OA Suite', '第 2 章 • 7 合 1 LINE OA 套件'),
      target: 'lineoa',
      cta: pick('เปิด LINE OA Suite →', 'Open LINE OA Suite →', 'Åpne LINE OA →', '打开 LINE OA →'),
      title: pick(
        'จัดการ LINE OA ครบวงจร (Messaging API v2 จริง)',
        'Complete LINE OA Suite (Real Messaging API v2)',
        'Komplett LINE OA-administrasjon (ekte API)',
        '完整 LINE OA 真实 API 管理套件'
      ),
      items: [
        pick(
          'ตั้งค่า & เชื่อมต่อ: วาง Channel Access Token & Channel Secret จริงเพื่อดึงข้อมูลบอท ซิงก์ Webhook URL และดูโควตาจริง',
          'LINE OA Manager: Paste your real Channel Access Token & Secret to fetch bot info, auto-sync Webhook URL, and check live monthly quota.',
          'Koble til med ekte Channel Access Token og synkroniser Webhook automatisk.',
          '填入真实 Token 自动同步 Webhook URL 并读取月度配额。'
        ),
        pick(
          'แชตสด (Live Chat): รีเฟรชทุก 5 วินาที, ตอบ Push API จริง, ปุ่มให้ AI ร่างคำตอบ, แนบรูปภาพ และพิมพ์ / เลือกเทมเพลต',
          'Live Chat: 5s real-time polling, real LINE Push API replies, AI Draft Reply, image attachments, and / templates.',
          'Live Chat med 5 sek oppdatering, AI-utkast, bilder og / hurtigmaler.',
          '实时聊天每 5 秒自动刷新，支持 AI 草稿、图片及 / 快捷模板。'
        ),
        pick(
          'บรอดแคสต์ & คีย์เวิร์ด: ส่ง Text/Image/Flex พร้อมปุ่มส่งทดสอบ, กฎคีย์เวิร์ดหลายคำรองรับ {ชื่อลูกค้า} (ตอบฟรีไม่เสียโควตา)',
          'Broadcast & Auto-Reply: Broadcast Text/Image/Flex with test-push button; multi-keyword rules with {ชื่อลูกค้า} variable.',
          'Send kringkasting (Text/Image/Flex) og sett opp gratis nøkkelordsvar.',
          '支持文本/图片/Flex 群发与测试推送，以及多关键词自动回复。'
        ),
        pick(
          'Flex Studio, Rich Menu & AI Bots: พรีวิวการ์ด Flex สด, เผยแพร่ Rich Menu 6 ช่อง (2500×1686) ขึ้น LINE จริง และต่อ OpenAI/Gemini/Claude/Grok',
          'Flex Studio, Rich Menu & AI Bots: Live mobile Flex preview, publish 6-zone Rich Menu (2500×1686) live to LINE, and connect OpenAI/Gemini/Claude/Grok.',
          'Bygg Flex-kort, publiser 6-soners Rich Menu og koble til OpenAI/Gemini/Claude/Grok.',
          '实时预览 Flex 卡片、一键发布 6 格 Rich Menu 并接入多模型 AI 机器人。'
        ),
      ],
    },
    {
      tag: pick('บทที่ 3 • เนื้อหา 4 ภาษา & เปิด/ปิดภาษา', 'Chapter 3 • 4-Lang CMS & Toggles', 'Kapittel 3 • 4-språks CMS', '第 3 章 • 4 语言内容与开关'),
      target: 'content',
      cta: pick('เปิดหน้าแก้ไขเนื้อหา →', 'Open Content Editor →', 'Åpne redigering →', '打开内容编辑 →'),
      title: pick(
        'แก้ไขเนื้อหา 14 หมวด 4 ภาษา & เปิด/ปิดภาษาหน้าเว็บ',
        'Edit 14 Sections in 4 Languages & Toggle Display Languages',
        'Rediger 14 seksjoner og velg aktive språk',
        '4 语言 14 模块可视化编辑与前台语言开关'
      ),
      items: [
        pick(
          'เลือกภาษา (EN / 中文 / TH / NO) และหมวดที่ต้องการแก้ผ่านฟอร์ม Visual หรือ JSON แล้วกดบันทึกเพื่อเผยแพร่ทันที',
          'Pick EN / 中文 / TH / NO and any of the 14 sections in Visual Form or JSON mode, then click Save.',
          'Velg språk og seksjon i visuelt skjema eller JSON, og lagre umiddelbart.',
          '选择语言与模块，通过表单或 JSON 编辑后实时发布。'
        ),
        pick(
          'ไปที่ Settings & Effects → Website Display Languages เพื่อเปิด/ปิดภาษาที่แสดงในแถบเมนูหน้าเว็บจริง (ต้องเปิดอย่างน้อย 1 ภาษา)',
          'Go to Settings & Effects → Website Display Languages to toggle each language ON/OFF on the public Navbar.',
          'Slå språk PÅ/AV for toppmenyen under Innstillinger.',
          '前往“设置与特效”可随时开启或隐藏前台顶部栏显示的语言。'
        ),
      ],
    },
    {
      tag: pick('บทที่ 4 • Media & Icons Studio', 'Chapter 4 • Media & Icons Studio', 'Kapittel 4 • Bilder og ikoner', '第 4 章 • 媒体与图标工坊'),
      target: 'media',
      cta: pick('เปิด Media Studio →', 'Open Media Studio →', 'Åpne Media →', '打开媒体库 →'),
      title: pick(
        'เปลี่ยนรูปภาพและไอคอนได้ทุกจุดบนเว็บ (22 ตำแหน่ง)',
        'Customize All 22 Website Images & Icons',
        'Tilpass alle 22 bilder og ikoner på nettsiden',
        '自由替换全站 22 处图片与图标'
      ),
      items: [
        pick(
          'อัปโหลดไฟล์รูปจากเครื่อง (PNG/JPG/WEBP/SVG) หรือวาง URL เพื่อเปลี่ยนโลโก้ ภาพ Hero มาสคอต แผนที่ และไอคอนค่านิยมทั้ง 5',
          'Upload images directly or paste URLs for logos, Hero banner, Wilhelm & Wilma mascots, teachers, map, and Core Value icons.',
          'Last opp nye bilder eller lim inn URL for logoer, maskoter, kart og ikoner.',
          '支持本地上传或粘贴链接，替换 Logo、主图、吉祥物、地图及核心价值观图标。'
        ),
        pick(
          'มีปุ่ม Reset to Default สำหรับคืนค่ารูปภาพต้นฉบับได้ตลอดเวลา',
          'Reset any slot back to its default artwork anytime.',
          'Tilbakestill til standardbilder når som helst.',
          '随时可一键恢复默认图片。'
        ),
      ],
    },
    {
      tag: pick('บทที่ 5 • SEO & คีย์เวิร์ด', 'Chapter 5 • SEO & Keywords', 'Kapittel 5 • SEO og nøkkelord', '第 5 章 • SEO 与关键词'),
      target: 'seo',
      cta: pick('เปิด SEO Optimizer →', 'Open SEO Optimizer →', 'Åpne SEO →', '打开 SEO 优化 →'),
      title: pick(
        'ตัวช่วยปรับแต่ง SEO, Google Preview & Schema.org',
        'Live SEO Score, Google SERP Preview & JSON-LD',
        'Sanntids SEO-poeng, Google-forhåndsvisning og JSON-LD',
        '实时 SEO 评分、Google 预览与结构化数据'
      ),
      items: [
        pick(
          'ดูคะแนนสุขภาพ SEO (0–100) และตัวอย่างการแสดงผลบน Google Search แบบสดๆ ขณะพิมพ์ Meta Title & Description',
          'Monitor live SEO Health Score (0–100) and Google SERP Preview while editing Meta Title & Description.',
          'Se SEO-poeng og Google-forhåndsvisning mens du redigerer.',
          '编辑 Meta 标题与描述时实时查看 SEO 评分和 Google 搜索预览。'
        ),
        pick(
          'เพิ่ม/ลบ Target Keywords พร้อมคีย์เวิร์ดแนะนำ 4 ภาษาในคลิกเดียว และเปิด Schema.org JSON-LD ลง <head> อัตโนมัติ',
          'Manage Target Keywords with 1-click 4-language suggestions and auto-inject Schema.org JSON-LD into <head>.',
          'Administrer nøkkelord og aktiver automatisk Schema.org JSON-LD.',
          '一键添加 4 语言推荐关键词，自动注入 Schema.org JSON-LD。'
        ),
      ],
    },
    {
      tag: pick('บทที่ 6 • AI Mascot Chat & Facebook', 'Chapter 6 • AI Mascot & Channels', 'Kapittel 6 • AI-chat og kanaler', '第 6 章 • AI 吉祥物与渠道'),
      target: 'channels',
      cta: pick('เปิด AI Chat / FB →', 'Open AI Chat / FB →', 'Åpne kanaler →', '打开渠道设置 →'),
      title: pick(
        'มาสคอต AI แชตมุมขวาล่าง & เชื่อมต่อ Facebook Page',
        'Bottom-Right AI Mascot Chat & Facebook Page / Messenger',
        'AI-maskotchat nederst til høyre og Facebook Page',
        '右下角 AI 吉祥物悬浮聊天与 Facebook 主页对接'
      ),
      items: [
        pick(
          'เปิด/ปิด น้องมาสคอต Wilhelm AI มุมขวาล่าง เปลี่ยนรูปมาสคอต และแก้ข้อความต้อนรับได้ครบ 4 ภาษา',
          'Toggle the bottom-right Wilhelm AI Mascot, change mascot avatar, and customize 4-language welcome messages.',
          'Slå av/på Wilhelm AI-maskoten og tilpass velkomstmeldinger på 4 språk.',
          '自定义右下角 Wilhelm AI 吉祥物头像及 4 语言欢迎语。'
        ),
        pick(
          'เชื่อมต่อลิงก์ LINE OA, Facebook Page, Messenger (m.me) พร้อมคัดลอก Webhook URL และกดปุ่มทดสอบได้ทันที',
          'Configure LINE OA, Facebook Page & Messenger (m.me) links, copy Webhook URLs, and run live connection tests.',
          'Konfigurer LINE OA- og Facebook-lenker og test tilkoblingen direkte.',
          '配置 LINE OA、Facebook 主页与 Messenger 链接并一键测试连接。'
        ),
      ],
    },
    {
      tag: pick('บทที่ 7 • เอฟเฟกต์ สมาชิก & คิวนัดเยี่ยมชม', 'Chapter 7 • Effects, Members & Pipeline', 'Kapittel 7 • Effekter og medlemmer', '第 7 章 • 特效、会员与招生'),
      target: 'settings',
      cta: pick('เปิดตั้งค่า & สมาชิก →', 'Open Settings →', 'Åpne innstillinger →', '打开设置 →'),
      title: pick(
        'Snow, เด็ก 3D, แถบประกาศ, สมาชิก และ Admissions Pipeline',
        'Snowfall, 3D Kids, Banner, Member Roles & Inquiries',
        'Snø, 3D-barn, banner, roller og forespørsler',
        '雪花、3D 场景、公告栏、会员权限与预约漏斗'
      ),
      items: [
        pick(
          'เปิด/ปิด Snowfall, สนามเด็กเล่น 3D และแก้ข้อความแถบประกาศด้านบน 4 ภาษาในหน้า Settings & Effects',
          'Toggle Snowfall, 3D Kids Playground, and edit the 4-language top announcement bar.',
          'Styr snøfall, 3D-lekeplass og kunngjøringsbanner.',
          '一键开关雪花特效、3D 游乐场与 4 语言顶部公告栏。'
        ),
        pick(
          'จัดการสมาชิก (parent / teacher / admin) และติดตามสถานะผู้ปกครอง New → Contacted → Scheduled → Enrolled',
          'Create/manage parent, teacher, and admin accounts and track inquiries from New → Enrolled.',
          'Administrer brukerroller og følg opp alle besøksforespørsler.',
          '管理家长/教师/管理员账号并追踪预约全流程状态。'
        ),
      ],
    },
    {
      tag: pick('บทที่ 8 • Member Tour & MCP Server', 'Chapter 8 • Member Tour & MCP', 'Kapittel 8 • Medlemstur og MCP', '第 8 章 • 会员导览与 MCP'),
      target: 'mcp',
      cta: pick('เปิด MCP Server →', 'Open MCP Server →', 'Åpne MCP →', '打开 MCP →'),
      title: pick(
        'ระบบ Onboarding สมาชิก (5 ขั้น) & สั่งงานด้วย AI ผ่าน MCP',
        'Member Portal 5-Step Tour & MCP AI Automation',
        '5-stegs medlemstur og MCP AI-automatisering',
        '会员 5 步导览与 MCP AI 自动化接口'
      ),
      items: [
        pick(
          'ผู้ปกครองที่สมัครใหม่จะได้รับ Member Onboarding Checklist (4 เป้าหมาย) และทัวร์แนะนำ 5 ขั้นอัตโนมัติ',
          'New parents automatically receive a 4-milestone Member Onboarding Checklist and 5-Step Member Tour.',
          'Nye medlemmer får automatisk sjekkliste og 5-stegs omvisning.',
          '新注册家长自动获得 4 项新手清单与 5 步互动导览。'
        ),
        pick(
          'เชื่อมต่อ Antigravity หรือ Claude Desktop เข้ากับ /mcp เพื่ออ่าน/อัปเดตเนื้อหาและข้อมูลผ่าน 8 MCP Tools',
          'Connect Antigravity or Claude Desktop to /mcp to inspect or update CMS, members, and inquiries via 8 MCP tools.',
          'Koble AI-agenter til /mcp med 8 ferdige MCP-verktøy.',
          '将 Antigravity 或 Claude Desktop 连接至 /mcp，调用 8 个内置工具。'
        ),
      ],
    },
  ];

  const faqs: FaqItem[] = [
    {
      id: 'faq-1',
      category: 'lineoa',
      q: pick(
        'วิธีเชื่อมต่อ LINE OA จริง (ไม่มี Mockup) ต้องใช้อะไรบ้าง?',
        'What do I need to connect a real LINE Official Account (zero mockup)?',
        'Hva trenger jeg for å koble til en ekte LINE OA?',
        '如何接入真实的 LINE OA 账号？需要准备什么？'
      ),
      a: pick(
        'ไปที่ LINE Developers Console → Messaging API → คัดลอก Channel Access Token (Long-lived) และ Channel Secret จากนั้นนำมาวางใน Admin CMS → LINE OA Chat & Manager → แท็บตั้งค่า & เชื่อมต่อ แล้วกด "เชื่อมต่อและซิงก์ Webhook จริง" ระบบจะดึงข้อมูลบอทจริง ตั้ง Webhook URL (https://kf-bangkok.sorachetkevin.workers.dev/api/webhooks/line) และเปิดรับแชตจริงทันที (อย่าลืมเปิด Use webhook: ON ใน LINE Developers Console ด้วยนะครับ)',
        'Go to LINE Developers Console → Messaging API → copy your long-lived Channel Access Token and Channel Secret. Paste them into Admin CMS → LINE OA Chat & Manager → LINE OA Manager and click Connect. Our Worker automatically verifies your bot, configures the Webhook URL, and fetches real monthly quota (make sure "Use webhook" is ON in LINE Developers).',
        'Kopier Channel Access Token og Channel Secret fra LINE Developers Console, lim inn i LINE OA Manager, og slå på "Use webhook" i LINE Developers.',
        '在 LINE Developers Console 复制长期 Channel Access Token 与 Channel Secret，粘贴到后台 LINE OA Manager 并点击连接，同时确保 LINE 后台已开启 Use webhook。'
      ),
    },
    {
      id: 'faq-2',
      category: 'lineoa',
      q: pick(
        'ทำไม Keyword Auto-Reply บน LINE OA ถึงไม่เสียโควตาข้อความรายเดือน?',
        'Why do Keyword Auto-Replies not consume my LINE monthly message quota?',
        'Hvorfor bruker ikke automatiske nøkkelordsvar av LINE-kvoten?',
        '为什么 LINE OA 关键词自动回复不消耗月度配额？'
      ),
      a: pick(
        'เพราะ Keyword Auto-Reply, Greeting Message และ AI Bot ที่ตอบกลับเมื่อผู้ปกครองทักเข้ามา ใช้ LINE Reply API (/v2/bot/message/reply) ซึ่ง LINE ให้ใช้งานฟรีไม่จำกัดและไม่นับโควตา ส่วนการส่งแบบ Push (แอดมินทักตอบทีหลัง) และ Broadcast (ส่งหาเพื่อนทุกคน) จะนับตามโควตาจริงของแพ็กเกจ LINE OA ครับ',
        'Keyword Auto-Replies, Greeting Messages, and webhook AI Bot replies use LINE’s Reply API (/v2/bot/message/reply), which LINE provides free without consuming monthly quota. Only Push and Broadcast messages count toward your LINE OA monthly quota.',
        'Automatiske svar bruker LINE Reply API som er gratis og ikke teller mot månedskvoten. Kun Push og Broadcast teller.',
        '关键词自动回复、关注欢迎语和 Webhook AI 回复均使用 LINE 免费的 Reply API，不计入月度配额；仅主动推送（Push）与群发（Broadcast）计入配额。'
      ),
    },
    {
      id: 'faq-3',
      category: 'lineoa',
      q: pick(
        'ขนาดภาพและวิธีเผยแพร่ Rich Menu 6 ช่องขึ้น LINE OA จริงทำอย่างไร?',
        'What image size is required to publish a 6-zone Rich Menu to LINE OA?',
        'Hvilken bildestørrelse kreves for Rich Menu på LINE OA?',
        '发布 6 格 Rich Menu 到 LINE OA 需要什么尺寸的图片？'
      ),
      a: pick(
        'ภาพพื้นหลัง Rich Menu ต้องเป็นไฟล์ PNG หรือ JPEG ขนาด 2500×1686 พิกเซลพอดี และขนาดไฟล์ไม่เกิน 1 MB คุณสามารถกดปุ่ม "ดาวน์โหลดภาพแม่แบบ 2500×1686" ในแท็บ Rich Menu เพื่อนำไปออกแบบ จากนั้นกำหนดชื่อปุ่มและ Action ทั้ง 6 ช่อง (A–F) อัปโหลดภาพ แล้วกด "เผยแพร่ Rich Menu ขึ้น LINE OA จริง" ได้เลยครับ',
        'Rich Menu images must be PNG or JPEG, exactly 2500×1686 pixels, and under 1 MB. Click "Download 2500×1686 Template" inside the Rich Menu tab, configure all 6 zones (A–F), upload your image, and click Publish to push it live via LINE’s Rich Menu API.',
        'Bildet må være PNG eller JPEG, nøyaktig 2500×1686 px og under 1 MB. Bruk mal-knappen i Rich Menu-fanen og klikk Publiser.',
        '图片必须为 PNG 或 JPEG 格式、精确 2500×1686 像素且小于 1 MB。可在 Rich Menu 标签页下载网格模板，配置 A–F 六个区域后一键发布。'
      ),
    },
    {
      id: 'faq-4',
      category: 'ai',
      q: pick(
        'AI Bots ใน LINE OA รองรับค่าย AI ไหนบ้าง และทำงานร่วมกับคีย์เวิร์ดอย่างไร?',
        'Which AI providers are supported in LINE OA AI Bots, and how do they work with Keywords?',
        'Hvilke AI-leverandører støttes i LINE OA AI Bots?',
        'LINE OA AI 机器人支持哪些大模型？如何与关键词规则配合？'
      ),
      a: pick(
        'รองรับครบ 5 ค่าย: OpenAI (ChatGPT), xAI (Grok), Google Gemini, Anthropic Claude และ OpenAI-compatible (DeepSeek, OpenRouter, Typhoon, Mistral) เมื่อมีข้อความเข้า ระบบจะตรวจ Keyword Auto-Reply ก่อนเสมอ หากไม่ตรงกับคีย์เวิร์ดใดๆ จึงจะส่งให้ AI Bot ที่เปิดใช้งานตอบกลับด้วย System Prompt ของโรงเรียนครับ',
        'Supports 5 providers: OpenAI (ChatGPT), xAI (Grok), Google Gemini, Anthropic Claude, and OpenAI-compatible endpoints (DeepSeek, OpenRouter, Typhoon, Mistral). Incoming messages check Keyword Auto-Reply first; if no keyword matches, the active AI Bot replies using your school’s System Prompt.',
        'Støtter OpenAI, Grok, Gemini, Claude og OpenAI-kompatible API-er. Nøkkelord sjekkes alltid først, deretter tar AI-boten over.',
        '支持 OpenAI、Grok、Gemini、Claude 及所有 OpenAI 兼容接口（DeepSeek/OpenRouter/Typhoon 等）。系统优先匹配关键词规则，未命中时再调用 AI 机器人回复。'
      ),
    },
    {
      id: 'faq-5',
      category: 'inbox',
      q: pick(
        'เมื่อผู้ปกครองกรอกฟอร์ม "Book a Campus Tour / Inquiry" ข้อมูลถูกส่งไปที่ไหนบ้าง?',
        'Where does a "Book a Campus Tour / Inquiry" submission go?',
        'Hvor sendes innsendte skolebesøk-forespørsler?',
        '家长提交“预约校园参观”表单后，数据会发送到哪里？'
      ),
      a: pick(
        '1) สร้างอีเมลเข้า Admin CMS → Inbox Mail อัตโนมัติพร้อมเลข #ID และขึ้นแจ้งเตือน Unread, 2) บันทึกเข้า Inquiries Pipeline และแสดงในประวัติของสมาชิก, 3) หากใส่ Resend API Key ใน Mail Settings จะส่งอีเมลจริงเข้า Gmail/Outlook ของโรงเรียน, และ 4) หากใส่ LINE User/Group ID ใน Team Alerts จะยิงแจ้งเตือนเข้า LINE ทีมงานทันทีครับ',
        '1) Automatically delivered into Admin CMS → Inbox Mail with a tracking #ID and Unread badge, 2) Logged in Inquiries Pipeline & Member history, 3) Forwarded as a real email if Resend API Key is configured in Mail Settings, and 4) Pushed to your team’s LINE if Team Alert User/Group ID is set.',
        '1) Leveres til Innboks med #ID, 2) Lagres i Forespørsler, 3) Sendes som ekte e-post med Resend API Key, og 4) Varsler teamet på LINE om konfigurert.',
        '1）自动生成 #ID 进入后台收件箱并显示未读角标；2）同步记录到预约漏斗与会员历史；3）配置 Resend API Key 可同步转发真实邮件；4）配置 LINE 团队 ID 可即时推送通知。'
      ),
    },
    {
      id: 'faq-6',
      category: 'inbox',
      q: pick(
        'ต้องทำอย่างไรให้ Inbox Mail ส่งอีเมลจริงออกไปยังอีเมลของผู้ปกครองหรือ Gmail โรงเรียน?',
        'How do I enable real outbound email sending from Inbox Mail?',
        'Hvordan aktiverer jeg ekte e-postutsending fra Innboks?',
        '如何开启收件箱的真实邮件发送功能？'
      ),
      a: pick(
        'สมัคร Resend (ฟรี 3,000 อีเมล/เดือน ที่ resend.com) เพื่อรับ API Key (ขึ้นต้นด้วย re_...) แล้วนำไปวางใน Admin CMS → Inbox Mail → ปุ่ม Mail Settings พร้อมระบุอีเมลโรงเรียนและกดบันทึก หลังจากนั้นทั้งฟอร์มใหม่และปุ่ม Send Reply จะส่งอีเมลจริงให้ทันทีครับ',
        'Create a free Resend account (3,000 emails/month at resend.com), copy your API key (re_...), paste it under Admin CMS → Inbox Mail → Mail Settings, and click Save. Both new inquiries and Quick Replies will dispatch real emails automatically.',
        'Opprett en gratis Resend-konto, lim inn API-nøkkelen under Innboks → E-postoppsett, og lagre.',
        '在 resend.com 免费获取 API Key（每月 3,000 封额度），粘贴到后台“收件箱 → 邮件设置”并保存，即可自动收发真实邮件。'
      ),
    },
    {
      id: 'faq-7',
      category: 'seo',
      q: pick(
        'สามารถปิดภาษาบางภาษาไม่ให้แสดงบนหน้าเว็บไซต์ได้หรือไม่?',
        'Can I hide specific languages from the public website?',
        'Kan jeg skjule enkelte språk fra nettsiden?',
        '可以隐藏网站前台的某些语言吗？'
      ),
      a: pick(
        'ได้ครับ! ไปที่ Admin CMS → Settings & Effects → การ์ด "Website Display Languages (ON / OFF)" แล้วติ๊กเปิด/ปิดได้ทีละภาษา (EN, 中文, TH, NO) จากนั้นกดบันทึก หากผู้เข้าชมกำลังดูภาษาที่ถูกปิด ระบบจะสลับไปยังภาษาที่ยังเปิดอยู่ให้อัตโนมัติ (ต้องเปิดไว้อย่างน้อย 1 ภาษา)',
        'Yes! Go to Admin CMS → Settings & Effects → Website Display Languages (ON / OFF), toggle any language (EN, 中文, TH, NO), and click Save. Visitors viewing a disabled language are automatically switched to the first active language (at least 1 language must remain ON).',
        'Ja! Gå til Innstillinger → Vis / skjul språk på nettsiden og slå av/på hvert språk. Minst ett språk må være aktivt.',
        '可以！前往“设置与特效 → 前台显示语言开关”即可单独开关 EN / 中文 / TH / NO，保存后立即生效（至少需保留 1 种语言）。'
      ),
    },
    {
      id: 'faq-8',
      category: 'seo',
      q: pick(
        'การปรับแต่ง SEO, Keywords และ Schema.org JSON-LD อัปเดตหน้าเว็บจริงทันทีไหม?',
        'Do SEO, Keyword, and Schema.org JSON-LD changes apply immediately?',
        'Trer endringer i SEO, nøkkelord og JSON-LD i kraft umiddelbart?',
        '修改 SEO、关键词和 Schema.org JSON-LD 后会立即生效吗？'
      ),
      a: pick(
        'อัปเดตทันทีครับ! เมื่อกดบันทึกในแท็บ SEO & Keywords ระบบจะเขียน Meta Title, Meta Description, Keywords, Open Graph (สำหรับแชร์ลง Facebook/LINE), Canonical URL และ Schema.org JSON-LD (@graph: School + WebSite + BreadcrumbList) ลงใน <head> ของเว็บไซต์จริงอัตโนมัติ',
        'Immediately! Clicking Save in SEO & Keywords dynamically updates document.title, Meta Description, Keywords, Open Graph tags (for Facebook/LINE sharing), Canonical URL, and Schema.org JSON-LD (@graph) inside the live <head>.',
        'Ja, alle Meta-tagger, Open Graph og Schema.org JSON-LD oppdateres direkte i <head> ved lagring.',
        '立即生效！点击保存后，系统会自动更新网页 <head> 中的标题、描述、关键词、Open Graph 分享标签及 Schema.org JSON-LD。'
      ),
    },
    {
      id: 'faq-9',
      category: 'ai',
      q: pick(
        'จะเปิดดู Onboarding Checklist หรือ Walkthrough ใหม่ภายหลังได้จากที่ไหน?',
        'Where can Admins and Members reopen Onboarding or Walkthrough anytime?',
        'Hvor kan admin og medlemmer åpne veiledningen på nytt?',
        '管理员和会员以后如何重新打开新手引导和互动导览？'
      ),
      a: pick(
        'ฝั่ง Admin: กดปุ่ม "ทัวร์สอนใช้งาน / Walkthrough" สีส้มที่มุมขวาบนของ Admin Dashboard หรือกดจากหน้า User Guide นี้ได้ตลอดเวลา (และกด Show Checklist บนหน้า Overview เพื่อเปิด Onboarding กลับมา) | ฝั่ง Member: กดปุ่ม "ทัวร์แนะนำ / Member Tour" ที่แถบสีน้ำเงินด้านบนของหน้าต่าง Member Portal ได้ทุกเมื่อครับ',
        'Admins: Click the orange "Walkthrough" button in the top-right header or from this User Guide anytime (and click "Show Checklist" on Overview to restore Onboarding). Members: Click "Member Tour" in the top header of the Member Portal modal anytime.',
        'Admin: Klikk "Walkthrough" øverst til høyre eller fra denne guiden. Medlemmer: Klikk "Omvisning" øverst i medlemsportalen.',
        '管理员：随时点击右上角橙色“互动导览”按钮或在本指南页重新启动；会员：随时点击会员中心顶部的“会员导览”按钮。'
      ),
    },
    {
      id: 'faq-10',
      category: 'security',
      q: pick(
        'ก่อนนำเว็บไซต์ขึ้นใช้งานจริง (Production) ควรตั้งค่าความปลอดภัยอะไรบ้าง?',
        'What security steps should I complete before launching publicly?',
        'Hvilke sikkerhetstiltak bør gjøres før offentlig lansering?',
        '正式对外上线前需要完成哪些安全配置？'
      ),
      a: pick(
        '1) สร้างบัญชี Admin ส่วนตัวใหม่ในหน้า Members แล้วลบบัญชี Demo (admin@kfbangkok.com), 2) ตั้งค่า Environment Variable KF_JWT_SECRET ให้เป็นรหัสสุ่มที่คาดเดาไม่ได้, 3) ใส่ LINE Channel Secret ใน LINE OA Manager เพื่อเปิดการตรวจสอบลายเซ็น HMAC-SHA256 ของทุก Webhook ที่เข้ามาครับ',
        '1) Create your personal Admin account in Members and remove the demo admin@kfbangkok.com account, 2) Set a strong random KF_JWT_SECRET secret, and 3) Enter your LINE Channel Secret in LINE OA Manager to enforce HMAC-SHA256 webhook signature verification.',
        '1) Opprett egen admin-konto og slett demo-kontoen, 2) Sett en sterk KF_JWT_SECRET, og 3) Legg inn LINE Channel Secret for HMAC-SHA256-verifisering.',
        '1）在会员管理中创建专属管理员账号并删除演示账号；2）设置高强度随机 KF_JWT_SECRET；3）在 LINE OA Manager 中填写 Channel Secret 以启用 HMAC-SHA256 签名校验。'
      ),
    },
  ];

  const filteredFaqs = useMemo(() => {
    return faqs.filter((item) => {
      if (faqCategory !== 'all' && item.category !== faqCategory) return false;
      const q = faqQuery.trim().toLowerCase();
      if (!q) return true;
      return item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
    });
  }, [faqs, faqCategory, faqQuery]);

  return (
    <div className="max-w-5xl space-y-6">
      {/* Hero Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#133B63] via-[#1C538A] to-[#00958C] text-white p-6 sm:p-8 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-white/15 px-3.5 py-1 rounded-full mb-3">
            <HelpCircle className="w-4 h-4 text-[#FAA819]" />
            <span>{pick('คู่มือการใช้งานครบทุกฟีเจอร์ + FAQ', 'Complete Admin User Guide & FAQ', 'Komplett brukerveiledning & FAQ', '完整后台使用指南与常见问题')}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold mb-2">
            {pick(
              'คู่มือจัดการระบบ KF Bangkok ฉบับสมบูรณ์ (ครบทั้ง 8 หมวด)',
              'KF Bangkok Full CMS & Operations Guide (All 8 Modules)',
              'KF Bangkok Komplett CMS-guide (Alle 8 moduler)',
              'KF Bangkok 全功能管理指南（完整 8 大模块）'
            )}
          </h2>
          <p className="text-sm text-sky-100/90 max-w-2xl leading-relaxed">
            {pick(
              'ครอบคลุมทุกฟีเจอร์ล่าสุด: Inbox Mail, LINE OA 7 ระบบจริง, เนื้อหา 4 ภาษา & เปิด/ปิดภาษา, Media Studio 22 จุด, SEO & Keywords, AI Mascot Chat, Member Portal และ MCP Server',
              'Covers every feature: Inbox Mail, 7-Tab Real LINE OA Suite, 4-Language CMS & Display Toggles, 22-Slot Media Studio, SEO Optimizer, AI Mascot Chat, Member Portal, and MCP Server.',
              'Dekker alle funksjoner: Innboks, LINE OA Suite, 4-språks CMS, Media Studio, SEO, AI-chat, Medlemsportal og MCP.',
              '涵盖全部最新功能：收件箱、7 合 1 LINE OA 套件、4 语言内容与开关、22 槽位媒体库、SEO 优化、AI 吉祥物聊天、会员中心与 MCP。'
            )}
          </p>
        </div>

        <div className="flex flex-wrap lg:flex-col gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onStartWalkthrough}
            className="inline-flex items-center justify-center gap-2 bg-[#FAA819] hover:bg-[#e5960b] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-2xl shadow-lg cursor-pointer"
          >
            <Play className="w-4 h-4" />
            <span>{pick('เริ่มทัวร์สอนใช้งาน (10 ขั้น)', 'Start 10-Step Walkthrough', 'Start 10-stegs guide', '启动 10 步互动导览')}</span>
          </button>
          <button
            type="button"
            onClick={onOpenOnboarding}
            className="inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-xs px-4 py-2.5 rounded-2xl cursor-pointer"
          >
            <Compass className="w-4 h-4 text-[#FAA819]" />
            <span>{pick('เปิด Onboarding Checklist (6 ขั้น)', 'Open 6-Step Onboarding', 'Åpne Onboarding', '打开 6 步新手清单')}</span>
          </button>
        </div>
      </div>

      {/* All 8 Feature Chapters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {chapters.map((ch, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-2xs space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#2397C8] bg-[#E5F5FA] px-3 py-1 rounded-full">
                {ch.tag}
              </span>
              <button
                type="button"
                onClick={() => onNavigate(ch.target)}
                className="text-xs font-bold text-[#00958C] hover:underline cursor-pointer shrink-0"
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
        ))}
      </div>

      {/* Interactive Searchable FAQ Section */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FAA819] bg-[#FEF4E5] px-3 py-1 rounded-full mb-1.5">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>FAQ</span>
            </span>
            <h3 className="text-lg font-bold text-[#1C538A]">
              {pick('คำถามที่พบบ่อย (Frequently Asked Questions)', 'Frequently Asked Questions (FAQ)', 'Ofte stilte spørsmål (FAQ)', '常见问题解答 (FAQ)')}
            </h3>
          </div>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={faqQuery}
              onChange={(e) => setFaqQuery(e.target.value)}
              placeholder={pick('ค้นหาคำถาม FAQ...', 'Search FAQ...', 'Søk i FAQ...', '搜索常见问题...')}
              className="pl-9 pr-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm w-full sm:w-64"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: pick('ทั้งหมด (10)', 'All (10)', 'Alle (10)', '全部 (10)') },
              { id: 'lineoa', label: 'LINE OA' },
              { id: 'inbox', label: 'Inbox Mail' },
              { id: 'seo', label: pick('SEO & ภาษา', 'SEO & Languages', 'SEO & Språk', 'SEO 与语言') },
              { id: 'ai', label: pick('AI & ทัวร์แนะนำ', 'AI & Walkthrough', 'AI & Guide', 'AI 与导览') },
              { id: 'security', label: pick('ความปลอดภัย', 'Security', 'Sikkerhet', '安全设置') },
            ] as const
          ).map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFaqCategory(cat.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                faqCategory === cat.id
                  ? 'bg-[#1C538A] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-sky-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
          {filteredFaqs.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-400">
              {pick('ไม่พบคำถามที่ตรงกับคำค้นหา', 'No FAQ matches your search.', 'Ingen treff i FAQ.', '未找到匹配的常见问题。')}
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50/80 transition-colors cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-bold text-[#1C538A]">{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#2397C8]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed bg-[#F8FCFE] border-t border-slate-100 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Security Reminder */}
      <div className="rounded-2xl bg-[#FEF4E5] border border-amber-200 p-5 flex items-start gap-3.5">
        <ShieldCheck className="w-6 h-6 text-[#FAA819] shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          <strong className="text-[#1C538A]">
            {pick('ข้อแนะนำด้านความปลอดภัยก่อนใช้งานจริง:', 'Production Security Reminder:', 'Sikkerhetspåminnelse:', '上线安全提示：')}
          </strong>{' '}
          {pick(
            'ก่อนเปิดใช้งานจริง แนะนำให้สร้างบัญชี Admin ส่วนตัวใหม่ ลบบัญชี demo (admin@kfbangkok.com), ตั้งค่า KF_JWT_SECRET และใส่ LINE Channel Secret เพื่อยืนยันลายเซ็น Webhook ด้วย HMAC-SHA256',
            'Before launching publicly, create a personal Admin account, remove the default admin@kfbangkok.com demo account, set a strong KF_JWT_SECRET, and enter your LINE Channel Secret for HMAC-SHA256 webhook verification.',
            'Opprett egen admin-konto, slett demo-kontoen, sett KF_JWT_SECRET og legg inn LINE Channel Secret.',
            '上线前请创建专属管理员账号、删除默认演示账号、设置高强度 KF_JWT_SECRET 并配置 LINE Channel Secret。'
          )}
        </div>
      </div>
    </div>
  );
};
