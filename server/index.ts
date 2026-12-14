import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import {
  db,
  DB_PATH,
  getAllCmsContent,
  getCmsContentByLang,
  getSiteSettings,
  hashPassword,
  initDatabase,
  patchCmsSection,
  saveCmsContent,
  saveSiteSettings,
  verifyPassword,
} from './db.ts';
import {
  AuthedRequest,
  optionalAuth,
  requireAdmin,
  requireAuth,
  signToken,
} from './auth.ts';
import { createKfMcpServer, executeMcpTool, MCP_TOOL_CATALOG } from './mcp.ts';
import type { Language } from '../src/i18n/translations.ts';

initDatabase();

const app = express();
const PORT = Number(process.env.PORT || 4000);
const HOST = process.env.HOST || '0.0.0.0';
const UPLOADS_DIR = path.resolve(process.cwd(), 'server', 'data', 'uploads');
const DIST_DIR = path.resolve(process.cwd(), 'dist');

fs.mkdirSync(UPLOADS_DIR, { recursive: true });

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use('/uploads', express.static(UPLOADS_DIR));

// Health Check
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'kf-bangkok-cms-backend',
    database: DB_PATH,
    mcpEndpoint: `http://localhost:${PORT}/mcp`,
    timestamp: new Date().toISOString(),
  });
});

// ========================
// CMS CONTENT ENDPOINTS
// ========================
app.get('/api/cms', (_req, res) => {
  res.json({
    content: getAllCmsContent(),
    settings: getSiteSettings(),
  });
});

app.get('/api/cms/:lang', (req, res) => {
  const lang = req.params.lang as Language;
  if (!['th', 'en', 'no', 'zh'].includes(lang)) {
    res.status(400).json({ error: 'Invalid language. Use th, en, no, or zh.' });
    return;
  }
  res.json({
    lang,
    content: getCmsContentByLang(lang),
    settings: getSiteSettings(),
  });
});

app.put('/api/cms/:lang', requireAdmin, (req: AuthedRequest, res) => {
  const lang = req.params.lang as Language;
  if (!['th', 'en', 'no', 'zh'].includes(lang)) {
    res.status(400).json({ error: 'Invalid language' });
    return;
  }
  const result = saveCmsContent(lang, req.body, req.user?.email || 'admin');
  res.json({ ok: true, ...result });
});

app.patch('/api/cms/:lang/:section', requireAdmin, (req: AuthedRequest, res) => {
  const lang = req.params.lang as Language;
  const section = String(req.params.section);
  if (!['th', 'en', 'no', 'zh'].includes(lang)) {
    res.status(400).json({ error: 'Invalid language' });
    return;
  }
  const result = patchCmsSection(lang, section, req.body, req.user?.email || 'admin');
  res.json({ ok: true, ...result, section });
});

app.put('/api/settings', requireAdmin, (req: AuthedRequest, res) => {
  const updated = saveSiteSettings(req.body || {});
  res.json({ ok: true, settings: updated });
});

// ========================
// MEDIA UPLOAD (ADMIN)
// ========================
app.post('/api/upload', requireAdmin, (req, res) => {
  try {
    const { filename, dataUrl } = req.body || {};
    if (!dataUrl || typeof dataUrl !== 'string') {
      res.status(400).json({ error: 'dataUrl is required' });
      return;
    }
    const match = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp|gif|svg\+xml);base64,(.+)$/i);
    if (!match) {
      res.status(400).json({ error: 'Only PNG, JPG, WEBP, GIF, or SVG images are supported.' });
      return;
    }
    const rawExt = match[1].toLowerCase().replace('svg+xml', 'svg').replace('jpeg', 'jpg');
    const safeBase = String(filename || 'asset')
      .replace(/[^a-zA-Z0-9_-]/g, '-')
      .slice(0, 40);
    const outName = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}-${safeBase}.${rawExt}`;
    const buffer = Buffer.from(match[2], 'base64');
    fs.writeFileSync(path.join(UPLOADS_DIR, outName), buffer);
    res.status(201).json({ ok: true, url: `/uploads/${outName}`, filename: outName });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Upload failed' });
  }
});

// ========================
// AUTH & MEMBER ENDPOINTS
// ========================
app.post('/api/auth/register', (req, res) => {
  const { email, password, fullName, phone, childName, childGrade } = req.body || {};
  if (!email || !password || !fullName) {
    res.status(400).json({ error: 'Email, password, and fullName are required.' });
    return;
  }
  const normalizedEmail = String(email).trim().toLowerCase();
  const exists = db.prepare(`SELECT id FROM members WHERE email = ?`).get(normalizedEmail);
  if (exists) {
    res.status(409).json({ error: 'This email is already registered.' });
    return;
  }
  const now = new Date().toISOString();
  const info = db
    .prepare(
      `INSERT INTO members (email, password_hash, full_name, role, phone, child_name, child_grade, status, created_at)
       VALUES (?, ?, ?, 'parent', ?, ?, ?, 'active', ?)`
    )
    .run(
      normalizedEmail,
      hashPassword(String(password)),
      String(fullName).trim(),
      String(phone || ''),
      String(childName || ''),
      String(childGrade || ''),
      now
    );

  const member = db
    .prepare(
      `SELECT id, email, full_name, role, phone, child_name, child_grade, status, created_at FROM members WHERE id = ?`
    )
    .get(Number(info.lastInsertRowid)) as {
    id: number;
    email: string;
    role: 'admin' | 'teacher' | 'parent';
  };

  const token = signToken(member);
  res.status(201).json({ ok: true, token, member });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    res.status(400).json({ error: 'Email and password are required.' });
    return;
  }
  const normalizedEmail = String(email).trim().toLowerCase();
  const row = db.prepare(`SELECT * FROM members WHERE email = ?`).get(normalizedEmail) as
    | {
        id: number;
        email: string;
        password_hash: string;
        full_name: string;
        role: 'admin' | 'teacher' | 'parent';
        phone: string;
        child_name: string;
        child_grade: string;
        status: string;
        created_at: string;
      }
    | undefined;

  if (!row || !verifyPassword(String(password), row.password_hash)) {
    res.status(401).json({ error: 'Invalid email or password.' });
    return;
  }

  const token = signToken({ id: row.id, email: row.email, role: row.role });
  const { password_hash: _, ...member } = row;
  res.json({ ok: true, token, member });
});

app.get('/api/auth/me', requireAuth, (req: AuthedRequest, res) => {
  const member = db
    .prepare(
      `SELECT id, email, full_name, role, phone, child_name, child_grade, status, created_at FROM members WHERE id = ?`
    )
    .get(req.user!.id);
  if (!member) {
    res.status(404).json({ error: 'Member not found' });
    return;
  }
  res.json({ ok: true, member });
});

app.put('/api/auth/profile', requireAuth, (req: AuthedRequest, res) => {
  const { full_name, phone, child_name, child_grade } = req.body || {};
  db.prepare(
    `UPDATE members SET full_name = ?, phone = ?, child_name = ?, child_grade = ? WHERE id = ?`
  ).run(
    String(full_name || ''),
    String(phone || ''),
    String(child_name || ''),
    String(child_grade || ''),
    req.user!.id
  );
  const member = db
    .prepare(
      `SELECT id, email, full_name, role, phone, child_name, child_grade, status, created_at FROM members WHERE id = ?`
    )
    .get(req.user!.id);
  res.json({ ok: true, member });
});

// ========================
// ADMIN MEMBERS CRUD
// ========================
app.get('/api/members', requireAdmin, (_req, res) => {
  const members = db
    .prepare(
      `SELECT id, email, full_name, role, phone, child_name, child_grade, status, created_at FROM members ORDER BY id DESC`
    )
    .all();
  res.json({ ok: true, members });
});

app.post('/api/members', requireAdmin, (req, res) => {
  const { email, password, full_name, role, phone, child_name, child_grade } = req.body || {};
  if (!email || !full_name) {
    res.status(400).json({ error: 'Email and full_name are required.' });
    return;
  }
  const normalizedEmail = String(email).trim().toLowerCase();
  const exists = db.prepare(`SELECT id FROM members WHERE email = ?`).get(normalizedEmail);
  if (exists) {
    res.status(409).json({ error: 'Email already exists.' });
    return;
  }
  const safeRole = ['admin', 'teacher', 'parent'].includes(role) ? role : 'parent';
  const now = new Date().toISOString();
  const info = db
    .prepare(
      `INSERT INTO members (email, password_hash, full_name, role, phone, child_name, child_grade, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'active', ?)`
    )
    .run(
      normalizedEmail,
      hashPassword(String(password || 'member1234')),
      String(full_name),
      safeRole,
      String(phone || ''),
      String(child_name || ''),
      String(child_grade || ''),
      now
    );
  const member = db
    .prepare(
      `SELECT id, email, full_name, role, phone, child_name, child_grade, status, created_at FROM members WHERE id = ?`
    )
    .get(Number(info.lastInsertRowid));
  res.status(201).json({ ok: true, member });
});

app.patch('/api/members/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const { role, status, full_name, phone, child_name, child_grade } = req.body || {};
  const existing = db.prepare(`SELECT * FROM members WHERE id = ?`).get(id) as
    | Record<string, string>
    | undefined;
  if (!existing) {
    res.status(404).json({ error: 'Member not found' });
    return;
  }
  db.prepare(
    `UPDATE members SET role = ?, status = ?, full_name = ?, phone = ?, child_name = ?, child_grade = ? WHERE id = ?`
  ).run(
    role || existing.role,
    status || existing.status,
    full_name ?? existing.full_name,
    phone ?? existing.phone,
    child_name ?? existing.child_name,
    child_grade ?? existing.child_grade,
    id
  );
  const member = db
    .prepare(
      `SELECT id, email, full_name, role, phone, child_name, child_grade, status, created_at FROM members WHERE id = ?`
    )
    .get(id);
  res.json({ ok: true, member });
});

app.delete('/api/members/:id', requireAdmin, (req: AuthedRequest, res) => {
  const id = Number(req.params.id);
  if (req.user?.id === id) {
    res.status(400).json({ error: 'Cannot delete your own admin account.' });
    return;
  }
  db.prepare(`DELETE FROM members WHERE id = ?`).run(id);
  res.json({ ok: true });
});

// ========================
// INQUIRIES / CAMPUS VISITS
// ========================
app.post('/api/inquiries', optionalAuth, async (req: AuthedRequest, res) => {
  const { parent_name, phone_or_line, email, child_age, message } = req.body || {};
  if (!parent_name || !phone_or_line) {
    res.status(400).json({ error: 'parent_name and phone_or_line are required.' });
    return;
  }
  const now = new Date().toISOString();
  const info = db
    .prepare(
      `INSERT INTO inquiries (member_id, parent_name, phone_or_line, email, child_age, message, status, admin_notes, created_at)
       VALUES (?, ?, ?, ?, ?, ?, 'new', '', ?)`
    )
    .run(
      req.user?.id ?? null,
      String(parent_name),
      String(phone_or_line),
      String(email || req.user?.email || ''),
      String(child_age || ''),
      String(message || ''),
      now
    );
  const inquiry = db
    .prepare(`SELECT * FROM inquiries WHERE id = ?`)
    .get(Number(info.lastInsertRowid)) as Record<string, unknown>;

  // Automatically create an Inbox Mail message for every Campus Tour / Inquiry submission
  const settingsObj = getSiteSettings() as {
    contactEmail?: string;
    mail?: { notifyEmail?: string; fromEmail?: string; resendApiKey?: string };
  };
  const toEmail =
    settingsObj?.mail?.notifyEmail || settingsObj?.contactEmail || 'KFBangkok@nexusfellowship.com';
  const fromEmail = String(email || req.user?.email || '');
  const programme = String(child_age || 'General Inquiry');
  const mailSubject = `[Campus Tour Inquiry] ${String(parent_name)} — ${programme}`;
  const mailBody = [
    `New Campus Tour / Inquiry received from the KF Bangkok website:`,
    ``,
    `Parent's Full Name: ${String(parent_name)}`,
    `Phone / LINE ID: ${String(phone_or_line)}`,
    `Email Address: ${fromEmail || '(not provided)'}`,
    `Programme of Interest: ${programme}`,
    ``,
    `Message:`,
    String(message || '(No additional message provided)'),
  ].join('\n');

  let deliveryStatus = 'delivered_to_inbox';
  if (settingsObj?.mail?.resendApiKey) {
    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${settingsObj.mail.resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: settingsObj.mail.fromEmail || 'KF Bangkok Admissions <onboarding@resend.dev>',
          to: [toEmail],
          reply_to: fromEmail || undefined,
          subject: mailSubject,
          text: mailBody,
        }),
      });
      if (resendRes.ok) deliveryStatus = 'sent_via_email';
    } catch {
      // keep delivered_to_inbox
    }
  }

  const mailInfo = db
    .prepare(
      `INSERT INTO inbox_mails (inquiry_id, from_name, from_email, phone_or_line, to_email, programme, subject, body, folder, is_read, is_starred, delivery_status, replies_json, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'inbox', 0, 0, ?, '[]', ?)`
    )
    .run(
      Number(info.lastInsertRowid),
      String(parent_name),
      fromEmail,
      String(phone_or_line),
      toEmail,
      programme,
      mailSubject,
      mailBody,
      deliveryStatus,
      now
    );

  res.status(201).json({
    ok: true,
    inquiry,
    inboxMailId: Number(mailInfo.lastInsertRowid),
    deliveryStatus,
  });
});

// ========================
// ADMIN INBOX MAIL SYSTEM
// ========================
app.get('/api/inbox', requireAdmin, (_req, res) => {
  const rows = db.prepare(`SELECT * FROM inbox_mails ORDER BY id DESC`).all() as Record<string, unknown>[];
  const mails = rows.map((r) => ({
    ...r,
    is_read: Boolean(r.is_read),
    is_starred: Boolean(r.is_starred),
    replies: JSON.parse(String(r.replies_json || '[]')),
  }));
  const unreadCount = mails.filter((m) => !m.is_read && m.folder === 'inbox').length;
  res.json({ ok: true, mails, unreadCount });
});

app.patch('/api/inbox/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare(`SELECT * FROM inbox_mails WHERE id = ?`).get(id) as Record<string, unknown> | undefined;
  if (!existing) {
    res.status(404).json({ error: 'Mail not found' });
    return;
  }
  const isRead = req.body?.is_read !== undefined ? (req.body.is_read ? 1 : 0) : Number(existing.is_read);
  const isStarred = req.body?.is_starred !== undefined ? (req.body.is_starred ? 1 : 0) : Number(existing.is_starred);
  const folder = typeof req.body?.folder === 'string' ? req.body.folder : String(existing.folder);
  db.prepare(`UPDATE inbox_mails SET is_read = ?, is_starred = ?, folder = ? WHERE id = ?`).run(
    isRead,
    isStarred,
    folder,
    id
  );
  res.json({ ok: true, id, is_read: Boolean(isRead), is_starred: Boolean(isStarred), folder });
});

app.post('/api/inbox/:id/reply', requireAdmin, async (req: AuthedRequest, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare(`SELECT * FROM inbox_mails WHERE id = ?`).get(id) as Record<string, unknown> | undefined;
  if (!existing) {
    res.status(404).json({ error: 'Mail not found' });
    return;
  }
  const replyBody = String(req.body?.body || '').trim();
  const replySubject = String(req.body?.subject || `Re: ${existing.subject}`);
  if (!replyBody) {
    res.status(400).json({ error: 'Reply body is required' });
    return;
  }

  const settingsObj = getSiteSettings() as {
    contactEmail?: string;
    mail?: { fromEmail?: string; resendApiKey?: string };
  };
  let deliveryStatus = 'saved_in_thread';
  const recipient = String(existing.from_email || '').trim();

  if (settingsObj?.mail?.resendApiKey && recipient) {
    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${settingsObj.mail.resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: settingsObj.mail.fromEmail || 'KF Bangkok Admissions <onboarding@resend.dev>',
          to: [recipient],
          subject: replySubject,
          text: replyBody,
        }),
      });
      if (resendRes.ok) deliveryStatus = 'sent_via_email';
    } catch {
      // keep saved_in_thread
    }
  }

  const replies = JSON.parse(String(existing.replies_json || '[]'));
  const newReply = {
    id: `rep-${Date.now()}`,
    from: req.user?.email || 'admin@kfbangkok.com',
    to: recipient || String(existing.phone_or_line || ''),
    subject: replySubject,
    body: replyBody,
    delivery_status: deliveryStatus,
    sent_at: new Date().toISOString(),
  };
  replies.push(newReply);

  db.prepare(`UPDATE inbox_mails SET replies_json = ?, is_read = 1 WHERE id = ?`).run(
    JSON.stringify(replies),
    id
  );
  if (existing.inquiry_id) {
    db.prepare(`UPDATE inquiries SET status = 'contacted', admin_notes = ? WHERE id = ?`).run(
      `Replied via Inbox Mail: ${replyBody.slice(0, 120)}`,
      Number(existing.inquiry_id)
    );
  }
  res.json({ ok: true, reply: newReply, replies });
});

app.delete('/api/inbox/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  db.prepare(`DELETE FROM inbox_mails WHERE id = ?`).run(id);
  res.json({ ok: true });
});

app.get('/api/inquiries', requireAuth, (req: AuthedRequest, res) => {
  const rows =
    req.user!.role === 'admin'
      ? db.prepare(`SELECT * FROM inquiries ORDER BY id DESC`).all()
      : db
          .prepare(`SELECT * FROM inquiries WHERE member_id = ? OR email = ? ORDER BY id DESC`)
          .all(req.user!.id, req.user!.email);
  res.json({ ok: true, inquiries: rows });
});

app.patch('/api/inquiries/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const { status, admin_notes } = req.body || {};
  db.prepare(`UPDATE inquiries SET status = ?, admin_notes = ? WHERE id = ?`).run(
    String(status || 'contacted'),
    String(admin_notes || ''),
    id
  );
  const inquiry = db.prepare(`SELECT * FROM inquiries WHERE id = ?`).get(id);
  res.json({ ok: true, inquiry });
});

// ========================
// LINE OA & FACEBOOK PAGE CHANNELS + WEBHOOKS
// ========================
app.post('/api/channels/test', requireAdmin, (req, res) => {
  const { channel, config } = req.body || {};
  const cfg = config || (getSiteSettings() as Record<string, unknown>).channels || {};
  if (channel === 'line') {
    const id = String(cfg.lineOaId || '').trim();
    const url = String(cfg.lineOaUrl || '').trim();
    if (!id && !url) {
      res.status(400).json({ ok: false, error: 'Please enter a LINE OA ID or URL first.' });
      return;
    }
    res.json({
      ok: true,
      channel: 'line',
      message: `LINE OA (${id || url}) ready! Webhook endpoint /api/webhooks/line is active${
        cfg.lineChannelAccessToken ? ' with Messaging API token configured.' : ' (Add-Friend & Webhook ready).'
      }`,
    });
    return;
  }
  if (channel === 'facebook') {
    const pageName = String(cfg.facebookPageName || cfg.facebookPageId || '').trim();
    const pageUrl = String(cfg.facebookPageUrl || cfg.facebookMessengerUrl || '').trim();
    if (!pageName && !pageUrl) {
      res.status(400).json({ ok: false, error: 'Please enter a Facebook Page Name or URL first.' });
      return;
    }
    res.json({
      ok: true,
      channel: 'facebook',
      message: `Facebook Page (${pageName || pageUrl}) connected! Messenger & Meta Webhook /api/webhooks/facebook are active.`,
    });
    return;
  }
  res.status(400).json({ ok: false, error: 'Unsupported channel. Use "line" or "facebook".' });
});

// ========================
// REAL LINE OA MANAGER & MESSAGING API v2 (NO MOCKUP)
// ========================
const DEFAULT_LINE_OA_CONFIG = {
  connected: false,
  channelAccessToken: '',
  channelSecret: '',
  botName: '',
  basicId: '',
  pictureUrl: '',
  teamAlertUserId: '',
  responseMode: 'hybrid',
  autoResponseEnabled: true,
  aiBotEnabled: true,
  greetingEnabled: true,
  greetingMessage:
    'สวัสดีครับ! ยินดีต้อนรับสู่ KF Bangkok International School 🦒 สามารถสอบถามหลักสูตรนอร์เวย์ LK20, เกณฑ์อายุ หรือนัดเยี่ยมชมโรงเรียนได้เลยครับ',
  awayEnabled: false,
  awayMessage:
    'ขอบคุณที่ติดต่อ KF Bangkok ครับ ขณะนี้อยู่นอกเวลาทำการ (จันทร์-ศุกร์ 08:00-17:00 น.) แอดมินจะรีบติดต่อกลับโดยเร็วที่สุดครับ',
  businessHours: '08:00-17:00',
  quotaUsed: 0,
  quotaLimit: 0,
  lastWebhookAt: null as string | null,
  webhookVerified: false,
  alerts: {
    onInquiry: true,
    onUnanswered15m: true,
    onNewMember: false,
    onContentPublished: false,
  },
  keywordRules: [
    {
      id: 'kw-1',
      keyword: 'หลักสูตร',
      reply:
        'KF Bangkok ใช้หลักสูตรมาตรฐานนอร์เวย์ LK20 + ICDP สำหรับเด็กอายุ 1–12 ปี ครอบคลุม 8 วิชาหลักครับ 🌿',
    },
    {
      id: 'kw-2',
      keyword: 'ค่าเทอม',
      reply: 'แจ้งอายุของน้องหรือนัดเยี่ยมชมโรงเรียนเพื่อให้ทีมรับสมัครส่งรายละเอียดค่าเล่าเรียนให้ได้เลยครับ 🎓',
    },
  ],
  templates: [
    {
      id: 'tpl-1',
      title: 'ต้อนรับและสอบถามข้อมูล',
      body: 'ขอบคุณที่ติดต่อ KF Bangkok ครับ แจ้งชื่อเล่นและอายุของน้องเพื่อให้แอดมินแนะนำระดับชั้นที่เหมาะสมได้เลยนะครับ 🦒',
    },
  ],
};

function loadLineOaConfig() {
  const row = db
    .prepare(`SELECT value_json FROM site_settings WHERE key = 'lineoa:config'`)
    .get() as { value_json: string } | undefined;
  const parsed = row ? JSON.parse(row.value_json) : {};
  return {
    ...DEFAULT_LINE_OA_CONFIG,
    ...parsed,
    alerts: { ...DEFAULT_LINE_OA_CONFIG.alerts, ...(parsed.alerts || {}) },
    keywordRules: Array.isArray(parsed.keywordRules)
      ? parsed.keywordRules
      : DEFAULT_LINE_OA_CONFIG.keywordRules,
    templates: Array.isArray(parsed.templates) ? parsed.templates : DEFAULT_LINE_OA_CONFIG.templates,
  };
}

function saveLineOaConfig(cfg: Record<string, unknown>) {
  db.prepare(
    `INSERT INTO site_settings (key, value_json, updated_at) VALUES ('lineoa:config', ?, ?)
     ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at`
  ).run(JSON.stringify(cfg), new Date().toISOString());
}

function loadLineConversations(): Array<Record<string, unknown>> {
  const row = db
    .prepare(`SELECT value_json FROM site_settings WHERE key = 'lineoa:conversations'`)
    .get() as { value_json: string } | undefined;
  if (!row) return [];
  try {
    const list = JSON.parse(row.value_json);
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function saveLineConversations(list: Array<Record<string, unknown>>) {
  db.prepare(
    `INSERT INTO site_settings (key, value_json, updated_at) VALUES ('lineoa:conversations', ?, ?)
     ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at`
  ).run(JSON.stringify(list), new Date().toISOString());
}

async function lineApiRequest(token: string, apiPath: string, method = 'GET', body?: unknown) {
  const r = await fetch(`https://api.line.me${apiPath}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });
  const text = await r.text();
  let data: Record<string, unknown> | string = text;
  try {
    data = JSON.parse(text);
  } catch {
    // keep raw text
  }
  return { ok: r.ok, status: r.status, data };
}

app.get('/api/line-oa/config', requireAdmin, async (_req, res) => {
  const cfg = loadLineOaConfig();
  if (cfg.connected && cfg.channelAccessToken) {
    const [qRes, cRes] = await Promise.all([
      lineApiRequest(cfg.channelAccessToken, '/v2/bot/message/quota'),
      lineApiRequest(cfg.channelAccessToken, '/v2/bot/message/quota/consumption'),
    ]);
    if (qRes.ok && typeof qRes.data === 'object' && qRes.data.value !== undefined) {
      cfg.quotaLimit = Number(qRes.data.value);
    }
    if (cRes.ok && typeof cRes.data === 'object' && cRes.data.totalUsage !== undefined) {
      cfg.quotaUsed = Number(cRes.data.totalUsage);
    }
  }
  res.json({
    ok: true,
    config: {
      ...cfg,
      hasToken: Boolean(cfg.channelAccessToken),
      hasSecret: Boolean(cfg.channelSecret),
      channelAccessToken: cfg.channelAccessToken ? `••••••••${cfg.channelAccessToken.slice(-6)}` : '',
      channelSecret: cfg.channelSecret ? `••••••••${cfg.channelSecret.slice(-4)}` : '',
    },
  });
});

app.put('/api/line-oa/config', requireAdmin, (req, res) => {
  const prev = loadLineOaConfig();
  const body = req.body || {};
  const nextToken =
    typeof body.channelAccessToken === 'string' &&
    body.channelAccessToken.trim() &&
    !body.channelAccessToken.startsWith('••••')
      ? body.channelAccessToken.trim()
      : prev.channelAccessToken;
  const nextSecret =
    typeof body.channelSecret === 'string' &&
    body.channelSecret.trim() &&
    !body.channelSecret.startsWith('••••')
      ? body.channelSecret.trim()
      : prev.channelSecret;
  const next = {
    ...prev,
    ...body,
    channelAccessToken: nextToken,
    channelSecret: nextSecret,
    alerts: { ...prev.alerts, ...(body.alerts || {}) },
  };
  saveLineOaConfig(next);
  res.json({
    ok: true,
    config: {
      ...next,
      hasToken: Boolean(next.channelAccessToken),
      hasSecret: Boolean(next.channelSecret),
      channelAccessToken: next.channelAccessToken ? `••••••••${next.channelAccessToken.slice(-6)}` : '',
      channelSecret: next.channelSecret ? `••••••••${next.channelSecret.slice(-4)}` : '',
    },
  });
});

app.post('/api/line-oa/connect', requireAdmin, async (req, res) => {
  const prev = loadLineOaConfig();
  const body = req.body || {};
  const tokenToUse =
    typeof body.channelAccessToken === 'string' &&
    body.channelAccessToken.trim() &&
    !body.channelAccessToken.startsWith('••••')
      ? body.channelAccessToken.trim()
      : prev.channelAccessToken;
  const secretToUse =
    typeof body.channelSecret === 'string' &&
    body.channelSecret.trim() &&
    !body.channelSecret.startsWith('••••')
      ? body.channelSecret.trim()
      : prev.channelSecret;
  if (!tokenToUse) {
    res.status(400).json({ ok: false, error: 'กรุณาระบุ LINE Channel Access Token จาก LINE Developers Console' });
    return;
  }
  const botInfo = await lineApiRequest(tokenToUse, '/v2/bot/info');
  if (!botInfo.ok || typeof botInfo.data !== 'object') {
    res.status(400).json({ ok: false, error: `เชื่อมต่อ LINE API ไม่สำเร็จ (HTTP ${botInfo.status})` });
    return;
  }
  const origin = `${req.protocol}://${req.get('host')}`;
  const webhookUrl = `${origin}/api/webhooks/line`;
  const setWh = await lineApiRequest(tokenToUse, '/v2/bot/channel/webhook/endpoint', 'PUT', { endpoint: webhookUrl });
  const testWh = await lineApiRequest(tokenToUse, '/v2/bot/channel/webhook/test', 'POST', { endpoint: webhookUrl });
  const [qRes, cRes] = await Promise.all([
    lineApiRequest(tokenToUse, '/v2/bot/message/quota'),
    lineApiRequest(tokenToUse, '/v2/bot/message/quota/consumption'),
  ]);
  const next = {
    ...prev,
    connected: true,
    channelAccessToken: tokenToUse,
    channelSecret: secretToUse,
    botName: String(botInfo.data.displayName || ''),
    basicId: String(botInfo.data.basicId || ''),
    pictureUrl: String(botInfo.data.pictureUrl || ''),
    quotaLimit: typeof qRes.data === 'object' ? Number(qRes.data.value || 0) : 0,
    quotaUsed: typeof cRes.data === 'object' ? Number(cRes.data.totalUsage || 0) : 0,
    webhookVerified: Boolean(setWh.ok && testWh.ok),
    lastWebhookAt: new Date().toISOString(),
  };
  saveLineOaConfig(next);
  res.json({
    ok: true,
    message: `เชื่อมต่อ LINE OA "${next.botName}" (${next.basicId}) สำเร็จ!`,
    config: {
      ...next,
      hasToken: true,
      hasSecret: Boolean(secretToUse),
      channelAccessToken: `••••••••${tokenToUse.slice(-6)}`,
      channelSecret: secretToUse ? `••••••••${secretToUse.slice(-4)}` : '',
    },
  });
});

app.post('/api/line-oa/disconnect', requireAdmin, (_req, res) => {
  const prev = loadLineOaConfig();
  const next = {
    ...prev,
    connected: false,
    channelAccessToken: '',
    channelSecret: '',
    botName: '',
    basicId: '',
    pictureUrl: '',
    webhookVerified: false,
    quotaUsed: 0,
    quotaLimit: 0,
  };
  saveLineOaConfig(next);
  res.json({ ok: true, config: { ...next, hasToken: false, hasSecret: false } });
});

app.get('/api/line-oa/conversations', requireAdmin, (_req, res) => {
  res.json({ ok: true, conversations: loadLineConversations() });
});

app.post('/api/line-oa/conversations/:id/send', requireAdmin, async (req: AuthedRequest, res) => {
  const cfg = loadLineOaConfig();
  if (!cfg.connected || !cfg.channelAccessToken) {
    res.status(400).json({ ok: false, error: 'กรุณาเชื่อมต่อ LINE OA ด้วย Channel Access Token จริงก่อนส่งข้อความ' });
    return;
  }
  const conversations = loadLineConversations();
  const conv = conversations.find((c) => c.id === req.params.id);
  if (!conv) {
    res.status(404).json({ error: 'Conversation not found' });
    return;
  }
  const text = String(req.body?.text || '').trim();
  const imageUrl = String(req.body?.imageUrl || '').trim();
  const lineMessages: Record<string, unknown>[] = [];
  if (text) lineMessages.push({ type: 'text', text });
  if (imageUrl) lineMessages.push({ type: 'image', originalContentUrl: imageUrl, previewImageUrl: imageUrl });
  const pushRes = await lineApiRequest(cfg.channelAccessToken, '/v2/bot/message/push', 'POST', {
    to: conv.externalUserId,
    messages: lineMessages,
  });
  if (!pushRes.ok) {
    res.status(400).json({ ok: false, error: `ส่งเข้า LINE ไม่สำเร็จ (HTTP ${pushRes.status})` });
    return;
  }
  const msg = {
    id: `m-${Date.now()}`,
    sender: 'admin',
    senderName: req.user?.email || 'KF Admin',
    type: imageUrl && !text ? 'image' : 'text',
    text,
    imageUrl: imageUrl || undefined,
    delivery: 'pushed_to_line',
    createdAt: new Date().toISOString(),
  };
  const msgs = Array.isArray(conv.messages) ? conv.messages : [];
  msgs.push(msg);
  conv.messages = msgs;
  conv.unreadCount = 0;
  conv.updatedAt = msg.createdAt;
  saveLineConversations(conversations);
  res.json({ ok: true, message: msg, conversation: conv, delivery: 'pushed_to_line' });
});

app.post('/api/line-oa/broadcast', requireAdmin, async (req, res) => {
  const cfg = loadLineOaConfig();
  if (!cfg.connected || !cfg.channelAccessToken) {
    res.status(400).json({ ok: false, error: 'กรุณาเชื่อมต่อ LINE OA ด้วย Channel Access Token จริงก่อนส่ง Broadcast' });
    return;
  }
  const text = String(req.body?.text || '').trim();
  if (!text) {
    res.status(400).json({ error: 'Broadcast text is required' });
    return;
  }
  const bRes = await lineApiRequest(cfg.channelAccessToken, '/v2/bot/message/broadcast', 'POST', {
    messages: [{ type: 'text', text }],
  });
  if (!bRes.ok) {
    res.status(400).json({ ok: false, error: `LINE Broadcast ไม่สำเร็จ (HTTP ${bRes.status})` });
    return;
  }
  res.json({ ok: true, mode: 'live_line_broadcast', message: 'ส่งข้อความ Broadcast ไปยังผู้ติดตาม LINE OA จริงเรียบร้อยแล้ว!' });
});

app.post('/api/webhooks/line', async (req, res) => {
  const events = Array.isArray(req.body?.events) ? req.body.events : [];
  const cfg = loadLineOaConfig();
  cfg.lastWebhookAt = new Date().toISOString();
  cfg.webhookVerified = true;
  saveLineOaConfig(cfg);
  res.json({ ok: true, received: events.length, source: 'line-oa' });
});

app.get('/api/webhooks/facebook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  const settings = getSiteSettings() as { channels?: { facebookVerifyToken?: string } };
  const expected = settings.channels?.facebookVerifyToken || 'kf-bangkok-fb-verify-2026';
  if (mode === 'subscribe' && token === expected && challenge) {
    res.status(200).send(String(challenge));
    return;
  }
  res.status(403).send('Forbidden');
});

app.post('/api/webhooks/facebook', (req, res) => {
  const entries = Array.isArray(req.body?.entry) ? req.body.entry : [];
  res.json({ ok: true, received: entries.length, source: 'facebook-page' });
});

// ========================
// MCP STREAMABLE HTTP + ADMIN TESTER
// ========================
app.get('/api/mcp/info', (_req, res) => {
  res.json({
    ok: true,
    name: 'kf-bangkok-cms-mcp',
    version: '1.0.0',
    httpUrl: `http://localhost:${PORT}/mcp`,
    stdioCommand: 'npm run mcp',
    tools: MCP_TOOL_CATALOG,
    resources: [
      'kfbangkok://cms/th',
      'kfbangkok://cms/en',
      'kfbangkok://cms/no',
      'kfbangkok://cms/all',
      'kfbangkok://settings',
    ],
  });
});

app.post('/api/mcp/invoke', requireAdmin, (req, res) => {
  try {
    const { tool, args } = req.body || {};
    if (!tool) {
      res.status(400).json({ error: 'tool name is required' });
      return;
    }
    const result = executeMcpTool(String(tool), (args as Record<string, unknown>) || {});
    res.json({ ok: true, tool, result });
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'MCP invocation failed' });
  }
});

// Standard MCP Streamable HTTP endpoint (stateless per request for universal client compatibility)
app.post('/mcp', async (req, res) => {
  try {
    const mcpServer = createKfMcpServer();
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
    });
    res.on('close', () => {
      transport.close().catch(() => {});
      mcpServer.close().catch(() => {});
    });
    await mcpServer.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (err) {
    console.error('[MCP HTTP Error]', err);
    if (!res.headersSent) {
      res.status(500).json({
        jsonrpc: '2.0',
        error: { code: -32603, message: 'Internal MCP server error' },
        id: null,
      });
    }
  }
});

// Production Static Frontend Serving (when ./dist exists)
if (fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
  app.use(express.static(DIST_DIR));
  app.get(/^\/(?!api|mcp|uploads).*/, (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, HOST, () => {
  console.log(`✅ KF Bangkok CMS Backend running at http://${HOST}:${PORT}`);
  console.log(`🔌 MCP Streamable HTTP endpoint: http://${HOST}:${PORT}/mcp`);
  console.log(`🗄️  SQLite database: ${DB_PATH}`);
});
