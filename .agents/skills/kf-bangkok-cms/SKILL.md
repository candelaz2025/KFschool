---
name: kf-bangkok-cms
description: Operate, customize, and maintain the KF Bangkok 4-language website (EN/ZH/TH/NO, prioritizing English and Chinese), official school content sections, SQLite CMS Backend, Member Portal, Admin Dashboard, and MCP Server. Use when editing KF Bangkok content, adding languages, running the CMS/MCP servers, or troubleshooting inquiries and deployments.
---

# KF Bangkok Website & CMS Skill

Use this skill when working in the KF Bangkok repository (`/Users/candelaz/Desktop/KFbangko`, GitHub: `https://github.com/candelaz2025/KFschool`).

## Architecture Map
- **Frontend (`src/`)**: React 19 + TypeScript + Vite + Tailwind CSS v4 + Three.js (`Kids3DShowcase.tsx`), Snowfall (`SnowfallCanvas.tsx`), Parallax (`useParallax.ts`), 5 Core Values Illustrator Animal Cards (`CoreValueAnimalIllustration.tsx`), and Official Content Sections (`OfficialSections.tsx`).
- **4-Language i18n (`src/i18n/` & `src/data/`)**:
  - `translations.ts` (`en` default, `zh` prioritized, `th`, `no`) + `LanguageContext.tsx` (hydrates from `/api/cms` when backend is online).
  - `src/data/officialContent.ts` — Welcome Message, KF Bangkok Story, Nutrition/PM2.5/Safeguarding, Barnehage & Barneskole 8 Core Subjects, Community/News/Quotes, Serve & 8 Prayer Requests.
- **Admin Dashboard (`src/components/AdminDashboard.tsx`)**: Full-screen CMS with `CmsVisualEditor.tsx` (form-based editing + JSON toggle), Site Settings, Members CRUD, Inquiries pipeline, and MCP Tool Tester.
- **Member Portal (`src/components/MemberPortalModal.tsx`)**: Public registration, login, profile editor, inquiry autofill, and inquiry status tracker (`src/context/AuthContext.tsx`).
- **Backend & MCP (`server/`)**:
  - `server/db.ts` — `node:sqlite` database at `server/data/kfbangkok.db`
  - `server/auth.ts` — HMAC token signing & `scrypt` password hashing
  - `server/index.ts` — Express REST API + `/mcp` Streamable HTTP transport (port `4000`)
  - `server/mcp.ts` & `server/mcp-stdio.ts` — 8 MCP tools & 6 MCP resources

## Standard Operating Commands
1. **Start Backend + MCP Server (port 4000)**:
   ```bash
   npm run server
   ```
2. **Start Vite Frontend (port 5173)**:
   ```bash
   npm run dev
   ```
   *(Note: `vite.config.ts` sets `base: './'` and ignores `**/server/**` so SQLite WAL writes do not trigger dev page reloads.)*
3. **Run Standalone Stdio MCP Server**:
   ```bash
   npm run mcp
   ```
4. **Typecheck & Production Build**:
   ```bash
   npm run build
   ```

## Common Workflows
- **Updating Site Copy via MCP**: Use `get_cms_content` (`lang`: `en | zh | th | no`, `section`) then `update_cms_section` with the updated JSON object.
- **Syncing `translations.ts` changes to SQLite**: Run `npx tsx -e "import { initDatabase, saveCmsContent } from './server/db.ts'; import { translations } from './src/i18n/translations.ts'; initDatabase(); for (const l of ['en','zh','th','no']) saveCmsContent(l, translations[l], 'sync');"`
- **Toggling Visual Effects via MCP**: Use `update_site_settings` to toggle `snowEnabledDefault`, `show3DKids`, or `announcementEnabled` and 4-language `announcementText`.

## Reference Documentation in Repo
- `README.md` — Full overview and quick-start guide
- `HANDOFF.md` — Developer & operator handoff specification
- `KF-Bangkok-Production-Server-eBook.md` / `KF-Bangkok-Production-Server-eBook.html` — 9-chapter production deployment eBook
