# KF Bangkok — 4-Language School Website, CMS Dashboard, Member Portal & MCP Server

> เว็บไซต์ **KF Bangkok** (*International Learning Programme from Norway*) แบบ Full-Stack พร้อมระบบ **4 ภาษา (`🇹🇭 TH` / `🇬🇧 EN` / `🇳🇴 NO` / `🇨🇳 ZH`)**, **Snowfall & Parallax**, **3D Interactive Kids (Three.js)**, **การ์ดสัตว์ 5 ค่านิยม Interactive**, **ระบบสมาชิกบุคคลทั่วไป**, **Admin CMS Dashboard**, ฐานข้อมูล **SQLite**, และ **MCP Server**

---

## ✨ ฟีเจอร์หลักทั้งหมด (Key Features)

1. **เว็บไซต์ 4 ภาษาเต็มรูปแบบ (`TH` / `EN` / `NO` / `ZH`)**
   - สลับภาษาได้ทันทีจากแถบเมนูด้านบน พร้อมจดจำภาษาใน `localStorage` และอัปเดต `<html lang>` + `<title>` อัตโนมัติ
2. **Visual Effects & 3D Interactive**
   - **Snowfall Effect (`SnowfallCanvas.tsx`):** หิมะนอร์เวย์โปรยปรายลู่ลมตามเมาส์ พร้อมปุ่ม `Snow ON / Snow OFF` มุมขวาล่าง
   - **Scroll & Mouse Parallax (`useParallax.ts`):** พื้นหลัง Hero, มาสคอต Wilhelm & Wilma และแบนเนอร์ภาพเคลื่อนไหวแบบมีมิติ
   - **3D Animation Kids (`Kids3DShowcase.tsx`):** สนามเด็กเล่น 3 มิติด้วย **Three.js** หมุนดูมุมมอง 3D ได้ คลิกที่ฉากเพื่อกระโดด และกดสลับท่าทาง (`โบกมือ / กระโดด / เต้นรำ`)
   - **5 Core Values Interactive Animal Cards (`CoreValueAnimalIllustration.tsx`):** การ์ดวาดสไตล์ Illustrator (จิ้งจอก, นกฮูก, กวางเรนเดียร์, หมี, กระต่าย) เอียง 3D ตามเมาส์และคลิกเปิดอ่านกิจกรรมในห้องเรียน
   - **Age & Grade Placement Finder:** เลือกวันเกิดบุตรหลานเพื่อตรวจสอบระดับชั้น (`Kindergarten 1–3` / `Grade 1–3`) อัตโนมัติ
3. **ระบบสมาชิกสำหรับบุคคลทั่วไป (`MemberPortalModal.tsx`)**
   - สมัครสมาชิกใหม่, เข้าสู่ระบบ, แก้ไขข้อมูลผู้ปกครอง/บุตรหลาน
   - **Auto-fill ฟอร์มนัดเยี่ยมชม:** เติมชื่อ เบอร์โทร/LINE และอีเมลในส่วน *"นัดเยี่ยมชมโรงเรียน / สอบถามข้อมูล"* ให้อัตโนมัติ
   - ติดตามสถานะการนัดเยี่ยมชม (`new` → `contacted` → `scheduled` → `enrolled`) ได้ในพื้นที่สมาชิก
4. **Full-Screen Admin CMS Dashboard (`AdminDashboard.tsx`)**
   - **Overview:** การ์ด KPI 4 ช่อง, Admissions Pipeline และ Quick Actions
   - **Visual Form Editor (`CmsVisualEditor.tsx`):** แก้ไขข้อความทุกส่วนบนหน้าเว็บได้ทั้ง 4 ภาษาผ่านฟอร์มใช้งานง่าย (ไม่ต้องเขียน JSON เอง) พร้อมโหมด `</> JSON` สำหรับขั้นสูง
   - **Site Settings & Effects:** เปิด/ปิด Snow, 3D Kids และแก้ไขแถบประกาศด้านบน 4 ภาษา
   - **Members CRUD & Inquiries Pipeline:** ค้นหา กรอง เปลี่ยนสิทธิ์สมาชิก และบันทึกโน้ตแอดมินในคิวนัดเยี่ยมชม
   - **MCP Tool Tester:** ทดสอบเรียกใช้ MCP Tools สดๆ จากหน้า Dashboard
5. **MCP Server (`@modelcontextprotocol/sdk`)**
   - รองรับทั้ง **Streamable HTTP** (`http://localhost:4000/mcp`) และ **Stdio** (`npm run mcp`)
   - มี **8 MCP Tools** และ **6 MCP Resources** สำหรับให้ AI Agent (Antigravity, Claude Desktop, Cursor) อ่านและแก้ไขเนื้อหา CMS, จัดการสมาชิก และอัปเดตคิวนัดเยี่ยมชม

---

## 🚀 วิธีติดตั้งและรันใช้งานบนเครื่อง (Quick Start)

### ความต้องการของระบบ
- **Node.js v22.0.0 ขึ้นไป** (ใช้ `node:sqlite` แบบ Built-in ไม่ต้องติดตั้ง Database Server แยก)

### 1. ติดตั้ง Dependencies
```bash
git clone https://github.com/candelaz2025/KFschool.git
cd KFschool
npm install
```

### 2. รันเซิร์ฟเวอร์พัฒนา (เปิด 2 Terminal)
```bash
# Terminal 1: Backend API + SQLite + MCP HTTP Server (พอร์ต 4000)
npm run server

# Terminal 2: Vite Frontend Dev Server (พอร์ต 5173, proxy /api และ /mcp ไปที่ :4000)
npm run dev
```

เปิดเบราว์เซอร์ไปที่: **http://localhost:5173/**

### 3. คำสั่งอื่นๆ ที่ใช้งานบ่อย
```bash
# รัน Standalone Stdio MCP Server
npm run mcp

# Build ไฟล์ Static สำหรับ Production (ผลลัพธ์อยู่ที่ ./dist)
npm run build
```

---

## 🔐 บัญชีทดสอบ (Demo Accounts)

ฐานข้อมูล SQLite (`server/data/kfbangkok.db`) จะสร้างบัญชีเริ่มต้นให้อัตโนมัติเมื่อเปิด Backend ครั้งแรก:

| บทบาท | Email | Password | สิทธิ์การใช้งาน |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@kfbangkok.com` | `admin1234` | เข้าหน้า **Admin CMS Dashboard** ปรับได้ทุกอย่าง |
| **Parent Member** | `parent@kfbangkok.com` | `parent1234` | เข้า **Member Portal**, แก้โปรไฟล์, ติดตามนัดเยี่ยมชม |

> **คำแนะนำสำหรับ Production:** กรุณาเปลี่ยนรหัสผ่านบัญชีทดสอบ และตั้งค่า `KF_JWT_SECRET` ใน Environment Variable ก่อนเปิดใช้งานจริง

---

## 🛠️ วิธีใช้งานแต่ละส่วน

### 1. การเข้าใช้งาน Admin CMS Dashboard
1. กดปุ่ม **สมาชิก** ที่แถบเมนูด้านบนขวา
2. กดปุ่มทางลัด **`Admin CMS (admin@kfbangkok.com)`** แล้วกด **เข้าสู่ระบบ**
3. กด **เปิดระบบ Admin CMS** (หรือปุ่ม **CMS** บน Navbar)
4. เลือกเมนูทางซ้ายเพื่อแก้ไขเนื้อหา 4 ภาษา, เปิด/ปิดเอฟเฟกต์, จัดการสมาชิก, ดูคิวนัดเยี่ยมชม หรือทดสอบ MCP

### 2. การใช้งานระบบสมาชิกสำหรับบุคคลทั่วไป
1. กดปุ่ม **สมาชิก** → แท็บ **สมัครสมาชิกใหม่**
2. กรอกชื่อ-นามสกุล, Email, รหัสผ่าน, เบอร์โทร/LINE และชื่อน้อง
3. เมื่อส่งฟอร์ม **"นัดเยี่ยมชมโรงเรียน / สอบถามข้อมูล"** ท้ายหน้าเว็บ รายการจะถูกบันทึกเข้า SQLite และแสดงสถานะในหน้าสมาชิกทันที

### 3. การเชื่อมต่อ AI Agent ผ่าน MCP Server
เพิ่มการตั้งค่านี้ใน MCP Client (เช่น Antigravity, Claude Desktop, Cursor):
```json
{
  "mcpServers": {
    "kf-bangkok-cms": {
      "url": "http://localhost:4000/mcp"
    }
  }
}
```
**MCP Tools ที่รองรับ (8 Tools):**
- `get_cms_content` / `update_cms_section` — อ่านและแก้ไขเนื้อหา 4 ภาษา (`th`, `en`, `no`, `zh`)
- `get_site_settings` / `update_site_settings` — อ่านและสลับเอฟเฟกต์ + แถบประกาศ
- `list_members` / `create_member` — ดูรายชื่อและสร้างสมาชิกใหม่
- `list_inquiries` / `update_inquiry_status` — ดูคิวและอัปเดตสถานะนัดเยี่ยมชม

---

## 🌐 การนำขึ้น Production Server จริง

สามารถดูคู่มือละเอียดแบบทีละขั้นตอนได้ในเอกสารที่แนบมาในโปรเจกต์:
- **eBook คู่มือติดตั้ง Production (HTML พร้อมพิมพ์เป็น PDF):** [`KF-Bangkok-Production-Server-eBook.html`](./KF-Bangkok-Production-Server-eBook.html)
- **eBook คู่มือติดตั้ง Production (Markdown):** [`KF-Bangkok-Production-Server-eBook.md`](./KF-Bangkok-Production-Server-eBook.md)
- **Developer Handoff:** [`HANDOFF.md`](./HANDOFF.md)
- **Agent Skill:** [`.agents/skills/kf-bangkok-cms/SKILL.md`](./.agents/skills/kf-bangkok-cms/SKILL.md)

### ตัวเลือกการ Deploy
- **Full-Stack (Ubuntu VPS + Nginx + PM2 + SSL):** เสิร์ฟ `./dist` ผ่าน Nginx และ Reverse Proxy `/api/` + `/mcp` ไปที่ `127.0.0.1:4000`
- **Cloud PaaS (Railway / Render):** Build ด้วย `npm install && npm run build`, Start ด้วย `npx tsx server/index.ts` และผูก Persistent Volume ที่ `/app/server/data`
- **Static Frontend Only (GitHub Pages / Netlify):** เปิด GitHub Pages จาก Branch `gh-pages` เพื่อออนไลน์หน้าเว็บได้ทันที

---

## 📁 โครงสร้างโปรเจกต์ (Project Structure)

```text
KFbangko/
├── server/
│   ├── index.ts                  # Express REST API + /mcp Streamable HTTP
│   ├── db.ts                     # SQLite schema & 4-language seed data
│   ├── auth.ts                   # scrypt password hashing & HMAC token auth
│   ├── mcp.ts                    # MCP Server (8 Tools & 6 Resources)
│   └── mcp-stdio.ts              # Standalone stdio MCP server
├── src/
│   ├── i18n/                     # 4-language translations (th, en, no, zh) & Context
│   ├── context/AuthContext.tsx   # Member authentication state
│   ├── hooks/useParallax.ts      # Scroll parallax hook
│   └── components/
│       ├── Navbar.tsx
│       ├── HeroAndIntro.tsx
│       ├── Kids3DShowcase.tsx    # Three.js interactive 3D kids playground
│       ├── WhoWeAreAndCurriculum.tsx
│       ├── CoreValuesAndTeachers.tsx
│       ├── CoreValueAnimalIllustration.tsx
│       ├── AdmissionAndAgeRange.tsx
│       ├── CalendarAndContact.tsx
│       ├── SnowfallCanvas.tsx
│       ├── MemberPortalModal.tsx
│       ├── AdminDashboard.tsx
│       └── CmsVisualEditor.tsx
├── public/images/                # Brand logos, mascots & campus map
├── KF-Bangkok-Production-Server-eBook.html
├── KF-Bangkok-Production-Server-eBook.md
├── HANDOFF.md
└── .agents/skills/kf-bangkok-cms/SKILL.md
```
