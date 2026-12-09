# KF Bangkok Website, CMS, Member Portal & MCP — Developer Handoff

## 1. Project Overview
Redesigned full-stack web application for **KF Bangkok** (*International Learning Programme from Norway* for children aged 3–9 in Bangkok), cloned and upgraded from `https://kfbangkok.com/`.

### Key Capabilities
- **4-Language Support (`TH` / `EN` / `NO` / `ZH`)**: Thai, English, Norwegian, and Simplified Chinese across all sections, interactive tools, Admin Dashboard, and backend CMS.
- **Visual Effects & 3D Interactive Scene**:
  - **Snowfall Effect**: Multi-depth canvas snowflakes with mouse-reactive wind (`src/components/SnowfallCanvas.tsx`) and floating `Snow ON / OFF` toggle.
  - **Scroll & Mouse Parallax**: Hero background, Wilhelm & Wilma mascots, and photo banners (`src/hooks/useParallax.ts`).
  - **3D Animation Kids**: Interactive Three.js Nordic snow playground with 3 animated 3D kids, orbit drag, click-jump, and `Wave` / `Jump` / `Dance` controls (`src/components/Kids3DShowcase.tsx`).
  - **5 Core Values Interactive Animal Cards**: Custom Illustrator-style SVG characters (Fox, Owl, Reindeer, Bear Cub, Bunny) with 3D mouse tilt, particle burst, and click-to-reveal classroom stories (`src/components/CoreValueAnimalIllustration.tsx`).
- **Full-Screen Admin CMS Dashboard** (`src/components/AdminDashboard.tsx` & `src/components/CmsVisualEditor.tsx`):
  - Overview KPIs, Admissions Pipeline breakdown, Visual Form Editor (no raw JSON required) + JSON toggle, Site Settings & Effects toggles, Members CRUD, Inquiries management, and live MCP Tool Tester.
- **Public Member Portal** (`src/components/MemberPortalModal.tsx` & `src/context/AuthContext.tsx`):
  - Parent/visitor registration, sign-in, profile editing, inquiry autofill on `#inquiry-form`, and real-time inquiry status tracking.
- **Backend API & SQLite Database** (`server/index.ts`, `server/db.ts`, `server/auth.ts`):
  - Built with Express 5 + Node.js built-in `node:sqlite` (`server/data/kfbangkok.db`).
- **MCP Server (`@modelcontextprotocol/sdk`)** (`server/mcp.ts`, `server/mcp-stdio.ts`):
  - Streamable HTTP endpoint at `http://localhost:4000/mcp` and stdio CLI via `npm run mcp`.

---

## 2. Quick Start (Local Development)

### Prerequisites
- **Node.js v22+** (uses built-in `node:sqlite`; tested on Node `v24.22.3`)

### Install & Run
```bash
npm install
```

Run **Frontend** and **Backend + MCP** in two terminals:
```bash
# Terminal 1: Backend REST API + SQLite + MCP HTTP Server (port 4000)
npm run server

# Terminal 2: Vite Frontend Dev Server (port 5173, proxies /api and /mcp to :4000)
npm run dev
```

Or run the **Standalone Stdio MCP Server**:
```bash
npm run mcp
```

### Production Build
```bash
npm run build
```
Static frontend output is generated in `./dist`.

---

## 3. Demo Accounts (Seeded Automatically)
| Role | Email | Password | Capabilities |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@kfbangkok.com` | `admin1234` | Full-screen Admin CMS Dashboard, Member CRUD, Inquiry pipeline, MCP tester |
| **Parent** | `parent@kfbangkok.com` | `parent1234` | Member Portal, profile editing, inquiry autofill & status tracking |

> **Security Note:** Change seeded passwords and set `KF_JWT_SECRET` in your production environment before deploying publicly.

---

## 4. API & MCP Reference

### REST API Endpoints (`http://localhost:4000`)
- `GET /api/health` — Backend health, SQLite path, MCP URL
- `GET /api/cms` / `GET /api/cms/:lang` — Public CMS content (`th`, `en`, `no`, `zh`) + `settings`
- `PATCH /api/cms/:lang/:section` — Admin-only section update
- `PUT /api/settings` — Admin-only global settings update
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

**Resources (5):**
- `kfbangkok://cms/th`, `kfbangkok://cms/en`, `kfbangkok://cms/no`, `kfbangkok://cms/zh`, `kfbangkok://cms/all`, `kfbangkok://settings`

**MCP Client Config Example:**
```json
{
  "mcpServers": {
    "kf-bangkok-cms": {
      "url": "http://localhost:4000/mcp"
    }
  }
}
```

---

## 5. Deployment Notes
- **Static Frontend Only** (GitHub Pages / Netlify / Cloudflare Pages): Runs seamlessly using bundled fallback translations (`src/i18n/translations.ts`). GitHub Actions workflow is included at `.github/workflows/deploy-pages.yml` and Netlify config at `netlify.toml`.
- **Full-Stack (Frontend + CMS + Member + MCP)**: Host the Node.js `server/index.ts` backend on a persistent Node host (Railway, Render, Fly.io, or VPS) with a persistent volume for `server/data/kfbangkok.db`, and serve `./dist` or proxy `/api` and `/mcp` to it.
