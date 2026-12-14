---
name: kf-bangkok-cms
description: Operate, customize, and maintain the KF Bangkok 4-language website (EN/ZH/TH/NO with Admin display toggles), AI Floating Mascot Chat, Inbox Mail system, real LINE OA Live Chat & Manager (Messaging API v2), SEO & Keyword Optimizer, Media & Icons Studio, Member Portal & Admin Onboarding/Walkthroughs, SQLite/Cloudflare KV CMS Backend, and MCP Server.
---

# KF Bangkok Website, CMS, Inbox Mail & LINE OA Skill

Use this skill when working in the KF Bangkok repository (`/Users/candelaz/Desktop/KFbangko`, GitHub: `https://github.com/candelaz2025/KFschool`, Live Cloudflare Worker: `https://kf-bangkok.sorachetkevin.workers.dev/`).

## Architecture Map
- **Live Cloud Deployment**:
  - **Cloudflare Worker (`kf-bangkok`)** on account `c79dc9f9365e2e9eae757403631adc13` (`Sorachetkevin@gmail.com's Account`), bound to KV namespace `kf-bangkok-kv` (`73c8c6adc7584836b5ca9e570296d158`).
  - Serves `/api/*`, `/mcp`, `/uploads/*`, and `/api/webhooks/line|facebook` from Cloudflare KV, and proxies static frontend assets from GitHub Pages (`https://candelaz2025.github.io/KFschool/`, branch `gh-pages`).
- **Frontend (`src/`)**:
  - React 19 + TypeScript + Vite 6 + Tailwind CSS v4 + Three.js (`Kids3DShowcase.tsx`), Snowfall (`SnowfallCanvas.tsx`, bottom-left toggle), Parallax (`useParallax.ts`), 5 Core Values Animal Cards (`CoreValueAnimalIllustration.tsx`), Official Content (`OfficialSections.tsx`), and **AI Floating Mascot Chat** (`FloatingMascotChat.tsx`, bottom-right).
  - **4-Language i18n (`src/i18n/`)**: `translations.ts`, `LanguageContext.tsx` (hydrates CMS content, `settings.media`, `settings.seo` live `<head>` + Schema.org JSON-LD, `settings.aiChat`, `settings.channels`, `settings.mail`, and `settings.enabledLanguages` with auto-fallback), and `adminUiTranslations.ts`.
  - **Admin Dashboard (`src/components/AdminDashboard.tsx`)**:
    - 4-language UI switcher, **Admin Onboarding Checklist** + **7-Step Interactive Walkthrough**.
    - **Inbox Mail (`AdminInboxPanel.tsx`)**: 2-pane email client auto-populated from `#inquiry-form`, Quick Reply templates, inquiry sync, and optional Resend API settings.
    - **LINE OA Live Chat & Manager (`AdminLineOaPanel.tsx`)**: Omnichannel chat (AI Draft, Templates, Broadcast, Image send) + real LINE Messaging API v2 Manager (Token connect, Webhook sync/test, Monthly Quota, Keyword Auto-Reply, AI Bot, Greeting/Away messages).
    - **SEO & Keywords + AI Chat/LINE/FB Channels (`AdminSeoAndChannelsPanel.tsx`)**: Live SEO Score, Google SERP Preview, Keyword Manager, Schema.org JSON-LD, and channel testers.
    - **Settings & Effects**: Snow, 3D Kids, 4-language Announcement Banner, and **Website Display Languages (ON/OFF)** toggles.
    - **Visual Content Editor (`CmsVisualEditor.tsx`)**, **22-slot Media & Icons Studio**, **Members CRUD**, **Inquiries**, **MCP Tester**, and **User Guide**.
  - **Member Portal (`src/components/MemberPortalModal.tsx`)**: Public registration/login, profile editor, inquiry history, **Member Onboarding Checklist (4 milestones)**, and **Interactive 4-Step Member Walkthrough**.
- **Local Production Backend & MCP (`server/`)**:
  - `server/db.ts` (`node:sqlite` at `server/data/kfbangkok.db`, including `inbox_mails`), `server/auth.ts`, `server/index.ts`, `server/mcp.ts`, `server/mcp-stdio.ts`.

## Standard Operating Commands
1. **Build & Deploy Frontend to GitHub (`main` + `gh-pages` → updates live Cloudflare site)**:
   ```bash
   npm run build
   git add -A && git commit -m "update" && git push origin main
   (cd dist && git init -b gh-pages && git add . && git commit -m "deploy" && git push -f https://github.com/candelaz2025/KFschool.git gh-pages) && rm -rf dist/.git
   ```
2. **Run Local Single-Process Production Server**:
   ```bash
   npm run build && npm start
   ```
3. **Local Development (2 Terminals)**:
   ```bash
   npm run server   # Port 4000
   npm run dev      # Port 5173 (proxies /api, /mcp, /uploads)
   ```
4. **Standalone Stdio MCP Server**:
   ```bash
   npm run mcp
   ```

## Common Workflows
- **Updating Cloudflare Worker API**: Use the `cloudflare_cloudflare` MCP `execute` tool against account `c79dc9f9365e2e9eae757403631adc13`, script `kf-bangkok`, preserving KV binding `KF_KV` (`73c8c6adc7584836b5ca9e570296d158`).
- **Connecting Real LINE OA**: In Admin CMS → `LINE OA Chat & Manager` → `LINE OA Manager (Real API)`, paste a long-lived Channel Access Token and click **Configure & Test Webhook** (auto-sets `https://kf-bangkok.sorachetkevin.workers.dev/api/webhooks/line`).
- **Enabling Real Outbound Inbox Mail**: In Admin CMS → `Inbox Mail` → `Mail Settings`, configure Recipient Email and a Resend API Key (`re_...`).
- **Toggling Website Languages**: In Admin CMS → `Settings & Effects` → `Website Display Languages (ON / OFF)` → Save.

## Reference Documentation in Repo
- `README.md`, `HANDOFF.md`, `.agents/skills/kf-bangkok-cms/SKILL.md`
- `KF-Bangkok-Admin-CMS-Full-Illustrated-eBook.pdf`, `KF-Bangkok-Production-Server-eBook.html`, `KF-Bangkok-Admin-CMS-User-Guide-eBook.pdf`, `KF-Bangkok-Admin-CMS-User-Guide-EN-eBook.pdf`
