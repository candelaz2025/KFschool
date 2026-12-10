---
name: kf-bangkok-cms
description: Operate, customize, and maintain the KF Bangkok 4-language website (EN/ZH/TH/NO, prioritizing English and Chinese), Media & Icons Studio, SQLite CMS Backend, Member Portal, Admin Dashboard (with 4-language UI & interactive walkthrough), and MCP Server. Use when editing KF Bangkok content, customizing images/icons, running the production server or MCP server, or deploying.
---

# KF Bangkok Website & CMS Skill

Use this skill when working in the KF Bangkok repository (`/Users/candelaz/Desktop/KFbangko`, GitHub: `https://github.com/candelaz2025/KFschool`).

## Architecture Map
- **Frontend (`src/`)**: React 19 + TypeScript + Vite + Tailwind CSS v4 + Three.js (`Kids3DShowcase.tsx`), Snowfall (`SnowfallCanvas.tsx`), Parallax (`useParallax.ts`), 5 Core Values Illustrator Animal Cards (`CoreValueAnimalIllustration.tsx`), and Official Content Sections (`OfficialSections.tsx`).
- **4-Language i18n (`src/i18n/` & `src/data/`)**:
  - `translations.ts` (`en` default, `zh` prioritized, `th`, `no`) + `LanguageContext.tsx` (hydrates `content` and `settings.media` from `/api/cms`).
  - `adminUiTranslations.ts` — 4-language Admin Dashboard UI dictionary (`EN / 中文 / TH / NO`).
  - `src/data/officialContent.ts` — Welcome Message, KF Bangkok Story, Nutrition/PM2.5/Safeguarding, Barnehage & Barneskole 8 Core Subjects, Community/News/Quotes, Serve & 8 Prayer Requests.
- **Admin Dashboard (`src/components/AdminDashboard.tsx`)**: Full-screen CMS with 4-language UI switcher, 7-step Interactive Walkthrough, `CmsVisualEditor.tsx`, 22-slot **Media & Icons Studio** (`POST /api/upload`), Site Settings, Members CRUD, Inquiries pipeline, User Guide, and MCP Tool Tester.
- **Member Portal (`src/components/MemberPortalModal.tsx`)**: Public registration, login, profile editor, inquiry autofill, and inquiry status tracker (`src/context/AuthContext.tsx`).
- **Production Backend & MCP (`server/`)**:
  - `server/db.ts` — `node:sqlite` database at `server/data/kfbangkok.db`
  - `server/auth.ts` — HMAC token signing & `scrypt` password hashing
  - `server/index.ts` — Express REST API, `/api/upload` (`server/data/uploads/`), `/mcp` Streamable HTTP, and production `./dist` static SPA serving (`0.0.0.0:${PORT}`)
  - `server/mcp.ts` & `server/mcp-stdio.ts` — 8 MCP tools & 6 MCP resources

## Standard Operating Commands
1. **Production Single-Process Server (serves `./dist` + `/api` + `/mcp` + `/uploads`)**:
   ```bash
   npm run build && npm start
   ```
2. **Local Development (2 Terminals)**:
   ```bash
   npm run server   # Port 4000
   npm run dev      # Port 5173 (proxies /api, /mcp, /uploads)
   ```
3. **Run Standalone Stdio MCP Server**:
   ```bash
   npm run mcp
   ```

## Common Workflows
- **Updating Site Copy via MCP**: Use `get_cms_content` (`lang`: `en | zh | th | no`, `section`) then `update_cms_section` with the updated JSON object.
- **Syncing `translations.ts` changes to SQLite**: Run `npx tsx -e "import { initDatabase, saveCmsContent } from './server/db.ts'; import { translations } from './src/i18n/translations.ts'; initDatabase(); for (const l of ['en','zh','th','no']) saveCmsContent(l, translations[l], 'sync');"`
- **Customizing Images/Icons**: Use the Admin Dashboard → `Media & Icons` tab (`POST /api/upload` + `PUT /api/settings`).

## Reference Documentation in Repo
- `README.md` & `HANDOFF.md`
- `KF-Bangkok-Production-Server-eBook.md` / `.html`
- `KF-Bangkok-Admin-CMS-User-Guide-eBook.pdf` (Thai) & `KF-Bangkok-Admin-CMS-User-Guide-EN-eBook.pdf` (English with screenshots)
