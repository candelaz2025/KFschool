# KF Bangkok Website, CMS, Member Portal & MCP — Developer Handoff

## 1. Project Overview
Full-stack web application for **KF Bangkok International Learning Programme** (*from Norway to Bangkok*, ages 3–9), cloned, redesigned, and aligned with the official KF Bangkok Content Structure.

- **GitHub Repository:** `https://github.com/candelaz2025/KFschool` (`main` + `gh-pages`)
- **Primary Languages:** **English (`EN`, default)** & **Chinese (`中文 / ZH`)**, with full support for **Thai (`TH`)** and **Norwegian (`NO`)** across both the public site and the Admin Dashboard UI.

### Key Capabilities
- **4-Language System (`EN` / `ZH` / `TH` / `NO`)**:
  - English-medium international instruction highlighted as default (`getInitialLanguage()` defaults to `'en'`), with Chinese (`中文`) prioritized second in the Navbar switcher (`src/components/Navbar.tsx`).
- **Official School Content Sections**:
  - **Hero & Intro (`src/components/HeroAndIntro.tsx`)**: *"Hei! Velkommen til KF Familien!"*, Wilhelm & Wilma mascots with scroll parallax.
  - **3D Interactive Kids Playground (`src/components/Kids3DShowcase.tsx`)**: Three.js Nordic snow island with 3 animated 3D kids (`Wave`, `Jump`, `Dance`) + **Snowfall Canvas** (`src/components/SnowfallCanvas.tsx`).
  - **Welcome Message & KF Bangkok Story (`src/components/OfficialSections.tsx`, `src/data/officialContent.ts`)**: Welcome from Pastor Thanon Chanchitsopon & Board of Directors (Psalms 127:3–4), growth story (Aug 2024 16 students → 40+ students, Matthew 28:19–20).
  - **Who We Are & ICDP (`src/components/WhoWeAreAndCurriculum.tsx`)**: *"There are no difficult children, only difficult situations involving children."* (WHO-integrated, School–Home–Church cooperation).
  - **Nutrition, Air Quality & Child Safeguarding (`src/components/OfficialSections.tsx`)**: 3 organic daily meals, PM2.5 > 100 strict indoor policy, Hygiene, Child Safeguarding (CPA B.E. 2546 & UNCRC).
  - **Norwegian Curriculum LK20 (`Barnehage K1–K3` & `Barneskole G1–G3`)**: HEI Toolkit, 4 Learning Themes, and 8 Core Subjects (*English, Science, Maths, Thai Language, Physical Education, Arts/Crafts/Music, Social Studies, CREL*).
  - **5 Core Values Interactive Animal Cards (`src/components/CoreValueAnimalIllustration.tsx`)**: Fox (Creativity, Gen 1:27), Owl (Quality, 2 Tim 2:15), Reindeer (Truth, John 8:32), Bear Cub (Goodness, Ps 145:9), Bunny (Forgiveness, Eph 4:32) with 3D mouse tilt & optional custom icon override.
  - **Teachers, 6-Step Admissions, Age Placement Calculator, Academic Calendar, Community, Serve & 8 Prayer Requests (`ruksit@nexusfellowship.com`)**.
- **Full-Screen Admin CMS Dashboard (`src/components/AdminDashboard.tsx`, `src/i18n/adminUiTranslations.ts`)**:
  - **4-Language Admin UI Switcher (`EN / 中文 / TH / NO`)** in the Dashboard header.
  - **Overview KPIs & Admissions Pipeline**, **Visual Form Editor** (`src/components/CmsVisualEditor.tsx`) + JSON toggle.
  - **Media & Icons Studio (`media` tab)**: Customize all **22 website image & icon slots** via file upload (`POST /api/upload` → `/uploads/*`) or URL, with one-click reset.
  - **7-Step Interactive Walkthrough**: Guided tour stepping automatically across Overview, Content Editor, Media & Icons, Settings, Members, Inquiries, and MCP Server.
  - **User Guide Tab (`guide`)**, **Site Settings & Effects**, **Members CRUD**, **Inquiries Pipeline**, and **MCP Tool Tester**.
- **Public Member Portal (`src/components/MemberPortalModal.tsx` & `src/context/AuthContext.tsx`)**:
  - Parent/visitor registration, sign-in, profile editing, inquiry autofill on `#inquiry-form`, and real-time inquiry status tracking.
- **Production-Ready Single-Process Backend & SQLite (`server/index.ts`, `server/db.ts`, `server/auth.ts`, `Dockerfile`)**:
  - Express 5 + Node.js built-in `node:sqlite` (`server/data/kfbangkok.db`).
  - Serves `./dist` static frontend, `/api/*`, `/mcp`, and `/uploads/*` from a single Node process (`npm start`) bound to `0.0.0.0:${PORT}` (default `4000`).
- **MCP Server (`@modelcontextprotocol/sdk`)** (`server/mcp.ts`, `server/mcp-stdio.ts`):
  - Streamable HTTP at `/mcp` and stdio CLI via `npm run mcp`.

---

## 2. Quick Start (Local & Production)

### Prerequisites
- **Node.js v22+** (uses built-in `node:sqlite`; tested on Node `v24.22.3`)

### Install & Build
```bash
npm install
npm run build
```

### Run Single-Process Production Server (Recommended for Hosting)
```bash
KF_JWT_SECRET="your-strong-random-secret" PORT=4000 npm start
```
Serves frontend + `/api/*` + `/mcp` + `/uploads/*` on `http://0.0.0.0:4000` (or deploy via `Dockerfile`).

### Local Development (2 Terminals)
```bash
# Terminal 1: Backend REST API + SQLite + MCP HTTP Server (port 4000)
npm run server

# Terminal 2: Vite Frontend Dev Server (port 5173, proxies /api, /mcp, /uploads to :4000)
npm run dev
```

### Standalone Stdio MCP Server
```bash
npm run mcp
```

---

## 3. Demo Accounts (Seeded Automatically)
| Role | Email | Password | Capabilities |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@kfbangkok.com` | `admin1234` | Full-screen Admin CMS Dashboard, Media Studio, Member CRUD, Inquiry pipeline, MCP tester |
| **Parent** | `parent@kfbangkok.com` | `parent1234` | Member Portal, profile editing, inquiry autofill & status tracking |

> **Security Note:** Change seeded passwords and set `KF_JWT_SECRET` in your production environment before deploying publicly.

---

## 4. API & MCP Reference

### REST API Endpoints
- `GET /api/health` — Backend health, SQLite path, MCP URL
- `GET /api/cms` / `GET /api/cms/:lang` — Public CMS content (`en`, `zh`, `th`, `no`) + `settings` (including `media`)
- `PATCH /api/cms/:lang/:section` — Admin-only section update
- `PUT /api/settings` — Admin-only global settings & media update
- `POST /api/upload` — Admin-only image upload (returns `/uploads/...`)
- `POST /api/auth/register` / `POST /api/auth/login` / `GET /api/auth/me` / `PUT /api/auth/profile`
- `GET/POST/PATCH/DELETE /api/members` — Admin-only member management
- `POST /api/inquiries` / `GET /api/inquiries` / `PATCH /api/inquiries/:id`

### MCP Server (`http://localhost:4000/mcp` or `npm run mcp`)
**Tools (8):**
1. `get_cms_content` (`lang`, optional `section`)
2. `update_cms_section` (`lang`, `section`, `dataJson`)
3. `get_site_settings`
4. `update_site_settings` (`snowEnabledDefault`, `show3DKids`, `announcementEnabled`, `announcementTh/En/No/Zh`)
5. `list_members` (`role`: `all | admin | teacher | parent`)
6. `create_member` (`email`, `password`, `fullName`, `role`, `phone`, `childName`, `childGrade`)
7. `list_inquiries` (`status`: `all | new | contacted | scheduled | enrolled`)
8. `update_inquiry_status` (`id`, `status`, `adminNotes`)

---

## 5. Reference eBooks & Guides
- **Production Deployment eBook:** `KF-Bangkok-Production-Server-eBook.html` & `KF-Bangkok-Production-Server-eBook.md`
- **Admin CMS User Guide (Thai PDF):** `KF-Bangkok-Admin-CMS-User-Guide-eBook.pdf`
- **Admin CMS User Guide (English PDF with Screenshots):** `KF-Bangkok-Admin-CMS-User-Guide-EN-eBook.pdf`
