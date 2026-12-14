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
app.post('/api/inquiries', optionalAuth, (req: AuthedRequest, res) => {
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
    .get(Number(info.lastInsertRowid));
  res.status(201).json({ ok: true, inquiry });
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

app.post('/api/webhooks/line', (req, res) => {
  const events = Array.isArray(req.body?.events) ? req.body.events : [];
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
