# KF Bangkok Production Deployment eBook
**คู่มือฉบับสมบูรณ์: การติดตั้ง ใช้งาน และนำระบบเว็บไซต์ 4 ภาษา, CMS Dashboard, Member Portal และ MCP Server ขึ้น Production Server จริง**

---

## สารบัญ (Table of Contents)
- **บทที่ 1:** ภาพรวมสถาปัตยกรรมระบบ (System Architecture)
- **บทที่ 2:** สิ่งที่ต้องเตรียมก่อนขึ้น Server จริง (Prerequisites & Environment)
- **บทที่ 3:** แนวทางที่ 1 — ติดตั้งบน Ubuntu VPS จริงด้วย Nginx + PM2 + SSL (แนะนำสำหรับ Full-Stack)
- **บทที่ 4:** แนวทางที่ 2 — ติดตั้งบน Cloud PaaS (Railway / Render) พร้อม Persistent Volume
- **บทที่ 3:** แนวทางที่ 3 — ออนไลน์เฉพาะหน้าเว็บ (Static Frontend บน GitHub Pages / Netlify / Cloudflare)
- **บทที่ 6:** การตั้งค่าความปลอดภัย (Security Hardening Checklist)
- **บทที่ 7:** การสำรองข้อมูล SQLite (Backup & Restore)
- **บทที่ 8:** การเชื่อมต่อ AI Agent ผ่าน MCP Server บน Production
- **บทที่ 9:** การตรวจสอบและแก้ปัญหาเบื้องต้น (Troubleshooting)

---

## บทที่ 1: ภาพรวมสถาปัตยกรรมระบบ (System Architecture)

ระบบ **KF Bangkok** ถูกออกแบบเป็น Full-Stack Web Application ที่มี 3 ส่วนหลักทำงานร่วมกัน:

1. **Frontend (React 19 + Vite 6 + Tailwind CSS v4 + Three.js)**
   - รองรับ 4 ภาษา: **ไทย (`th`)**, **อังกฤษ (`en`)**, **นอร์เวย์ (`no`)**, และ **จีน (`zh`)**
   - มาพร้อมเอฟเฟกต์ Snowfall Canvas, Scroll/Mouse Parallax, ฉาก 3D Interactive Kids (Three.js), การ์ดสัตว์ 5 ค่านิยม, Member Portal และ Admin CMS Dashboard
   - เมื่อสั่ง `npm run build` จะได้ไฟล์ Static ทั้งหมดในโฟลเดอร์ `dist/`

2. **Backend API & SQLite Database (`server/index.ts`, `server/db.ts`, `server/auth.ts`)**
   - รันด้วย Express 5 บนพอร์ต `4000` (หรือพอร์ตจากตัวแปร `PORT`)
   - ใช้ฐานข้อมูล **SQLite** ผ่าน `node:sqlite` (มีใน Node.js v22+ ไม่ต้องติดตั้ง MySQL/PostgreSQL แยก) เก็บข้อมูลที่ `server/data/kfbangkok.db`
   - จัดการตาราง `cms_content`, `site_settings`, `members`, และ `inquiries`

3. **MCP Server (`server/mcp.ts`, `server/mcp-stdio.ts`)**
   - รองรับ **Streamable HTTP** ที่ `POST /mcp` และ **Stdio** (`npm run mcp`)
   - มี **8 MCP Tools** สำหรับให้ AI Agent อ่าน/แก้ไขเนื้อหา CMS, สลับเอฟเฟกต์, จัดการสมาชิก และอัปเดตคิวนัดเยี่ยมชม

---

## บทที่ 2: สิ่งที่ต้องเตรียมก่อนขึ้น Server จริง

### ความต้องการของระบบ (Server Requirements)
- **OS:** Ubuntu 22.04 LTS หรือ 24.04 LTS (แนะนำ RAM ขั้นต่ำ 1 GB, Disk 20 GB)
- **Node.js:** เวอร์ชัน **v22.0.0 ขึ้นไป** (จำเป็นสำหรับ `node:sqlite` แบบ Built-in)
- **Domain Name:** เช่น `kfbangkok.com` หรือ `app.kfbangkok.com` ชี้ DNS `A Record` มาที่ IP ของ Server
- **เครื่องมือเสริม:** `git`, `nginx`, `pm2`, และ `certbot` (สำหรับ HTTPS ฟรีจาก Let's Encrypt)

### ตัวแปรสภาพแวดล้อม (Environment Variables)
ก่อนรันระบบจริง ควรกำหนดค่า Environment Variables เหล่านี้เสมอ:

```bash
PORT=4000
KF_JWT_SECRET="เปลี่ยนเป็นรหัสสุ่มยาวๆ-อย่างน้อย-32-ตัวอักษร-ห้ามใช้ค่าเริ่มต้น"
```

---

## บทที่ 3: ติดตั้งบน Ubuntu VPS จริง (Nginx + PM2 + SSL)

วิธีนี้เหมาะที่สุดสำหรับการใช้งานจริงแบบครบวงจรทั้งหน้าเว็บ, ฐานข้อมูล SQLite, Member Portal, Admin Dashboard และ MCP Server

### ขั้นตอนที่ 1: ติดตั้ง Node.js 22+, Nginx และ PM2
```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl git nginx unzip

# ติดตั้ง Node.js 22 LTS
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
node -v  # ควรได้ v22.x.x ขึ้นไป

# ติดตั้ง PM2 สำหรับรัน Backend ค้างไว้ตลอด 24 ชม.
sudo npm install -g pm2
```

### ขั้นตอนที่ 2: ดึงโค้ดจาก GitHub และ Build
```bash
sudo mkdir -p /var/www/kfbangkok
sudo chown -R $USER:$USER /var/www/kfbangkok
cd /var/www/kfbangkok

git clone https://github.com/candelaz2025/KFschool.git .
npm ci
npm run build
```
*(หรือแตกไฟล์ `kf-bangkok-full-project.zip` ลงใน `/var/www/kfbangkok` แล้วรัน `npm install && npm run build`)*

### ขั้นตอนที่ 3: ตั้งค่า Environment และรัน Backend + MCP ด้วย PM2
สร้างไฟล์ `ecosystem.config.cjs` ใน `/var/www/kfbangkok`:
```js
module.exports = {
  apps: [
    {
      name: 'kfbangkok-backend',
      script: 'npx',
      args: 'tsx server/index.ts',
      cwd: '/var/www/kfbangkok',
      env: {
        NODE_ENV: 'production',
        PORT: 4000,
        KF_JWT_SECRET: 'CHANGE_THIS_TO_A_STRONG_RANDOM_SECRET_KEY_2026',
      },
      restart_delay: 3000,
      max_restarts: 10,
    },
  ],
};
```

สั่งรันและตั้งให้เปิดอัตโนมัติเมื่อรีบูตเครื่อง:
```bash
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup
```

ตรวจสอบว่าระบบหลังบ้านทำงานปกติ:
```bash
curl http://127.0.0.1:4000/api/health
```

### ขั้นตอนที่ 4: ตั้งค่า Nginx เสิร์ฟหน้าเว็บ + Proxy `/api` และ `/mcp`
สร้างไฟล์ `/etc/nginx/sites-available/kfbangkok`:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    root /var/www/kfbangkok/dist;
    index index.html;

    # Frontend SPA
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Backend REST API
    location /api/ {
        proxy_pass http://127.0.0.1:4000/api/;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # MCP Streamable HTTP Endpoint
    location /mcp {
        proxy_pass http://127.0.0.1:4000/mcp;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header Connection "";
        proxy_buffering off;
        proxy_read_timeout 300s;
    }
}
```

เปิดใช้งาน Nginx และตรวจสอบความถูกต้อง:
```bash
sudo ln -s /etc/nginx/sites-available/kfbangkok /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### ขั้นตอนที่ 5: ติดตั้ง SSL (HTTPS) ฟรีด้วย Let's Encrypt
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

---

## บทที่ 4: ติดตั้งบน Cloud PaaS (Railway / Render)

หากไม่ต้องการดูแล VPS เอง สามารถใช้ Railway หรือ Render ได้:
1. เชื่อมต่อ GitHub Repository `https://github.com/candelaz2025/KFschool`
2. ตั้งค่า **Build Command:** `npm install && npm run build`
3. ตั้งค่า **Start Command:** `npx tsx server/index.ts`
4. เพิ่ม **Environment Variables:** `KF_JWT_SECRET=<รหัสสุ่ม>`
5. **สำคัญมาก:** ผูก **Persistent Volume** เข้ากับโฟลเดอร์ `/app/server/data` เพื่อไม่ให้ข้อมูลใน `kfbangkok.db` หายเมื่อมีการ Redeploy

---

## บทที่ 5: ออนไลน์เฉพาะหน้าเว็บ (Static Frontend)

เหมาะสำหรับทดสอบโชว์ดีไซน์ 4 ภาษา + Snow + Parallax + 3D Kids โดยไม่ต้องมีฐานข้อมูล:
- **GitHub Pages:** ไปที่ `Settings → Pages` เลือก Branch `gh-pages` แล้วกด Save (เว็บจะออนไลน์ที่ `https://candelaz2025.github.io/KFschool/`)
- **Netlify Drop / Cloudflare Pages:** อัปโหลดไฟล์ `kf-bangkok-website-dist.zip` หรือเชื่อม Branch `main` (ใช้ `npm run build` และโฟลเดอร์ `dist`)

---

## บทที่ 6: การตั้งค่าความปลอดภัย (Security Hardening Checklist)

1. **เปลี่ยนรหัสผ่าน Admin ทันทีหลังติดตั้ง:**
   - บัญชีเริ่มต้นคือ `admin@kfbangkok.com` / `admin1234` และ `parent@kfbangkok.com` / `parent1234`
   - แนะนำให้สร้างบัญชี Admin ใหม่ใน Admin Dashboard แล้วลบหรือเปลี่ยนรหัสผ่านบัญชีทดสอบ
2. **ตั้งค่า `KF_JWT_SECRET`:** ห้ามใช้ค่า default ใน Production
3. **เปิด Firewall (`ufw`):**
   ```bash
   sudo ufw allow OpenSSH
   sudo ufw allow 'Nginx Full'
   sudo ufw enable
   ```
   *(ห้ามเปิดพอร์ต `4000` ออกสู่สาธารณะโดยตรง ให้ผ่าน Nginx HTTPS เท่านั้น)*
4. **ป้องกันการเข้าถึง `/mcp` จากบุคคลภายนอก:** หากไม่ต้องการเปิด MCP แบบสาธารณะ ให้ตั้ง IP Allowlist หรือ Basic Auth ใน Nginx สำหรับ `location /mcp`

---

## บทที่ 7: การสำรองข้อมูล SQLite (Backup & Restore)

ฐานข้อมูลทั้งหมดเก็บอยู่ในไฟล์เดียวคือ `/var/www/kfbangkok/server/data/kfbangkok.db`

### สคริปต์สำรองข้อมูลอัตโนมัติรายวัน
สร้างไฟล์ `/usr/local/bin/backup-kfbangkok.sh`:
```bash
#!/bin/bash
BACKUP_DIR="/var/backups/kfbangkok"
mkdir -p "$BACKUP_DIR"
DATE=$(date +%Y-%m-%d_%H-%M)
node -e "import('node:sqlite').then(({DatabaseSync}) => { const db = new DatabaseSync('/var/www/kfbangkok/server/data/kfbangkok.db'); db.exec(\"VACUUM INTO '$BACKUP_DIR/kfbangkok_$DATE.db'\"); })"
find "$BACKUP_DIR" -type f -mtime +14 -delete
```

ตั้ง Cronjob ให้รันทุกวันเวลา 02:00 น.:
```bash
sudo chmod +x /usr/local/bin/backup-kfbangkok.sh
(crontab -l 2>/dev/null; echo "0 2 * * * /usr/local/bin/backup-kfbangkok.sh") | crontab -
```

---

## บทที่ 8: การเชื่อมต่อ AI Agent ผ่าน MCP Server บน Production

เมื่อติดตั้ง HTTPS เรียบร้อยแล้ว สามารถนำ URL `https://yourdomain.com/mcp` ไปใส่ใน MCP Client (เช่น Antigravity, Claude Desktop, Cursor):

```json
{
  "mcpServers": {
    "kf-bangkok-cms": {
      "url": "https://yourdomain.com/mcp"
    }
  }
}
```

AI Agent จะสามารถเรียกใช้ Tools ทั้ง 8 ตัวได้ทันที เช่น:
- `get_cms_content` / `update_cms_section` — อ่านและอัปเดตเนื้อหา 4 ภาษา (`th`, `en`, `no`, `zh`)
- `get_site_settings` / `update_site_settings` — เปิด/ปิด Snow, 3D Kids และแถบประกาศ
- `list_members` / `create_member` — จัดการสมาชิก
- `list_inquiries` / `update_inquiry_status` — ติดตามคิวนัดเยี่ยมชมโรงเรียน

---

## บทที่ 9: การตรวจสอบและแก้ปัญหาเบื้องต้น (Troubleshooting)

| อาการที่พบ | สาเหตุที่เป็นไปได้ | วิธีแก้ไข |
| :--- | :--- | :--- |
| Backend รันไม่ขึ้น แจ้ง error `node:sqlite` | เวอร์ชัน Node.js ต่ำกว่า v22 | อัปเกรดเป็น Node.js v22+ แล้วตรวจสอบด้วย `node -v` |
| หน้าเว็บขึ้นแต่กด Login / CMS ไม่ได้ | Nginx ยังไม่ได้ Proxy `/api/` ไปที่พอร์ต `4000` | ตรวจสอบ `pm2 status` และ `sudo nginx -t` |
| ข้อมูลหายหลัง Redeploy บน Cloud | ไม่ได้ผูก Volume ที่ `server/data` | ผูก Persistent Volume ที่ `/app/server/data` |
| สลับภาษาแล้วแถบประกาศไม่เปลี่ยน | ค่าใน DB ยังว่างอยู่ | เปิด Admin Dashboard → ตั้งค่า & Effects แล้วกดบันทึก |
