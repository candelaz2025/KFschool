import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import {
  db,
  getAllCmsContent,
  getCmsContentByLang,
  getSiteSettings,
  hashPassword,
  patchCmsSection,
  saveSiteSettings,
} from './db.ts';
import type { Language } from '../src/i18n/translations.ts';

export const MCP_TOOL_CATALOG = [
  {
    name: 'get_cms_content',
    description: 'Read KF Bangkok CMS content for a language (th, en, no) or specific section.',
    exampleArgs: { lang: 'th', section: 'hero' },
  },
  {
    name: 'update_cms_section',
    description: 'Update any CMS section (hero, intro, curriculum, coreValues, teachers, admission, calendar, contact, etc.) in th/en/no.',
    exampleArgs: { lang: 'th', section: 'empowered', dataJson: '{"eyebrow":"Every Child Matters","heading":"เด็กทุกคนได้รับพลังแห่งการเติบโต","subheading":"อัปเดตผ่าน MCP เรียบร้อยแล้ว!"}' },
  },
  {
    name: 'get_site_settings',
    description: 'Read global website settings (snow effect, 3D kids visibility, announcement banner, contact info).',
    exampleArgs: {},
  },
  {
    name: 'update_site_settings',
    description: 'Update global website settings such as snow default, 3D kids showcase, or announcement banner.',
    exampleArgs: { snowEnabledDefault: true, show3DKids: true, announcementEnabled: true },
  },
  {
    name: 'list_members',
    description: 'List registered KF Bangkok members (admins, teachers, parents).',
    exampleArgs: { role: 'all' },
  },
  {
    name: 'create_member',
    description: 'Create a new KF Bangkok member account (parent, teacher, or admin).',
    exampleArgs: {
      email: 'newparent@example.com',
      password: 'password123',
      fullName: 'New Parent',
      role: 'parent',
      phone: '089-000-1111',
      childName: 'Nong Leo',
      childGrade: 'Kindergarten 2 (4–5 yrs)',
    },
  },
  {
    name: 'list_inquiries',
    description: 'List campus tour / admission inquiries submitted from the website.',
    exampleArgs: { status: 'all' },
  },
  {
    name: 'update_inquiry_status',
    description: 'Update the status (new, contacted, scheduled, enrolled) and admin notes of an inquiry.',
    exampleArgs: { id: 1, status: 'scheduled', adminNotes: 'Scheduled visit for Friday 10:00 AM' },
  },
];

export function executeMcpTool(name: string, args: Record<string, unknown>): unknown {
  switch (name) {
    case 'get_cms_content': {
      const lang = (args.lang as Language | undefined) || 'th';
      const section = args.section as string | undefined;
      const content = getCmsContentByLang(lang);
      if (!content) return { error: `Language ${lang} not found` };
      if (section) {
        return { lang, section, data: content[section] ?? null };
      }
      return { lang, sections: Object.keys(content), data: content };
    }

    case 'update_cms_section': {
      const lang = args.lang as Language;
      const section = String(args.section);
      const parsed =
        typeof args.dataJson === 'string' ? JSON.parse(args.dataJson) : args.dataJson;
      const res = patchCmsSection(lang, section, parsed, 'mcp-agent');
      return { ok: true, ...res, section };
    }

    case 'get_site_settings': {
      return getSiteSettings();
    }

    case 'update_site_settings': {
      const partial: Record<string, unknown> = {};
      if (typeof args.snowEnabledDefault === 'boolean')
        partial.snowEnabledDefault = args.snowEnabledDefault;
      if (typeof args.show3DKids === 'boolean') partial.show3DKids = args.show3DKids;
      if (typeof args.announcementEnabled === 'boolean')
        partial.announcementEnabled = args.announcementEnabled;
      const announcementText: Record<string, string> = {};
      if (typeof args.announcementTh === 'string') announcementText.th = args.announcementTh;
      if (typeof args.announcementEn === 'string') announcementText.en = args.announcementEn;
      if (typeof args.announcementNo === 'string') announcementText.no = args.announcementNo;
      if (typeof args.announcementZh === 'string') announcementText.zh = args.announcementZh;
      if (Object.keys(announcementText).length > 0) {
        partial.announcementText = announcementText;
      }
      return saveSiteSettings(partial);
    }

    case 'list_members': {
      const role = (args.role as string) || 'all';
      const rows =
        role === 'all'
          ? db
              .prepare(
                `SELECT id, email, full_name, role, phone, child_name, child_grade, status, created_at FROM members ORDER BY id DESC`
              )
              .all()
          : db
              .prepare(
                `SELECT id, email, full_name, role, phone, child_name, child_grade, status, created_at FROM members WHERE role = ? ORDER BY id DESC`
              )
              .all(role);
      return { count: rows.length, members: rows };
    }

    case 'create_member': {
      const email = String(args.email || '').trim().toLowerCase();
      const password = String(args.password || 'member1234');
      const fullName = String(args.fullName || 'KF Member');
      const role = ['admin', 'teacher', 'parent'].includes(String(args.role))
        ? String(args.role)
        : 'parent';
      const now = new Date().toISOString();
      const info = db
        .prepare(
          `INSERT INTO members (email, password_hash, full_name, role, phone, child_name, child_grade, status, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, 'active', ?)`
        )
        .run(
          email,
          hashPassword(password),
          fullName,
          role,
          String(args.phone || ''),
          String(args.childName || ''),
          String(args.childGrade || ''),
          now
        );
      return { ok: true, id: Number(info.lastInsertRowid), email, fullName, role };
    }

    case 'list_inquiries': {
      const status = (args.status as string) || 'all';
      const rows =
        status === 'all'
          ? db.prepare(`SELECT * FROM inquiries ORDER BY id DESC`).all()
          : db.prepare(`SELECT * FROM inquiries WHERE status = ? ORDER BY id DESC`).all(status);
      return { count: rows.length, inquiries: rows };
    }

    case 'update_inquiry_status': {
      const id = Number(args.id);
      const status = String(args.status || 'contacted');
      const adminNotes = String(args.adminNotes || '');
      db.prepare(`UPDATE inquiries SET status = ?, admin_notes = ? WHERE id = ?`).run(
        status,
        adminNotes,
        id
      );
      const updated = db.prepare(`SELECT * FROM inquiries WHERE id = ?`).get(id);
      return { ok: true, inquiry: updated };
    }

    default:
      throw new Error(`Unknown MCP tool: ${name}`);
  }
}

export function createKfMcpServer(): McpServer {
  const server = new McpServer({
    name: 'kf-bangkok-cms-mcp',
    version: '1.0.0',
  });

  // Register MCP Resources
  (['th', 'en', 'no', 'zh'] as Language[]).forEach((lang) => {
    server.resource(`cms-${lang}`, `kfbangkok://cms/${lang}`, async () => ({
      contents: [
        {
          uri: `kfbangkok://cms/${lang}`,
          mimeType: 'application/json',
          text: JSON.stringify(getCmsContentByLang(lang), null, 2),
        },
      ],
    }));
  });

  server.resource('site-settings', 'kfbangkok://settings', async () => ({
    contents: [
      {
        uri: 'kfbangkok://settings',
        mimeType: 'application/json',
        text: JSON.stringify(getSiteSettings(), null, 2),
      },
    ],
  }));

  server.resource('cms-all', 'kfbangkok://cms/all', async () => ({
    contents: [
      {
        uri: 'kfbangkok://cms/all',
        mimeType: 'application/json',
        text: JSON.stringify(getAllCmsContent(), null, 2),
      },
    ],
  }));

  // Register MCP Tools
  server.tool(
    'get_cms_content',
    'Read KF Bangkok CMS content for a language (th, en, no, zh) or a specific section.',
    {
      lang: z.enum(['th', 'en', 'no', 'zh']).default('th'),
      section: z.string().optional(),
    },
    async (args) => ({
      content: [{ type: 'text', text: JSON.stringify(executeMcpTool('get_cms_content', args), null, 2) }],
    })
  );

  server.tool(
    'update_cms_section',
    'Update any section of KF Bangkok CMS content in th, en, no, or zh.',
    {
      lang: z.enum(['th', 'en', 'no', 'zh']),
      section: z.string(),
      dataJson: z.string().describe('JSON string for the updated section object'),
    },
    async (args) => ({
      content: [{ type: 'text', text: JSON.stringify(executeMcpTool('update_cms_section', args), null, 2) }],
    })
  );

  server.tool(
    'get_site_settings',
    'Get global KF Bangkok website settings (snow, 3D kids, announcement banner).',
    {},
    async () => ({
      content: [{ type: 'text', text: JSON.stringify(executeMcpTool('get_site_settings', {}), null, 2) }],
    })
  );

  server.tool(
    'update_site_settings',
    'Update global KF Bangkok website settings.',
    {
      snowEnabledDefault: z.boolean().optional(),
      show3DKids: z.boolean().optional(),
      announcementEnabled: z.boolean().optional(),
      announcementTh: z.string().optional(),
      announcementEn: z.string().optional(),
      announcementNo: z.string().optional(),
    },
    async (args) => ({
      content: [{ type: 'text', text: JSON.stringify(executeMcpTool('update_site_settings', args), null, 2) }],
    })
  );

  server.tool(
    'list_members',
    'List registered KF Bangkok members (admins, teachers, parents).',
    {
      role: z.enum(['all', 'admin', 'teacher', 'parent']).default('all'),
    },
    async (args) => ({
      content: [{ type: 'text', text: JSON.stringify(executeMcpTool('list_members', args), null, 2) }],
    })
  );

  server.tool(
    'create_member',
    'Create a new KF Bangkok member account.',
    {
      email: z.string().email(),
      password: z.string().min(4),
      fullName: z.string(),
      role: z.enum(['admin', 'teacher', 'parent']).default('parent'),
      phone: z.string().optional(),
      childName: z.string().optional(),
      childGrade: z.string().optional(),
    },
    async (args) => ({
      content: [{ type: 'text', text: JSON.stringify(executeMcpTool('create_member', args), null, 2) }],
    })
  );

  server.tool(
    'list_inquiries',
    'List campus visit and admission inquiries.',
    {
      status: z.enum(['all', 'new', 'contacted', 'scheduled', 'enrolled']).default('all'),
    },
    async (args) => ({
      content: [{ type: 'text', text: JSON.stringify(executeMcpTool('list_inquiries', args), null, 2) }],
    })
  );

  server.tool(
    'update_inquiry_status',
    'Update status and admin notes of an admission inquiry.',
    {
      id: z.number(),
      status: z.enum(['new', 'contacted', 'scheduled', 'enrolled']),
      adminNotes: z.string().optional(),
    },
    async (args) => ({
      content: [{ type: 'text', text: JSON.stringify(executeMcpTool('update_inquiry_status', args), null, 2) }],
    })
  );

  return server;
}
