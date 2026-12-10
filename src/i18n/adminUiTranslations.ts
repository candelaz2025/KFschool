import { Language } from './translations';

export interface AdminUiCopy {
  headerSubtitle: string;
  backToSite: string;
  viewLiveSite: string;
  refreshTooltip: string;
  signOutTooltip: string;
  nav: {
    overview: string;
    content: string;
    settings: string;
    members: string;
    inquiries: string;
    mcp: string;
    guide: string;
  };
  overview: {
    totalMembers: string;
    totalMembersSub: string;
    inquiriesTitle: string;
    newCountPrefix: string;
    newCountSuffix: string;
    languagesTitle: string;
    languagesSub: string;
    mcpTitle: string;
    mcpSubSuffix: string;
    pipelineTitle: string;
    viewAll: string;
    pipelineStages: {
      new: string;
      contacted: string;
      scheduled: string;
      enrolled: string;
    };
    quickActionsTitle: string;
    quickActions: { title: string; desc: string }[];
  };
  content: {
    step1Lang: string;
    step2Section: string;
    editingPrefix: string;
    visualMode: string;
    jsonMode: string;
    saveBtn: string;
  };
  settings: {
    snowLabel: string;
    snowDesc: string;
    kids3dLabel: string;
    kids3dDesc: string;
    announcementLabel: string;
    announcementDesc: string;
    announcementHeader: string;
    saveBtn: string;
  };
  members: {
    namePlaceholder: string;
    emailPlaceholder: string;
    passwordPlaceholder: string;
    childPlaceholder: string;
    addBtn: string;
    searchPlaceholder: string;
    colId: string;
    colMember: string;
    colRole: string;
    colChildPhone: string;
    colActions: string;
  };
  inquiries: {
    empty: string;
    notePlaceholder: string;
    saveNoteBtn: string;
  };
  mcp: {
    title: string;
    desc: string;
    configTitle: string;
    testerTitle: string;
    runBtn: string;
  };
  guide: {
    badge: string;
    title: string;
    subtitle: string;
    chapters: {
      tag: string;
      cta: string;
      title: string;
      items: string[];
    }[];
    securityTitle: string;
    securityBody: string;
  };
}

export const adminUiCopy: Record<Language, AdminUiCopy> = {
  en: {
    headerSubtitle: 'KF Bangkok CMS • Real-time SQLite & MCP Integration',
    backToSite: 'Back to Website',
    viewLiveSite: 'View Live Site',
    refreshTooltip: 'Refresh Data',
    signOutTooltip: 'Sign Out',
    nav: {
      overview: 'Overview',
      content: 'Content Editor (CMS)',
      settings: 'Settings & Effects',
      members: 'Members',
      inquiries: 'Inquiries',
      mcp: 'MCP Server',
      guide: 'User Guide',
    },
    overview: {
      totalMembers: 'Total Members',
      totalMembersSub: 'Parents, teachers & admins',
      inquiriesTitle: 'Campus Visit Inquiries',
      newCountPrefix: '',
      newCountSuffix: 'new pending',
      languagesTitle: 'Site Languages',
      languagesSub: '🇬🇧 EN • 🇨🇳 中文 • 🇹🇭 TH • 🇳🇴 NO',
      mcpTitle: 'MCP Server',
      mcpSubSuffix: 'Tools Ready',
      pipelineTitle: 'Admissions Pipeline',
      viewAll: 'View All →',
      pipelineStages: {
        new: 'New',
        contacted: 'Contacted',
        scheduled: 'Scheduled',
        enrolled: 'Enrolled',
      },
      quickActionsTitle: 'Quick Actions',
      quickActions: [
        { title: 'Edit Homepage (Hero & Intro)', desc: 'Update headlines, greetings & CTAs in 4 languages' },
        { title: 'Toggle Snow & 3D Kids', desc: 'Configure Snowfall, 3D Kids & Announcement Bar' },
        { title: 'Add Teacher / Parent Account', desc: 'Manage school member roles and access' },
        { title: 'Test AI MCP Server', desc: 'Inspect endpoints and run live MCP tools' },
      ],
    },
    content: {
      step1Lang: '1. Select Content Language',
      step2Section: '2. Select Page Section',
      editingPrefix: 'Editing:',
      visualMode: 'Visual Form',
      jsonMode: 'JSON',
      saveBtn: 'Save Changes',
    },
    settings: {
      snowLabel: '❄️ Snow Effect',
      snowDesc: 'Enable snowfall overlay by default',
      kids3dLabel: '🧊 3D Kids Scene',
      kids3dDesc: 'Show interactive 3D playground',
      announcementLabel: '📢 Top Announcement',
      announcementDesc: 'Display top welcome banner',
      announcementHeader: 'Top Announcement Bar Text (4 Languages)',
      saveBtn: 'Save Site Settings',
    },
    members: {
      namePlaceholder: 'Full Name *',
      emailPlaceholder: 'Email *',
      passwordPlaceholder: 'Password (default: member1234)',
      childPlaceholder: 'Child Name',
      addBtn: 'Add Member',
      searchPlaceholder: 'Search name, email, or child...',
      colId: 'ID',
      colMember: 'Member',
      colRole: 'Role',
      colChildPhone: 'Child / Phone',
      colActions: 'Actions',
    },
    inquiries: {
      empty: 'No campus visit inquiries in this status yet.',
      notePlaceholder: 'Admin notes...',
      saveNoteBtn: 'Save Note',
    },
    mcp: {
      title: 'KF Bangkok MCP Server',
      desc: 'Connect AI Agents (Antigravity, Claude Desktop, Cursor) directly to KF Bangkok CMS & Members:',
      configTitle: 'MCP Client Config (JSON)',
      testerTitle: 'Interactive MCP Tool Tester',
      runBtn: 'Run MCP Tool',
    },
    guide: {
      badge: 'Admin User Guide',
      title: 'Welcome to the KF Bangkok Backend Dashboard',
      subtitle:
        'Manage 4-language website copy, visual effects, campus visit inquiries, and member accounts without writing any code.',
      chapters: [
        {
          tag: 'Chapter 1 • Content CMS',
          cta: 'Open Content Editor →',
          title: 'Edit Website Copy in 4 Languages',
          items: [
            'Open “Content Editor (CMS)” from the left sidebar.',
            'Choose the content language (EN / 中文 / TH / NO).',
            'Pick any section (e.g. Hero, Curriculum, Calendar).',
            'Update fields in the Visual Form and click “Save Changes” to publish live.',
          ],
        },
        {
          tag: 'Chapter 2 • Settings & Effects',
          cta: 'Open Settings →',
          title: 'Toggle Snow, 3D Kids & Announcement Bar',
          items: [
            'Open “Settings & Effects” from the left sidebar.',
            'Toggle Snowfall, 3D Kids Playground, or Top Announcement Bar.',
            'Edit the 4-language announcement banner text.',
            'Click “Save Site Settings”.',
          ],
        },
        {
          tag: 'Chapter 3 • Admissions',
          cta: 'View Inquiries →',
          title: 'Track Campus Visit Inquiries',
          items: [
            'new — Newly submitted by a parent or visitor.',
            'contacted — Admissions reached out via phone or LINE.',
            'scheduled — Campus tour date confirmed.',
            'enrolled — Student officially enrolled (attach internal admin notes anytime).',
          ],
        },
        {
          tag: 'Chapter 4 • Members & MCP',
          cta: 'Open MCP Server →',
          title: 'Manage Members & AI Automation',
          items: [
            'Members: Create parent/teacher/admin accounts and adjust roles.',
            'MCP Server: Connect Antigravity or Claude Desktop to /mcp to inspect or update CMS copy via natural language.',
          ],
        },
      ],
      securityTitle: 'Production Security Reminder:',
      securityBody:
        'Before going live, create a personal Admin account, remove the default admin@kfbangkok.com demo account, and set a strong KF_JWT_SECRET environment variable.',
    },
  },

  th: {
    headerSubtitle: 'ระบบจัดการเว็บไซต์ KF Bangkok • เชื่อมต่อ SQLite & MCP Real-time',
    backToSite: 'กลับสู่หน้าเว็บไซต์',
    viewLiveSite: 'ดูหน้าเว็บจริง',
    refreshTooltip: 'รีเฟรชข้อมูล',
    signOutTooltip: 'ออกจากระบบ',
    nav: {
      overview: 'ภาพรวม (Overview)',
      content: 'แก้ไขเนื้อหาเว็บ (CMS)',
      settings: 'ตั้งค่า & Effects',
      members: 'จัดการสมาชิก',
      inquiries: 'คิวนัดเยี่ยมชม',
      mcp: 'เชื่อมต่อ MCP',
      guide: 'สอนการใช้งาน',
    },
    overview: {
      totalMembers: 'สมาชิกทั้งหมด',
      totalMembersSub: 'ผู้ปกครอง ครู และแอดมิน',
      inquiriesTitle: 'คิวนัดเยี่ยมชมโรงเรียน',
      newCountPrefix: 'รอติดต่อใหม่ ',
      newCountSuffix: ' รายการ',
      languagesTitle: 'ระบบภาษาหน้าเว็บ',
      languagesSub: '🇬🇧 EN • 🇨🇳 中文 • 🇹🇭 ไทย • 🇳🇴 Norsk',
      mcpTitle: 'MCP Server',
      mcpSubSuffix: 'Tools พร้อมใช้งาน',
      pipelineTitle: 'สถานะผู้สนใจสมัครเรียน (Admissions Pipeline)',
      viewAll: 'ดูทั้งหมด →',
      pipelineStages: {
        new: 'เข้ามาใหม่ (New)',
        contacted: 'ติดต่อแล้ว (Contacted)',
        scheduled: 'นัดเยี่ยมชมแล้ว (Scheduled)',
        enrolled: 'สมัครเรียนแล้ว (Enrolled)',
      },
      quickActionsTitle: 'ทางลัดจัดการระบบ (Quick Actions)',
      quickActions: [
        { title: 'แก้ไขข้อความหน้าแรก (Hero & Intro)', desc: 'ปรับหัวข้อ คำทักทาย และปุ่ม CTA ทั้ง 4 ภาษา' },
        { title: 'เปิด/ปิด เอฟเฟกต์หิมะ & เด็ก 3D', desc: 'ตั้งค่า Snow Effect, 3D Kids และแถบประกาศด้านบน' },
        { title: 'เพิ่มบัญชีครู / ผู้ปกครอง', desc: 'จัดการสิทธิ์สมาชิกในโรงเรียน' },
        { title: 'ทดสอบสั่งงานผ่าน MCP Server', desc: 'ดู Endpoint และลองเรียก Tools โดยตรง' },
      ],
    },
    content: {
      step1Lang: '1. เลือกภาษาที่ต้องการแก้',
      step2Section: '2. เลือกหัวข้อบนหน้าเว็บ',
      editingPrefix: 'ภาษาที่กำลังแก้ไข:',
      visualMode: 'ฟอร์มใช้งานง่าย',
      jsonMode: 'JSON',
      saveBtn: 'บันทึกการเปลี่ยนแปลง',
    },
    settings: {
      snowLabel: '❄️ Snow Effect',
      snowDesc: 'เปิดหิมะโปรยปรายบนหน้าเว็บ',
      kids3dLabel: '🧊 3D Kids Scene',
      kids3dDesc: 'แสดงสนามเด็กเล่น 3 มิติ',
      announcementLabel: '📢 แถบประกาศบนสุด',
      announcementDesc: 'แสดงข้อความต้อนรับด้านบน',
      announcementHeader: 'ข้อความแถบประกาศด้านบน (4 ภาษา)',
      saveBtn: 'บันทึกการตั้งค่าเว็บไซต์',
    },
    members: {
      namePlaceholder: 'ชื่อ-นามสกุล *',
      emailPlaceholder: 'Email *',
      passwordPlaceholder: 'Password (default: member1234)',
      childPlaceholder: 'ชื่อน้อง',
      addBtn: 'เพิ่มสมาชิก',
      searchPlaceholder: 'ค้นหาชื่อ, อีเมล หรือชื่อน้อง...',
      colId: 'ID',
      colMember: 'สมาชิก',
      colRole: 'สิทธิ์ (Role)',
      colChildPhone: 'ชื่อน้อง / เบอร์โทร',
      colActions: 'จัดการ',
    },
    inquiries: {
      empty: 'ยังไม่มีรายการนัดเยี่ยมชมในสถานะนี้',
      notePlaceholder: 'บันทึกช่วยจำแอดมิน...',
      saveNoteBtn: 'บันทึกโน้ต',
    },
    mcp: {
      title: 'KF Bangkok MCP Server',
      desc: 'เชื่อมต่อ AI Agent (Antigravity, Claude Desktop, Cursor) เข้ากับระบบ CMS และสมาชิกของ KF Bangkok ได้ทันที:',
      configTitle: 'MCP Client Config (JSON)',
      testerTitle: 'ทดสอบเรียกใช้ MCP Tool สดๆ',
      runBtn: 'Run MCP Tool',
    },
    guide: {
      badge: 'คู่มือการใช้งานระบบหลังบ้าน (Admin User Guide)',
      title: 'ยินดีต้อนรับสู่ระบบจัดการเว็บไซต์ KF Bangkok',
      subtitle:
        'คุณสามารถแก้ไขข้อความทั้ง 4 ภาษา (EN / 中文 / TH / NO), เปิด-ปิดเอฟเฟกต์, ดูแลคิวนัดเยี่ยมชมโรงเรียน และจัดการสมาชิกได้ด้วยตัวเองโดยไม่ต้องเขียนโค้ดเลยครับ',
      chapters: [
        {
          tag: 'บทที่ 1 • แก้ไขเนื้อหาเว็บ',
          cta: 'เปิดหน้าแก้ไขเนื้อหา →',
          title: 'วิธีแก้ข้อความหน้าเว็บทั้ง 4 ภาษา',
          items: [
            'ไปที่เมนูซ้าย “แก้ไขเนื้อหาเว็บ (CMS)”',
            'เลือกภาษาที่ต้องการแก้ (EN / 中文 / TH / NO)',
            'เลือกหัวข้อ เช่น หน้าแรก (Hero), หลักสูตร หรือ ปฏิทินการศึกษา',
            'พิมพ์แก้ไขใน ฟอร์มใช้งานง่าย แล้วกดปุ่มสีเขียว “บันทึกการเปลี่ยนแปลง” หน้าเว็บจริงจะอัปเดตทันที!',
          ],
        },
        {
          tag: 'บทที่ 2 • ตั้งค่า & เอฟเฟกต์',
          cta: 'ไปหน้าตั้งค่า →',
          title: 'วิธีเปิด/ปิด Snow, เด็ก 3D และแถบประกาศ',
          items: [
            'ไปที่เมนู “ตั้งค่า & Effects”',
            'ติ๊กเปิดหรือปิด ❄️ Snow Effect, 🧊 3D Kids Scene หรือ 📢 แถบประกาศบนสุด',
            'แก้ไขข้อความแถบประกาศทั้ง 4 ภาษา (เช่น แจ้งวันเปิดเทอม หรือ Open House)',
            'กด “บันทึกการตั้งค่าเว็บไซต์”',
          ],
        },
        {
          tag: 'บทที่ 3 • คิวนัดเยี่ยมชม',
          cta: 'ดูคิวนัดเยี่ยมชม →',
          title: 'การติดตามผู้ปกครองที่นัดเยี่ยมชมโรงเรียน',
          items: [
            'new — ผู้ปกครองเพิ่งส่งฟอร์มเข้ามาใหม่',
            'contacted — ทีมงานติดต่อกลับทางโทร/LINE แล้ว',
            'scheduled — นัดวันและเวลาเยี่ยมชมแคมปัสเรียบร้อย',
            'enrolled — สมัครเข้าเรียนเรียบร้อยแล้ว (บันทึกโน้ตช่วยจำไว้ด้านข้างได้)',
          ],
        },
        {
          tag: 'บทที่ 4 • สมาชิก & AI MCP',
          cta: 'ไปหน้า MCP Server →',
          title: 'จัดการสมาชิก และสั่งงานด้วย AI (MCP)',
          items: [
            'สมาชิก: เพิ่มบัญชีครู/ผู้ปกครอง ค้นหา หรือเปลี่ยนสิทธิ์ (parent / teacher / admin)',
            'สั่งงานด้วย AI: นำลิงก์ /mcp ไปเชื่อมต่อ Antigravity หรือ Claude Desktop แล้วสั่งงานเป็นภาษาพูดได้เลย',
          ],
        },
      ],
      securityTitle: 'คำแนะนำด้านความปลอดภัย:',
      securityBody:
        'หากนำระบบขึ้น Server จริง อย่าลืมสร้างบัญชี Admin ใหม่ในเมนู “จัดการสมาชิก”, ลบบัญชีทดสอบเดิม (admin@kfbangkok.com), และกำหนดรหัสลับ KF_JWT_SECRET ในการตั้งค่า Server ด้วยนะครับ',
    },
  },

  zh: {
    headerSubtitle: 'KF Bangkok CMS 后台 • 实时连接 SQLite 与 MCP',
    backToSite: '返回网站首页',
    viewLiveSite: '查看线上页面',
    refreshTooltip: '刷新数据',
    signOutTooltip: '退出登录',
    nav: {
      overview: '数据概览 (Overview)',
      content: '网页内容编辑 (CMS)',
      settings: '网站设置与特效',
      members: '会员管理',
      inquiries: '预约参观管理',
      mcp: 'MCP 服务器',
      guide: '使用指南',
    },
    overview: {
      totalMembers: '注册会员总数',
      totalMembersSub: '家长、教师与管理员',
      inquiriesTitle: '校园参观预约',
      newCountPrefix: '待联系新预约 ',
      newCountSuffix: ' 条',
      languagesTitle: '网站多语言',
      languagesSub: '🇬🇧 EN • 🇨🇳 中文 • 🇹🇭 TH • 🇳🇴 NO',
      mcpTitle: 'MCP 服务器',
      mcpSubSuffix: '个工具就绪',
      pipelineTitle: '招生跟进漏斗 (Admissions Pipeline)',
      viewAll: '查看全部 →',
      pipelineStages: {
        new: '新提交 (New)',
        contacted: '已联系 (Contacted)',
        scheduled: '已预约参观 (Scheduled)',
        enrolled: '已入学 (Enrolled)',
      },
      quickActionsTitle: '快捷操作 (Quick Actions)',
      quickActions: [
        { title: '编辑首页内容 (Hero & Intro)', desc: '更新 4 种语言的标题、问候语与按钮文案' },
        { title: '开关雪花与 3D 小伙伴特效', desc: '配置下雪特效、3D 互动场景及顶部公告栏' },
        { title: '添加教师 / 家长账号', desc: '管理学校会员角色与访问权限' },
        { title: '测试 AI MCP 服务器', desc: '查看接口并在线运行 MCP 工具' },
      ],
    },
    content: {
      step1Lang: '1. 选择编辑语言',
      step2Section: '2. 选择页面模块',
      editingPrefix: '当前编辑：',
      visualMode: '可视化表单',
      jsonMode: 'JSON',
      saveBtn: '保存更改',
    },
    settings: {
      snowLabel: '❄️ 雪花特效',
      snowDesc: '默认开启全屏飘雪动画',
      kids3dLabel: '🧊 3D 儿童乐园',
      kids3dDesc: '显示 Three.js 3D 互动场景',
      announcementLabel: '📢 顶部公告栏',
      announcementDesc: '显示网站顶部欢迎公告',
      announcementHeader: '顶部公告栏文案（4 种语言）',
      saveBtn: '保存网站设置',
    },
    members: {
      namePlaceholder: '姓名 *',
      emailPlaceholder: '电子邮箱 *',
      passwordPlaceholder: '密码（默认: member1234）',
      childPlaceholder: '孩子姓名',
      addBtn: '添加会员',
      searchPlaceholder: '搜索姓名、邮箱或孩子姓名...',
      colId: 'ID',
      colMember: '会员信息',
      colRole: '角色权限',
      colChildPhone: '孩子 / 电话',
      colActions: '操作',
    },
    inquiries: {
      empty: '当前状态下暂无预约参观记录',
      notePlaceholder: '管理员备注...',
      saveNoteBtn: '保存备注',
    },
    mcp: {
      title: 'KF Bangkok MCP 服务器',
      desc: '将 AI Agent（Antigravity、Claude Desktop、Cursor）直接连接至 KF Bangkok CMS 与会员系统：',
      configTitle: 'MCP 客户端配置 (JSON)',
      testerTitle: '在线测试 MCP 工具',
      runBtn: '运行 MCP Tool',
    },
    guide: {
      badge: '后台使用指南 (Admin User Guide)',
      title: '欢迎使用 KF Bangkok 网站后台管理系统',
      subtitle: '无需编写代码，即可轻松管理 4 种语言网页内容、视觉特效、预约参观队列与会员账号。',
      chapters: [
        {
          tag: '第 1 章 • 网页内容编辑',
          cta: '前往内容编辑 →',
          title: '编辑 4 种语言网页文案',
          items: [
            '在左侧菜单点击“网页内容编辑 (CMS)”。',
            '选择需要修改的语言（EN / 中文 / TH / NO）。',
            '选择任意页面模块（如首页 Hero、课程体系、校历等）。',
            '在可视化表单中修改文字后，点击绿色“保存更改”即可实时生效。',
          ],
        },
        {
          tag: '第 2 章 • 网站设置与特效',
          cta: '前往网站设置 →',
          title: '开关雪花特效、3D 场景与公告栏',
          items: [
            '在左侧菜单点击“网站设置与特效”。',
            '勾选开启或关闭雪花特效、3D 儿童乐园或顶部公告栏。',
            '填写 4 种语言的顶部公告内容。',
            '点击“保存网站设置”。',
          ],
        },
        {
          tag: '第 3 章 • 预约跟进',
          cta: '查看预约管理 →',
          title: '跟进家长校园参观预约',
          items: [
            'new — 家长刚提交的新预约。',
            'contacted — 招生团队已通过电话或 LINE 联系。',
            'scheduled — 已确定校园参观时间。',
            'enrolled — 已正式完成入学注册（可随时添加内部备注）。',
          ],
        },
        {
          tag: '第 4 章 • 会员与 AI MCP',
          cta: '前往 MCP 服务器 →',
          title: '管理会员与 AI 自动化控制',
          items: [
            '会员管理：创建家长/教师/管理员账号并调整权限。',
            'MCP 服务器：将 /mcp 接入 AI 助手，即可用自然语言查询或更新网站内容。',
          ],
        },
      ],
      securityTitle: '上线安全提示：',
      securityBody:
        '正式上线前，请创建专属管理员账号并删除默认测试账号 admin@kfbangkok.com，同时在服务器配置强随机密钥 KF_JWT_SECRET。',
    },
  },

  no: {
    headerSubtitle: 'KF Bangkok CMS • Sanntids SQLite & MCP-integrasjon',
    backToSite: 'Tilbake til nettsiden',
    viewLiveSite: 'Se nettside',
    refreshTooltip: 'Oppdater data',
    signOutTooltip: 'Logg ut',
    nav: {
      overview: 'Oversikt',
      content: 'Innholdsredigering (CMS)',
      settings: 'Innstillinger & Effekter',
      members: 'Medlemmer',
      inquiries: 'Besøksforespørsler',
      mcp: 'MCP-server',
      guide: 'Brukerveiledning',
    },
    overview: {
      totalMembers: 'Totalt medlemmer',
      totalMembersSub: 'Foreldre, lærere & admin',
      inquiriesTitle: 'Skolebesøk & forespørsler',
      newCountPrefix: '',
      newCountSuffix: 'nye ubehandlede',
      languagesTitle: 'Nettsidespråk',
      languagesSub: '🇬🇧 EN • 🇨🇳 中文 • 🇹🇭 TH • 🇳🇴 NO',
      mcpTitle: 'MCP-server',
      mcpSubSuffix: 'verktøy klare',
      pipelineTitle: 'Opptaksløp (Admissions Pipeline)',
      viewAll: 'Se alle →',
      pipelineStages: {
        new: 'Ny (New)',
        contacted: 'Kontaktet',
        scheduled: 'Avtalt besøk',
        enrolled: 'Innmeldt',
      },
      quickActionsTitle: 'Hurtighandlinger',
      quickActions: [
        { title: 'Rediger forsiden (Hero & Intro)', desc: 'Oppdater overskrifter og knapper på 4 språk' },
        { title: 'Slå av/på snø & 3D-barn', desc: 'Styr snøeffekt, 3D-lekeplass og toppbanner' },
        { title: 'Legg til lærer / forelder', desc: 'Administrer brukerkontoer og roller' },
        { title: 'Test AI MCP-server', desc: 'Se endepunkter og kjør MCP-verktøy live' },
      ],
    },
    content: {
      step1Lang: '1. Velg språk',
      step2Section: '2. Velg seksjon',
      editingPrefix: 'Redigerer:',
      visualMode: 'Enkelt skjema',
      jsonMode: 'JSON',
      saveBtn: 'Lagre endringer',
    },
    settings: {
      snowLabel: '❄️ Snøeffekt',
      snowDesc: 'Aktiver snøfall som standard',
      kids3dLabel: '🧊 3D-lekeplass',
      kids3dDesc: 'Vis interaktiv 3D-scene',
      announcementLabel: '📢 Toppbanner',
      announcementDesc: 'Vis kunngjøring øverst',
      announcementHeader: 'Tekst i toppbanner (4 språk)',
      saveBtn: 'Lagre innstillinger',
    },
    members: {
      namePlaceholder: 'Fullt navn *',
      emailPlaceholder: 'E-post *',
      passwordPlaceholder: 'Passord (standard: member1234)',
      childPlaceholder: 'Barnets navn',
      addBtn: 'Legg til',
      searchPlaceholder: 'Søk navn, e-post eller barn...',
      colId: 'ID',
      colMember: 'Medlem',
      colRole: 'Rolle',
      colChildPhone: 'Barn / Telefon',
      colActions: 'Handling',
    },
    inquiries: {
      empty: 'Ingen forespørsler med denne statusen ennå.',
      notePlaceholder: 'Interne notater...',
      saveNoteBtn: 'Lagre notat',
    },
    mcp: {
      title: 'KF Bangkok MCP-server',
      desc: 'Koble AI-agenter (Antigravity, Claude Desktop, Cursor) direkte til KF Bangkok CMS:',
      configTitle: 'MCP-klientkonfigurasjon (JSON)',
      testerTitle: 'Interaktiv MCP-tester',
      runBtn: 'Kjør MCP-verktøy',
    },
    guide: {
      badge: 'Brukerveiledning for administrator',
      title: 'Velkommen til KF Bangkok Admin Dashboard',
      subtitle:
        'Administrer innhold på 4 språk, visuelle effekter, skolebesøk og medlemskontoer uten å skrive kode.',
      chapters: [
        {
          tag: 'Kapittel 1 • Innholdsredigering',
          cta: 'Åpne CMS-redigering →',
          title: 'Rediger nettsidetekst på 4 språk',
          items: [
            'Velg «Innholdsredigering (CMS)» i venstremenyen.',
            'Velg språk (EN / 中文 / TH / NO).',
            'Velg ønsket seksjon (f.eks. Hero, Læreplan, Kalender).',
            'Oppdater feltene i skjemaet og klikk «Lagre endringer».',
          ],
        },
        {
          tag: 'Kapittel 2 • Innstillinger',
          cta: 'Gå til innstillinger →',
          title: 'Styr snø, 3D-barn og toppbanner',
          items: [
            'Åpne «Innstillinger & Effekter».',
            'Slå av eller på snøfall, 3D-lekeplass og toppbanner.',
            'Oppdater kunngjøringsteksten på alle 4 språk.',
            'Klikk «Lagre innstillinger».',
          ],
        },
        {
          tag: 'Kapittel 3 • Forespørsler',
          cta: 'Se forespørsler →',
          title: 'Følg opp skolebesøk',
          items: [
            'new — Ny forespørsel mottatt fra foreldre.',
            'contacted — Kontaktet via telefon eller LINE.',
            'scheduled — Tidspunkt for skolebesøk er avtalt.',
            'enrolled — Eleven er offisielt innmeldt.',
          ],
        },
        {
          tag: 'Kapittel 4 • Medlemmer & MCP',
          cta: 'Åpne MCP-server →',
          title: 'Administrer brukere og AI-integrasjon',
          items: [
            'Medlemmer: Opprett foreldre-, lærer- eller adminkontoer.',
            'MCP-server: Koble /mcp til Antigravity eller Claude Desktop for AI-støttet drift.',
          ],
        },
      ],
      securityTitle: 'Sikkerhetstips for produksjon:',
      securityBody:
        'Opprett en egen admin-konto, slett standardkontoen admin@kfbangkok.com, og sett en sterk KF_JWT_SECRET før lansering.',
    },
  },
};
