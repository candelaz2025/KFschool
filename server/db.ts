import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { translations, Language } from '../src/i18n/translations.ts';

const DATA_DIR = path.resolve(process.cwd(), 'server', 'data');
fs.mkdirSync(DATA_DIR, { recursive: true });

export const DB_PATH = path.join(DATA_DIR, 'kfbangkok.db');
export const db = new DatabaseSync(DB_PATH);

export interface SiteMedia {
  logoBlue: string;
  logoWhite: string;
  heroBg: string;
  mascotWilhelm: string;
  mascotWilma: string;
  norwayBanner: string;
  curriculumAnimals: string;
  teachersPosterA: string;
  teachersPosterB: string;
  empoweredBanner: string;
  mascotEnrolment: string;
  mascotSun: string;
  campusMap: string;
  partnerNormisjon: string;
  partnerNexus: string;
  partnerKfskolen: string;
  partnerNxbangkok: string;
  valCreativity: string;
  valQuality: string;
  valTruth: string;
  valGoodness: string;
  valForgiveness: string;
}

export const DEFAULT_SITE_MEDIA: SiteMedia = {
  logoBlue: '/images/logo-blue.png',
  logoWhite: '/images/logo-white.png',
  heroBg: '/images/hero-kids.png',
  mascotWilhelm: '/images/mascot-wilhelm.webp',
  mascotWilma: '/images/mascot-wilma.webp',
  norwayBanner: '/images/norway-to-thailand.jpg',
  curriculumAnimals: '/images/curriculum-animals.webp',
  teachersPosterA: '/images/teachers-a.png',
  teachersPosterB: '/images/teachers-b.png',
  empoweredBanner: '/images/classroom-music.jpg',
  mascotEnrolment: '/images/mascot-enrolment.png',
  mascotSun: '/images/mascot-sun.png',
  campusMap: '/images/campus-map.png',
  partnerNormisjon: '/images/partner-normisjon.png',
  partnerNexus: '/images/partner-nexus.png',
  partnerKfskolen: '/images/partner-kfskolen.png',
  partnerNxbangkok: '/images/partner-nxbangkok.png',
  valCreativity: '',
  valQuality: '',
  valTruth: '',
  valGoodness: '',
  valForgiveness: '',
};

export interface SiteSettings {
  snowEnabledDefault: boolean;
  show3DKids: boolean;
  announcementEnabled: boolean;
  announcementText: {
    th: string;
    en: string;
    no: string;
    zh: string;
  };
  contactPhone: string;
  contactLine: string;
  contactEmail: string;
  media: SiteMedia;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  snowEnabledDefault: true,
  show3DKids: true,
  announcementEnabled: true,
  announcementText: {
    th: '🎉 เปิดรับสมัครนักเรียนปีการศึกษา 2025/2026 แล้ววันนี้! นัดเยี่ยมชมโรงเรียนได้เลย',
    en: '🎉 Enrolment for Academic Year 2025/2026 is now open! Book your campus visit today.',
    no: '🎉 Opptak for skoleåret 2025/2026 er åpent! Avtal et skolebesøk i dag.',
    zh: '🎉 2025/2026 学年现已开放报名！欢迎立即预约参观校园。',
  },
  contactPhone: '+66 97 345 2525',
  contactLine: '@KFBangkok',
  contactEmail: 'KFBangkok@nexusfellowship.com',
  media: DEFAULT_SITE_MEDIA,
};

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, key] = stored.split(':');
  if (!salt || !key) return false;
  const hashBuf = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(key, 'hex');
  if (hashBuf.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(hashBuf, keyBuf);
}

export function initDatabase() {
  db.exec(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS cms_content (
      lang TEXT PRIMARY KEY,
      content_json TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      updated_by TEXT DEFAULT 'system'
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value_json TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS members (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      full_name TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'parent',
      phone TEXT DEFAULT '',
      child_name TEXT DEFAULT '',
      child_grade TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'active',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      member_id INTEGER,
      parent_name TEXT NOT NULL,
      phone_or_line TEXT NOT NULL,
      email TEXT DEFAULT '',
      child_age TEXT DEFAULT '',
      message TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'new',
      admin_notes TEXT DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS inbox_mails (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      inquiry_id INTEGER,
      from_name TEXT NOT NULL,
      from_email TEXT DEFAULT '',
      phone_or_line TEXT DEFAULT '',
      to_email TEXT NOT NULL,
      programme TEXT DEFAULT '',
      subject TEXT NOT NULL,
      body TEXT NOT NULL,
      folder TEXT NOT NULL DEFAULT 'inbox',
      is_read INTEGER NOT NULL DEFAULT 0,
      is_starred INTEGER NOT NULL DEFAULT 0,
      delivery_status TEXT NOT NULL DEFAULT 'delivered_to_inbox',
      replies_json TEXT NOT NULL DEFAULT '[]',
      created_at TEXT NOT NULL
    );
  `);

  const now = new Date().toISOString();

  // Seed 4-language CMS content if empty
  const insertCms = db.prepare(
    `INSERT OR IGNORE INTO cms_content (lang, content_json, updated_at, updated_by) VALUES (?, ?, ?, ?)`
  );
  (['th', 'en', 'no', 'zh'] as Language[]).forEach((lang) => {
    insertCms.run(lang, JSON.stringify(translations[lang]), now, 'seed');
  });

  // Seed global site settings if empty
  const insertSetting = db.prepare(
    `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at) VALUES (?, ?, ?)`
  );
  insertSetting.run('global', JSON.stringify(DEFAULT_SITE_SETTINGS), now);

  // Seed default admin & demo parent member if not present
  const existingAdmin = db
    .prepare(`SELECT id FROM members WHERE email = ?`)
    .get('admin@kfbangkok.com');
  if (!existingAdmin) {
    db.prepare(
      `INSERT INTO members (email, password_hash, full_name, role, phone, child_name, child_grade, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      'admin@kfbangkok.com',
      hashPassword('admin1234'),
      'Kru Nuk (KF Admin)',
      'admin',
      '+66 97 345 2525',
      '',
      '',
      'active',
      now
    );
  }

  const existingParent = db
    .prepare(`SELECT id FROM members WHERE email = ?`)
    .get('parent@kfbangkok.com');
  if (!existingParent) {
    db.prepare(
      `INSERT INTO members (email, password_hash, full_name, role, phone, child_name, child_grade, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      'parent@kfbangkok.com',
      hashPassword('parent1234'),
      'คุณสมชาย ใจดี (Parent Member)',
      'parent',
      '081-234-5678',
      'น้องมายด์',
      'Kindergarten 3 (5–6 ปี)',
      'active',
      now
    );
  }
}

export function getAllCmsContent(): Record<Language, unknown> {
  const rows = db.prepare(`SELECT lang, content_json FROM cms_content`).all() as {
    lang: Language;
    content_json: string;
  }[];
  const result: Record<string, unknown> = {};
  for (const row of rows) {
    result[row.lang] = JSON.parse(row.content_json);
  }
  return result as Record<Language, unknown>;
}

export function getCmsContentByLang(lang: Language): Record<string, unknown> | null {
  const row = db
    .prepare(`SELECT content_json FROM cms_content WHERE lang = ?`)
    .get(lang) as { content_json: string } | undefined;
  return row ? JSON.parse(row.content_json) : null;
}

export function saveCmsContent(lang: Language, content: unknown, updatedBy = 'admin') {
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO cms_content (lang, content_json, updated_at, updated_by)
     VALUES (?, ?, ?, ?)
     ON CONFLICT(lang) DO UPDATE SET
       content_json = excluded.content_json,
       updated_at = excluded.updated_at,
       updated_by = excluded.updated_by`
  ).run(lang, JSON.stringify(content), now, updatedBy);
  return { lang, updated_at: now, updated_by: updatedBy };
}

export function patchCmsSection(
  lang: Language,
  section: string,
  sectionData: unknown,
  updatedBy = 'admin'
) {
  const current = getCmsContentByLang(lang) || { ...translations[lang] };
  const next = { ...current, [section]: sectionData };
  return saveCmsContent(lang, next, updatedBy);
}

export function getSiteSettings(): SiteSettings {
  const row = db
    .prepare(`SELECT value_json FROM site_settings WHERE key = 'global'`)
    .get() as { value_json: string } | undefined;
  if (!row) return DEFAULT_SITE_SETTINGS;
  const parsed = JSON.parse(row.value_json);
  return {
    ...DEFAULT_SITE_SETTINGS,
    ...parsed,
    announcementText: {
      ...DEFAULT_SITE_SETTINGS.announcementText,
      ...(parsed.announcementText || {}),
    },
    media: {
      ...DEFAULT_SITE_MEDIA,
      ...(parsed.media || {}),
    },
  };
}

export function saveSiteSettings(partial: Partial<SiteSettings>): SiteSettings {
  const current = getSiteSettings();
  const next: SiteSettings = {
    ...current,
    ...partial,
    announcementText: {
      ...current.announcementText,
      ...(partial.announcementText || {}),
    },
    media: {
      ...current.media,
      ...(partial.media || {}),
    },
  };
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO site_settings (key, value_json, updated_at)
     VALUES ('global', ?, ?)
     ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at`
  ).run(JSON.stringify(next), now);
  return next;
}
