# KF Bangkok Website, CMS, Member Portal, Inbox Mail, LINE OA & MCP — Developer Handoff

## 1. Project Overview
Full-stack web application for **KF Bangkok International Learning Programme** (*from Norway to Bangkok*, ages 1–12), aligned with the official KF Bangkok Content Structure and deployed live on **Cloudflare Workers + KV** and **GitHub Pages**.

- **Live Production URL (Cloudflare Worker):** `https://kf-bangkok.sorachetkevin.workers.dev/`
- **GitHub Repository:** `https://github.com/candelaz2025/KFschool` (`main` + `gh-pages`)
- **Cloudflare Worker:** `kf-bangkok` (Account: `Sorachetkevin@gmail.com's Account`, KV Namespace: `kf-bangkok-kv` / `73c8c6adc7584836b5ca9e570296d158`)
- **Primary Languages:** **English (`EN`, default)** & **Chinese (`中文 / ZH`)**, with full support for **Thai (`TH`)** and **Norwegian (`NO`)** across both the public site and Admin Dashboard UI — plus **Admin ON/OFF visibility toggles** per language.

### Key Capabilities
- **4-Language System (`EN` / `ZH` / `TH` / `NO`) + Admin Display Toggles**:
  - English (`EN`) default, Chinese (`中文`) prioritized second, with Thai (`TH`) and Norwegian (`NO`).
  - Admin can toggle any language **ON / OFF** in **Admin CMS → Settings & Effects → Website Display Languages** (`settings.enabledLanguages`), with automatic fallback if the active language is disabled (`src/components/Navbar.tsx`, `src/i18n/LanguageContext.tsx`).
- **Official School Content Sections**:
  - **Hero & Intro (`src/components/HeroAndIntro.tsx`)**: *"Hei! Velkommen til KF Familien!"*, Wilhelm & Wilma mascots with scroll parallax.
  - **3D Interactive Kids Playground (`src/components/Kids3DShowcase.tsx`)**: Three.js Nordic snow island with 3 animated 3D kids (`Wave`, `Jump`, `Dance`) + **Snowfall Canvas** (`src/components/SnowfallCanvas.tsx`, bottom-left toggle).
  - **Welcome Message & KF Bangkok Story (`src/components/OfficialSections.tsx`, `src/data/officialContent.ts`)**: Welcome from Pastor Thanon Chanchitsopon & Board of Directors (Psalms 127:3–4), growth story (Aug 2024 16 students → 40+ students).
  - **Who We Are & ICDP (`src/components/WhoWeAreAndCurriculum.tsx`)**: *"There are no difficult children, only difficult situations involving children."*
  - **Nutrition, Air Quality & Child Safeguarding (`src/components/OfficialSections.tsx`)**: 3 organic daily meals, PM2.5 > 100 strict indoor policy, Hygiene, Child Safeguarding (CPA B.E. 2546 & UNCRC).
  - **Norwegian Curriculum LK20 (`Barnehage` & `Barneskole`)**: HEI Toolkit, 4 Learning Themes, and 8 Core Subjects.
  - **5 Core Values Interactive Animal Cards (`src/components/CoreValueAnimalIllustration.tsx`)**: Fox (Creativity), Owl (Quality), Reindeer (Truth), Bear Cub (Goodness), Bunny (Forgiveness).
  - **AI Floating Icon Mascot Chat (`src/components/FloatingMascotChat.tsx`)**: Bottom-right Wilhelm AI mascot chat widget supporting 4 languages, quick-prompt chips, campus visit handoff, and 1-click **LINE OA** & **Facebook Messenger** buttons (configurable from Admin).
- **Full-Screen Admin CMS Dashboard (`src/components/AdminDashboard.tsx`)**:
  - **4-Language Admin UI Switcher (`EN / 中文 / TH / NO`)** in the Dashboard header.
  - **Admin Onboarding Welcome & Progress Checklist + 7-Step Interactive Walkthrough**: Persisted in `localStorage`, tracks 4 milestones automatically and links directly to the 7-step guided tour.
  - **Inbox Mail System (`src/components/AdminInboxPanel.tsx`)**: Full 2-pane Email Client inside Admin CMS (`Inbox / Unread / Starred / Archived`), automatically populated whenever a parent submits **"Book a Campus Tour / Inquiry"** (`POST /api/inquiries`), with 4-language **Quick Reply Templates**, thread logging, automatic inquiry status sync (`contacted`), and optional real email dispatch via **Resend API**.
  - **LINE OA Live Chat & LINE OA Manager (`src/components/AdminLineOaPanel.tsx`)**:
    - **Omnichannel Live Chat (LINE OA + Messenger)**: Open/Closed tabs, search, Broadcast to followers (`POST /v2/bot/message/broadcast`), channel & assignee filters, Bot ON/OFF per room, **AI Draft Reply**, Image attachment, and `/` Quick Reply Templates.
    - **LINE OA Manager (Real LINE Messaging API v2)**: Connect real Channel Access Token (`GET /v2/bot/info`), auto-configure & test Webhook (`PUT /v2/bot/channel/webhook/endpoint`, `POST /v2/bot/channel/webhook/test`), live Monthly Quota bar (`/v2/bot/message/quota`), Response Mode (`Hybrid / Bot / Manual`), **Auto-Response Keywords**, **AI Bot**, **Greeting Message** (`follow` event), **Away Message**, and Team Alerts.
  - **SEO & Keyword Optimizer (`src/components/AdminSeoAndChannelsPanel.tsx`)**: Live SEO Health Score (0–100), Google SERP Preview, Target Keyword Manager + one-click 4-language suggestions, Open Graph, Canonical, Robots, GA4/GSC, and live **Schema.org JSON-LD (`@graph`: School + WebSite + BreadcrumbList)** injection into `<head>`.
  - **AI Chat, LINE OA & Facebook Page Settings (`src/components/AdminSeoAndChannelsPanel.tsx`)**: Configure mascot avatar/name/welcome messages, LINE OA & Facebook Page/Messenger URLs, webhooks, and live connection testers.
  - **Visual Content Editor (`CmsVisualEditor.tsx`)**, **22-slot Media & Icons Studio**, **Settings & Effects**, **Members CRUD**, **Inquiries Pipeline**, **MCP Tool Tester**, and **User Guide**.
- **Public Member Portal (`src/components/MemberPortalModal.tsx`)**:
  - Public registration/sign-in, profile editor, inquiry autofill, real-time inquiry tracker, **Member Onboarding Checklist (4 milestones + progress bar)**, and **Interactive 4-Step Member Walkthrough** (auto-launches for new signups, replayable anytime).
- **Production Backend & MCP (`server/index.ts`, `server/db.ts`, `server/mcp.ts`, `Dockerfile`)**:
  - Express 5 + Node.js built-in `node:sqlite` (`server/data/kfbangkok.db`) for self-hosted Node/Docker deployments, mirrored on Cloudflare Workers (`kf-bangkok`) + KV (`kf-bangkok-kv`).

---

## 2. Quick Start (Local, Production & Cloudflare)

### Prerequisites
- **Node.js v22+** (uses built-in `node:sqlite`; tested on Node `v24.22.3`)

### Install & Build
```bash
npm install
npm run build
```

### Deploy Frontend Update to Live Cloudflare Site
The Cloudflare Worker `kf-bangkok` proxies static frontend assets from GitHub Pages (`gh-pages` branch) and serves `/api/*`, `/mcp`, and `/uploads/*` directly from Cloudflare KV:
```bash
npm run build
git add . && git commit -m "your message" && git push origin main
cd dist && git init -b gh-pages && git add . && git commit -m "deploy" && git push -f https://github.com/candelaz2025/KFschool.git gh-pages && rm -rf .git
```

### Run Local Single-Process Server
```bash
KF_JWT_SECRET="your-strong-random-secret" PORT=4000 npm start
```

---

## 3. Demo Accounts (Seeded Automatically)
| Role | Email | Password | Capabilities |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@kfbangkok.com` | `admin1234` | Full-screen Admin CMS, Inbox Mail, LINE OA Chat & Manager, SEO Optimizer, Media Studio, Language Toggles, Member CRUD, MCP Tester |
| **Parent** | `parent@kfbangkok.com` | `parent1234` | Member Portal, Member Onboarding & 4-Step Tour, Profile editing, Inquiry autofill & status tracking |

---

## 4. API & Webhook Reference

### Core CMS, Auth & Settings
- `GET /api/health` — Backend health check
- `GET /api/cms` / `GET /api/cms/:lang` — 4-language CMS content + `settings` (`media`, `seo`, `aiChat`, `channels`, `mail`, `enabledLanguages`)
- `PATCH /api/cms/:lang/:section` — Admin-only section update
- `PUT /api/settings` — Admin-only global settings update
- `POST /api/upload` — Admin-only image upload (`/uploads/...`)
- `POST /api/auth/register` / `POST /api/auth/login` / `GET /api/auth/me` / `PUT /api/auth/profile`
- `GET/POST/PATCH/DELETE /api/members` — Admin-only member management
- `POST /api/inquiries` / `GET /api/inquiries` / `PATCH /api/inquiries/:id` — Campus Tour inquiries (auto-creates Inbox Mail record!)

### Inbox Mail System
- `GET /api/inbox` — Admin-only list of inbox mails + `unreadCount`
- `PATCH /api/inbox/:id` — Mark read/unread, toggle star, archive/restore
- `POST /api/inbox/:id/reply` — Reply to parent (logs in thread, updates inquiry to `contacted`, optionally sends real email via Resend API)
- `DELETE /api/inbox/:id` — Delete mail

### LINE OA Live Chat, Real Messaging API v2 & Webhooks
- `GET/PUT /api/line-oa/config` — Read/update LINE OA Manager settings (mode, keywords, AI bot, greeting/away, alerts, templates)
- `POST /api/line-oa/connect` — Verify real LINE Channel Access Token (`/v2/bot/info`), set & test Webhook URL, fetch monthly quota
- `POST /api/line-oa/disconnect` — Disconnect LINE OA token
- `GET /api/line-oa/conversations` — List omnichannel chat conversations
- `POST /api/line-oa/conversations/simulate` — Simulate incoming message + auto-reply test
- `POST /api/line-oa/conversations/:id/send` — Send text/image reply (calls real LINE Push API `/v2/bot/message/push` for real LINE users)
- `PATCH /api/line-oa/conversations/:id` — Update status (`open`/`closed`), assignee, `botActive`, `unreadCount`
- `POST /api/line-oa/broadcast` — Broadcast message to all LINE OA followers (`/v2/bot/message/broadcast`)
- `POST /api/webhooks/line` — Real LINE Developers Webhook endpoint (profiles, Greeting on `follow`, Keyword Auto-Reply, AI Bot Reply)
- `GET/POST /api/webhooks/facebook` — Meta / Facebook Messenger Webhook verification & receiver
- `POST /api/channels/test` — Test LINE OA / Facebook Page connection

### MCP Server (`/mcp` or `npm run mcp`)
- **8 Tools:** `get_cms_content`, `update_cms_section`, `get_site_settings`, `update_site_settings`, `list_members`, `create_member`, `list_inquiries`, `update_inquiry_status`

---

## 5. Reference eBooks & Guides
- **Full Illustrated Admin CMS eBook (10 Live Cloudflare Screenshots):** `KF-Bangkok-Admin-CMS-Full-Illustrated-eBook.pdf`
- **Production Deployment eBook:** `KF-Bangkok-Production-Server-eBook.html` & `KF-Bangkok-Production-Server-eBook.md`
- **Admin CMS User Guide (Thai & English PDFs):** `KF-Bangkok-Admin-CMS-User-Guide-eBook.pdf`, `KF-Bangkok-Admin-CMS-User-Guide-EN-eBook.pdf`
