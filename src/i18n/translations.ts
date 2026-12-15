export type Language = 'th' | 'en' | 'no' | 'zh';

export interface CoreValueItem {
  key: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  accent: string;
}

export interface TeacherMember {
  name: string;
  thaiTitle: string;
  role: string;
  group: 'leadership' | 'teaching' | 'staff';
  id?: string;
  bio?: string;
  photo?: string;
  initials: string;
  badgeColor: string;
}

export interface AdmissionStep {
  step: number;
  title: string;
  summary: string;
  details: string;
}

export interface AgeRangeRow {
  id: string;
  level: string;
  startDate: string; // YYYY-MM-DD
  endDate: string;   // YYYY-MM-DD
  dateRangeLabel: string;
  ageLabel: string;
  category: 'kindergarten' | 'primary';
}

export interface CalendarPeriod {
  id: string;
  badge: string;
  title: string;
  subtitle?: string;
  quarters: {
    label: string;
    dates: string;
  }[];
  accent: string;
}

export interface TranslationContent {
  meta: {
    langName: string;
    shortLabel: string;
    flag: string;
    pageTitle: string;
  };
  nav: {
    about: string;
    curriculum: string;
    values: string;
    teachers: string;
    admission: string;
    calendar: string;
    contact: string;
    bookVisit: string;
    enrolmentOpen: string;
  };
  hero: {
    badge: string;
    norwegianGreeting: string;
    headline: string;
    subheading: string;
    primaryCta: string;
    secondaryCta: string;
    highlights: {
      value: string;
      label: string;
    }[];
  };
  intro: {
    eyebrow: string;
    heading: string;
    body: string;
    stats: {
      title: string;
      desc: string;
    }[];
  };
  whoWeAre: {
    bannerFrom: string;
    bannerTo: string;
    eyebrow: string;
    prefix: string;
    animatedWords: string[];
    bodyPrimary: string;
    bodySecondary: string;
    ctaLine: string;
    icdpBadge: string;
    icdpTitle: string;
    icdpDesc: string;
  };
  curriculum: {
    eyebrow: string;
    heading: string;
    body: string;
    pillars: {
      title: string;
      desc: string;
    }[];
  };
  coreValues: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: CoreValueItem[];
  };
  teachers: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    tabAll: string;
    tabLeadership: string;
    tabTeaching: string;
    viewPostersBtn: string;
    hidePostersBtn: string;
    posterATitle: string;
    posterBTitle: string;
    members: TeacherMember[];
  };
  admission: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    steps: AdmissionStep[];
    ctaBannerTitle: string;
    ctaBannerDesc: string;
    ctaBannerBtn: string;
  };
  ageRange: {
    eyebrow: string;
    heading: string;
    academicYear: string;
    periodLabel: string;
    kindergartenLabel: string;
    primaryLabel: string;
    calculatorTitle: string;
    calculatorSubtitle: string;
    dobLabel: string;
    checkBtn: string;
    resultPrefix: string;
    resultOutOfRangeYoung: string;
    resultOutOfRangeOld: string;
    rows: AgeRangeRow[];
  };
  empowered: {
    eyebrow: string;
    heading: string;
    subheading: string;
  };
  calendar: {
    eyebrow: string;
    heading: string;
    academicYear: string;
    periodLabel: string;
    enrolmentBubble: string;
    periods: CalendarPeriod[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    locationTitle: string;
    address: string;
    openGoogleMaps: string;
    hoursTitle: string;
    hours: string;
    channelsTitle: string;
    phoneLabel: string;
    lineLabel: string;
    emailLabel: string;
    mapTitle: string;
    mapSubtitle: string;
    formTitle: string;
    formSubtitle: string;
    parentName: string;
    parentNamePlaceholder: string;
    phoneOrLine: string;
    phoneOrLinePlaceholder: string;
    emailField: string;
    emailPlaceholder: string;
    childAge: string;
    childAgeOptions: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    submittedTitle: string;
    submittedDesc: string;
    sendAnother: string;
  };
  collaboration: {
    eyebrow: string;
    heading: string;
    subtitle: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    contactHeading: string;
    copyright: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  th: {
    meta: {
      langName: 'ภาษาไทย',
      shortLabel: 'TH',
      flag: '🇹🇭',
      pageTitle: 'KF Bangkok — หลักสูตรการเรียนรู้นานาชาติจากประเทศนอร์เวย์',
    },
    nav: {
      about: 'เกี่ยวกับเรา',
      curriculum: 'หลักสูตร',
      values: 'ค่านิยม',
      teachers: 'คุณครู',
      admission: 'รับสมัคร',
      calendar: 'ปฏิทิน',
      contact: 'ติดต่อเรา',
      bookVisit: 'นัดเยี่ยมชม',
      enrolmentOpen: 'เปิดรับสมัครแล้ว!',
    },
    hero: {
      badge: 'หลักสูตรการเรียนรู้นานาชาติจากประเทศนอร์เวย์ • อายุ 3–9 ปี',
      norwegianGreeting: 'Hei! Velkommen til KF Familien!',
      headline: 'เส้นทางสู่วัยเด็กที่มีความสุข จากนอร์เวย์สู่กรุงเทพฯ',
      subheading:
        'สวัสดีจากโรงเรียน KF Skolen ประเทศนอร์เวย์! เราหวังว่าคุณและลูกน้อยอันเป็นที่รักจะมีช่วงเวลาที่เปี่ยมสุขในการเรียนรู้และเติบโตไปด้วยกัน',
      primaryCta: 'นัดเยี่ยมชม / สมัครเรียน',
      secondaryCta: 'สำรวจหลักสูตรนอร์เวย์',
      highlights: [
        { value: '3–9 ปี', label: 'อนุบาล 1–3 & ประถม 1–3' },
        { value: 'ICDP', label: 'คุณครูผ่านการรับรองมาตรฐานสากล' },
        { value: 'แห่งแรก', label: 'วิทยาเขตแรกนอกประเทศนอร์เวย์' },
      ],
    },
    intro: {
      eyebrow: 'Norway to Bangkok',
      heading: 'วางรากฐานวัยเด็กที่มีความสุข ด้วยระบบการศึกษาระดับโลก',
      body: 'KF Bangkok คือวิทยาเขตแห่งแรกนอกประเทศนอร์เวย์ ประเทศที่ได้รับการจัดอันดับให้อยู่ในกลุ่มประเทศที่มีระบบการศึกษาดีที่สุดในโลก และเป็นหนึ่งในประเทศที่มีความสุขที่สุดในโลกอย่างต่อเนื่อง',
      stats: [
        {
          title: 'ต้นแบบจากนอร์เวย์',
          desc: 'ร่วมมืออย่างใกล้ชิดกับ KF Skolen ประเทศนอร์เวย์ เพื่อส่งต่อคุณภาพการเรียนรู้แบบองค์รวม',
        },
        {
          title: 'ปลอดภัยและอบอุ่น',
          desc: 'พื้นที่ที่เด็กทุกคนรู้สึกมีคุณค่า ได้รับความเข้าใจ และกล้าแสดงออกอย่างเป็นธรรมชาติ',
        },
        {
          title: 'ครอบครัวมีส่วนร่วม',
          desc: 'ผู้ปกครองทุกท่านได้รับการอบรมโปรแกรม ICDP เพื่อเติบโตไปพร้อมกับลูกอย่างสอดคล้อง',
        },
      ],
    },
    whoWeAre: {
      bannerFrom: 'KFskolen • นอร์เวย์',
      bannerTo: 'KF Bangkok • ประเทศไทย',
      eyebrow: 'เราคือใคร',
      prefix: 'ที่ KF Bangkok เด็กทุกคนรู้สึกปลอดภัยและได้รับการสนับสนุนให้เติบโตด้วย',
      animatedWords: ['ความคิดสร้างสรรค์', 'ความยืดหยุ่นทางใจ', 'ความเป็นตัวของตัวเอง', 'ความสุขในการเรียนรู้'],
      bodyPrimary:
        'ยินดีต้อนรับสู่ KF Bangkok ที่ซึ่งเด็กอายุ 3–9 ปี จะได้เริ่มต้นการเดินทางแห่งการเรียนรู้นานาชาติ ภายใต้ความร่วมมือกับ KF Skolen ประเทศนอร์เวย์',
      bodySecondary:
        'คุณครูที่ผ่านการรับรองของเราใช้โปรแกรม ICDP (International Child Development Programme) ซึ่งเป็นแนวทางพัฒนาเด็กที่ได้รับการยอมรับทั่วโลก เพื่อเสริมพลังให้เด็กทุกคนเติบโตอย่างมั่นใจ',
      ctaLine: 'มาร่วมดูแลและปลุกศักยภาพของเด็กๆ ไปด้วยกัน!',
      icdpBadge: 'Certified ICDP Programme • WHO Integrated',
      icdpTitle: '“There are no difficult children, only difficult situations involving children.”',
      icdpDesc:
        'แนวทาง ICDP ที่ได้รับการรับรองจากองค์การอนามัยโลก (WHO) มุ่งสร้างความสัมพันธ์เชิงบวกระหว่างเด็ก ครู ครอบครัว และคริสตจักร (School–Home–Church Cooperation) โดยผู้ปกครองและบุคลากรทุกท่านจะได้ร่วมอบรมตลอดปีการศึกษา',
    },
    curriculum: {
      eyebrow: 'หลักสูตรการเรียนรู้นอร์เวย์',
      heading: 'สำรวจหลักสูตร “Barnehage”: ต้นแบบการพัฒนาเด็กแบบองค์รวม',
      body: 'หลักสูตรปฐมวัยและประถมต้นของนอร์เวย์หรือที่รู้จักในชื่อ “Barnehage” ได้รับการยอมรับในระดับสากลว่าเป็นแนวทางที่มีเอกลักษณ์และได้ผลจริง โดยให้ความสำคัญกับการพัฒนาแบบองค์รวมทั้งด้านสติปัญญา สังคม อารมณ์ และร่างกาย พร้อมบ่มเพาะความเป็นอิสระ ความยืดหยุ่นทางใจ และการเชื่อมโยงกับธรรมชาติอย่างลึกซึ้ง',
      pillars: [
        {
          title: 'สติปัญญาและความอยากรู้',
          desc: 'เรียนรู้ผ่านการเล่น การตั้งคำถาม และการลงมือทำจริง เพื่อจุดประกายความรักในการเรียนรู้ตลอดชีวิต',
        },
        {
          title: 'สังคมและอารมณ์ที่มั่นคง',
          desc: 'ฝึกการเห็นอกเห็นใจ การทำงานร่วมกับผู้อื่น และการสื่อสารความรู้สึกอย่างสร้างสรรค์',
        },
        {
          title: 'ร่างกายและการเชื่อมโยงธรรมชาติ',
          desc: 'กิจกรรมกลางแจ้งและศิลปะที่ช่วยพัฒนาทักษะการเคลื่อนไหวและความแข็งแรงอย่างสมดุล',
        },
        {
          title: 'ความเป็นอิสระและความมั่นใจ',
          desc: 'เปิดพื้นที่ให้เด็กได้คิด ตัดสินใจ และแก้ปัญหาด้วยตนเองภายใต้การดูแลที่อบอุ่น',
        },
      ],
    },
    coreValues: {
      eyebrow: 'ค่านิยมหลักของ KF',
      heading: '5 ค่านิยมหลักที่หล่อหลอมทุกการเรียนรู้',
      subtitle: 'KF Bangkok ยึดมั่นใน 5 ค่านิยมหลักที่แทรกซึมอยู่ในทุกกิจกรรม การสอน และการดูแลเด็กทุกคน',
      items: [
        {
          key: 'creativity',
          title: 'ความคิดสร้างสรรค์ (CREATIVITY)',
          subtitle: 'Genesis 1:27 • สร้างความสุขและปลดปล่อยจินตนาการ',
          description: 'ตระหนักว่าเด็กทุกคนมีเอกลักษณ์และความคิดสร้างสรรค์ไร้ขีดจำกัด ออกแบบบทเรียนให้กล้าคิดนอกกรอบ',
          image: '/images/val-creativity.webp',
          accent: '#FAA819',
        },
        {
          key: 'quality',
          title: 'คุณภาพ (QUALITY)',
          subtitle: '2 Timothy 2:15 • มอบสิ่งที่ดีที่สุดในทุกงาน',
          description: 'ส่งเสริมให้เด็กทุ่มเทอย่างเต็มที่ในทุกภารกิจ ปลูกฝังความเป็นเลิศและมาตรฐานการสอนระดับสากล',
          image: '/images/val-quality.webp',
          accent: '#2397C8',
        },
        {
          key: 'truth',
          title: 'ความจริง (TRUTH)',
          subtitle: 'John 8:32 • ความซื่อสัตย์และความเที่ยงตรง',
          description: 'เน้นความจริงใจ ความโปร่งใส และการสื่อสารอย่างตรงไปตรงมาบนพื้นฐานค่านิยมพระคัมภีร์',
          image: '/images/val-truth.webp',
          accent: '#00958C',
        },
        {
          key: 'goodness',
          title: 'ความดีงาม (GOODNESS)',
          subtitle: 'Psalm 145:9 • ความรักและความเมตตาในทางปฏิบัติ',
          description: 'สอนให้เด็กแสดงออกถึงความกรุณา ความรัก และการช่วยเหลือผู้อื่นผ่านกิจกรรมประจำวัน',
          image: '/images/val-goodness.webp',
          accent: '#D91C5C',
        },
        {
          key: 'forgiveness',
          title: 'การให้อภัย (FORGIVENESS)',
          subtitle: 'Ephesians 4:32 • การให้โอกาสเริ่มต้นใหม่',
          description: 'เข้าใจคุณค่าของการให้อภัย การเห็นอกเห็นใจ และการแก้ไขความขัดแย้งอย่างสร้างสรรค์',
          image: '/images/val-forgiveness.webp',
          accent: '#1C538A',
        },
      ],
    },
    teachers: {
      eyebrow: 'คุณครูเคเอฟ',
      heading: 'ทีมผู้บริหารและคุณครู KF Bangkok',
      subtitle:
        'ทีมนักการศึกษาชาวนอร์เวย์และชาวไทยผู้เปี่ยมด้วยประสบการณ์และความรัก ที่พร้อมดูแลลูกน้อยของคุณอย่างใกล้ชิด',
      tabAll: 'ทั้งหมด (15 ท่าน)',
      tabLeadership: 'ผู้บริหารและที่ปรึกษา (7 ท่าน)',
      tabTeaching: 'ทีมคุณครูและผู้ช่วย (8 ท่าน)',
      viewPostersBtn: 'ดูภาพโปสเตอร์ทีมคุณครูต้นฉบับ',
      hidePostersBtn: 'ซ่อนภาพโปสเตอร์ต้นฉบับ',
      posterATitle: 'คณะผู้บริหารและที่ปรึกษา (2025–2026)',
      posterBTitle: 'ทีมคุณครูและผู้ช่วยคุณครู (2025–2026)',
      members: [
        { name: 'Svein', thaiTitle: 'คุณครูสเวน', role: 'ผู้ก่อตั้งเครือโรงเรียน KF Schools', group: 'leadership', initials: 'SV', badgeColor: '#2397C8' },
        { name: 'Olav', thaiTitle: 'คุณครูโอลาฟ', role: 'ผู้นำและที่ปรึกษาฝ่ายวิชาการ', group: 'leadership', initials: 'OL', badgeColor: '#00958C' },
        { name: 'Torunn', thaiTitle: 'คุณครูโทรุนน์', role: 'ครูพี่เลี้ยง (Teacher Mentor)', group: 'leadership', initials: 'TO', badgeColor: '#FAA819' },
        { name: 'Sigve', thaiTitle: 'คุณครูซิกเว', role: 'ครูพี่เลี้ยง (Teacher Mentor)', group: 'leadership', initials: 'SI', badgeColor: '#D91C5C' },
        { name: 'Puk', thaiTitle: 'คุณครูปุ๊ก', role: 'ที่ปรึกษาฝ่ายวิชาการ', group: 'leadership', initials: 'PK', badgeColor: '#2397C8' },
        { name: 'Dow', thaiTitle: 'คุณครูดาว', role: 'ผู้นำฝ่ายบริหาร', group: 'leadership', initials: 'DW', badgeColor: '#00958C' },
        { name: 'Nuk', thaiTitle: 'คุณครูนุ๊ก', role: 'ผู้จัดการฝ่ายรับสมัครและธุรการ', group: 'leadership', initials: 'NK', badgeColor: '#FAA819' },
        { name: 'Adrian', thaiTitle: 'คุณครูเอเดรียน', role: 'คุณครูประจำชั้น', group: 'teaching', initials: 'AD', badgeColor: '#2397C8' },
        { name: 'Catherine', thaiTitle: 'คุณครูแคทเธอรีน', role: 'คุณครูประจำชั้น', group: 'teaching', initials: 'CA', badgeColor: '#D91C5C' },
        { name: 'Andrea', thaiTitle: 'คุณครูแอนเดรีย', role: 'คุณครูประจำชั้น', group: 'teaching', initials: 'AN', badgeColor: '#00958C' },
        { name: 'Namkhang', thaiTitle: 'คุณครูน้ำค้าง', role: 'คุณครูภาษาไทยและวัฒนธรรม', group: 'teaching', initials: 'NM', badgeColor: '#FAA819' },
        { name: 'ARMZ', thaiTitle: 'คุณครูอาร์ม', role: 'คุณครูดนตรี', group: 'teaching', initials: 'AZ', badgeColor: '#2397C8' },
        { name: 'Bow', thaiTitle: 'คุณครูโบว์', role: 'ผู้ช่วยคุณครู', group: 'teaching', initials: 'BW', badgeColor: '#D91C5C' },
        { name: 'June', thaiTitle: 'คุณครูจูน', role: 'ผู้ช่วยคุณครู', group: 'teaching', initials: 'JN', badgeColor: '#00958C' },
        { name: 'Elida', thaiTitle: 'คุณครูเอลิดา', role: 'ผู้ช่วยคุณครู', group: 'teaching', initials: 'EL', badgeColor: '#FAA819' },
      ],
    },
    admission: {
      eyebrow: 'ขั้นตอนการรับสมัคร',
      heading: 'เส้นทางการสมัครเรียนที่ KF Bangkok',
      subtitle: '6 ขั้นตอนง่ายๆ เพื่อเริ่มต้นการเดินทางแห่งการเรียนรู้ที่มีความสุขสำหรับลูกน้อยของคุณ',
      steps: [
        {
          step: 1,
          title: 'ทำความรู้จักกับ KF Bangkok',
          summary: 'นัดเยี่ยมชมโรงเรียนและพูดคุยกับทีมงาน',
          details: 'เข้ามาสัมผัสบรรยากาศการเรียนรู้อบอุ่นสไตล์นอร์เวย์ และสอบถามข้อมูลหลักสูตรกับทีมรับสมัครของเรา',
        },
        {
          step: 2,
          title: 'ยื่นใบสมัคร (Apply)',
          summary: 'ส่งใบสมัครและเอกสารประกอบ',
          details: 'สามารถยื่นใบสมัครด้วยตนเอง ทางไปรษณีย์ หรือทางอีเมล พร้อมแนบเอกสารประกอบการสมัครให้ครบถ้วน',
        },
        {
          step: 3,
          title: 'พูดคุยต้อนรับ (Welcome Talk)',
          summary: 'พบปะและพูดคุยร่วมกับผู้เชี่ยวชาญ',
          details: 'เชิญคุณพ่อคุณแม่และน้องเข้าร่วมพูดคุยอย่างเป็นกันเองกับผู้เชี่ยวชาญของ KF Bangkok เพื่อทำความรู้จักกันมากขึ้น',
        },
        {
          step: 4,
          title: 'การตอบรับเข้าเรียน (Acceptance)',
          summary: 'รับจดหมายตอบรับและเอกสารลงทะเบียน',
          details: 'ทางโรงเรียนจะจัดส่งจดหมายตอบรับอย่างเป็นทางการ แบบฟอร์มลงทะเบียน รายการเอกสาร และใบแจ้งค่าเล่าเรียน',
        },
        {
          step: 5,
          title: 'ลงทะเบียนและชำระค่าเล่าเรียน',
          summary: 'ยืนยันสิทธิ์ที่นั่งเรียน',
          details: 'นำส่งเอกสารลงทะเบียนและชำระค่าเล่าเรียนภายในวันที่กำหนด เพื่อยืนยันสิทธิ์เข้าเรียนของบุตรหลาน',
        },
        {
          step: 6,
          title: 'เริ่มต้นการเรียนรู้แห่งความสุข',
          summary: 'อบรมผู้ปกครอง ICDP และเปิดเทอม',
          details: 'ผู้ปกครองทุกท่านจะได้รับการอบรมแนวทาง ICDP ก่อนเริ่มต้นเส้นทางการเรียนรู้ที่มีความสุขไปด้วยกัน',
        },
      ],
      ctaBannerTitle: 'พร้อมเริ่มต้นเส้นทางการเรียนรู้แล้วหรือยัง?',
      ctaBannerDesc: 'ติดต่อทีมรับสมัครของเราทาง LINE @KFBangkok หรือกรอกแบบฟอร์มนัดเยี่ยมชมโรงเรียนได้เลย',
      ctaBannerBtn: 'นัดเยี่ยมชมโรงเรียน',
    },
    ageRange: {
      eyebrow: 'เกณฑ์อายุผู้เรียน',
      heading: 'ช่วงอายุและระดับชั้นที่เปิดรับ',
      academicYear: 'ปีการศึกษา 2025 / 2026',
      periodLabel: 'สิงหาคม – กรกฎาคม',
      kindergartenLabel: 'ระดับอนุบาล (Kindergarten)',
      primaryLabel: 'ระดับประถมศึกษา (Primary)',
      calculatorTitle: 'ตรวจสอบระดับชั้นจากวันเกิดของน้อง',
      calculatorSubtitle: 'เลือกวันเดือนปีเกิดของบุตรหลาน เพื่อดูระดับชั้นที่เหมาะสมสำหรับปีการศึกษา 2025/2026',
      dobLabel: 'วันเดือนปีเกิดของน้อง',
      checkBtn: 'ตรวจสอบระดับชั้น',
      resultPrefix: 'ระดับชั้นที่เหมาะสม:',
      resultOutOfRangeYoung: 'น้องยังอายุน้อยกว่าเกณฑ์ปีการศึกษา 2025/2026 (เปิดรับเกิดถึง 31 ก.ค. 2022) สามารถติดต่อเราเพื่อลงชื่อล่วงหน้าสำหรับปีการศึกษาถัดไปได้ครับ',
      resultOutOfRangeOld: 'น้องอายุเกินเกณฑ์ระดับ Grade 3 ของปีการศึกษา 2025/2026 (เปิดรับเกิดตั้งแต่ 1 ส.ค. 2016) กรุณาติดต่อฝ่ายรับสมัครเพื่อสอบถามเพิ่มเติม',
      rows: [
        { id: 'k1', level: 'อนุบาล 1 (Kindergarten 1)', startDate: '2021-08-01', endDate: '2022-07-31', dateRangeLabel: '01 ส.ค. 2021 – 31 ก.ค. 2022', ageLabel: '3–4 ปี', category: 'kindergarten' },
        { id: 'k2', level: 'อนุบาล 2 (Kindergarten 2)', startDate: '2020-08-01', endDate: '2021-07-31', dateRangeLabel: '01 ส.ค. 2020 – 31 ก.ค. 2021', ageLabel: '4–5 ปี', category: 'kindergarten' },
        { id: 'k3', level: 'อนุบาล 3 (Kindergarten 3)', startDate: '2019-08-01', endDate: '2020-07-31', dateRangeLabel: '01 ส.ค. 2019 – 31 ก.ค. 2020', ageLabel: '5–6 ปี', category: 'kindergarten' },
        { id: 'g1', level: 'ประถม 1 (Grade 1)', startDate: '2018-08-01', endDate: '2019-07-31', dateRangeLabel: '01 ส.ค. 2018 – 31 ก.ค. 2019', ageLabel: '6–7 ปี', category: 'primary' },
        { id: 'g2', level: 'ประถม 2 (Grade 2)', startDate: '2017-08-01', endDate: '2018-07-31', dateRangeLabel: '01 ส.ค. 2017 – 31 ก.ค. 2018', ageLabel: '7–8 ปี', category: 'primary' },
        { id: 'g3', level: 'ประถม 3 (Grade 3)', startDate: '2016-08-01', endDate: '2017-07-31', dateRangeLabel: '01 ส.ค. 2016 – 31 ก.ค. 2017', ageLabel: '8–9 ปี', category: 'primary' },
      ],
    },
    empowered: {
      eyebrow: 'Every Child Matters',
      heading: 'เด็กทุกคนได้รับพลังแห่งการเติบโต',
      subheading: 'ผ่านเสียงดนตรี การเล่นอย่างมีความหมาย และความสัมพันธ์ที่อบอุ่นในห้องเรียน',
    },
    calendar: {
      eyebrow: 'ปฏิทินการศึกษา',
      heading: 'กำหนดการเรียน ปีการศึกษา 2025 / 2026',
      academicYear: '2025 / 2026',
      periodLabel: 'สิงหาคม – มิถุนายน',
      enrolmentBubble: 'เปิดรับสมัครแล้ว!',
      periods: [
        {
          id: 'god-sommer',
          badge: 'คอร์สเตรียมความพร้อม',
          title: 'GOD SOMMER',
          subtitle: 'Preparation Course',
          quarters: [{ label: 'ช่วงเวลาเรียน', dates: '30 มิ.ย. 2025 – 11 ก.ค. 2025' }],
          accent: '#FAA819',
        },
        {
          id: 'term-1',
          badge: 'ภาคเรียนที่ 1',
          title: '1st TERM',
          quarters: [
            { label: 'ไตรมาสที่ 1 (1st Quarter)', dates: '14 ส.ค. 2025 – 17 ต.ค. 2025' },
            { label: 'ไตรมาสที่ 2 (2nd Quarter)', dates: '27 ต.ค. 2025 – 16 ม.ค. 2026' },
          ],
          accent: '#2397C8',
        },
        {
          id: 'term-2',
          badge: 'ภาคเรียนที่ 2',
          title: '2nd TERM',
          quarters: [
            { label: 'ไตรมาสที่ 3 (3rd Quarter)', dates: '19 ม.ค. 2026 – 27 มี.ค. 2026' },
            { label: 'ไตรมาสที่ 4 (4th Quarter)', dates: '30 มี.ค. 2026 – 19 มิ.ย. 2026' },
          ],
          accent: '#00958C',
        },
      ],
    },
    contact: {
      eyebrow: 'ติดต่อเรา',
      heading: 'มาเยี่ยมชม KF Bangkok ด้วยตัวคุณเอง',
      subtitle: 'ยินดีให้คำปรึกษาและต้อนรับทุกครอบครัวสู่แคมปัสย่านรามอินทรา ใกล้รถไฟฟ้าสายสีชมพู',
      locationTitle: 'ที่ตั้งโรงเรียน',
      address: '77 ซอยรามอินทรา 51 แขวงท่าแร้ง เขตบางเขน กรุงเทพมหานคร 10230',
      openGoogleMaps: 'เปิดนำทางใน Google Maps',
      hoursTitle: 'เวลาทำการ',
      hours: '08:00 – 15:30 น. (วันจันทร์ – วันศุกร์)',
      channelsTitle: 'ช่องทางการติดต่อ',
      phoneLabel: 'โทรศัพท์',
      lineLabel: 'LINE Official',
      emailLabel: 'อีเมล',
      mapTitle: 'แผนที่เดินทางสู่ KF Bangkok',
      mapSubtitle: 'เข้าซอยรามอินทรา 51 ใกล้ D Condo รามอินทรา และรถไฟฟ้าสายสีชมพู สถานีมัยลาภ / รามอินทรา กม.4',
      formTitle: 'นัดเยี่ยมชมโรงเรียน / สอบถามข้อมูล',
      formSubtitle: 'ฝากข้อมูลไว้เพื่อให้ทีมรับสมัครติดต่อกลับและนัดวันเยี่ยมชมที่สะดวก',
      parentName: 'ชื่อ-นามสกุล ผู้ปกครอง',
      parentNamePlaceholder: 'เช่น คุณสมชาย ใจดี',
      phoneOrLine: 'เบอร์โทรศัพท์ หรือ LINE ID',
      phoneOrLinePlaceholder: '08x-xxx-xxxx / LINE ID',
      emailField: 'อีเมล',
      emailPlaceholder: 'parent@example.com',
      childAge: 'ระดับชั้นที่สนใจ',
      childAgeOptions: [
        'Kindergarten 1 (3–4 ปี)',
        'Kindergarten 2 (4–5 ปี)',
        'Kindergarten 3 (5–6 ปี)',
        'Grade 1 (6–7 ปี)',
        'Grade 2 (7–8 ปี)',
        'Grade 3 (8–9 ปี)',
        'คอร์สเตรียมความพร้อม God Sommer',
      ],
      messageLabel: 'ข้อความเพิ่มเติม (ไม่บังคับ)',
      messagePlaceholder: 'ระบุวันที่สะดวกเยี่ยมชม หรือคำถามที่ต้องการสอบถาม...',
      submitBtn: 'ส่งคำขอนัดเยี่ยมชม',
      submittedTitle: 'ได้รับข้อมูลเรียบร้อยแล้ว!',
      submittedDesc:
        'ขอบคุณที่สนใจ KF Bangkok ทีมฝ่ายรับสมัครจะติดต่อกลับโดยเร็วที่สุด หรือสามารถแอด LINE @KFBangkok เพื่อพูดคุยได้ทันทีครับ',
      sendAnother: 'ส่งข้อความอีกครั้ง',
    },
    collaboration: {
      eyebrow: 'ความร่วมมือระดับนานาชาติ',
      heading: 'พันธมิตรผู้ร่วมก่อตั้งและสนับสนุน',
      subtitle: 'KF Bangkok ดำเนินงานภายใต้ความร่วมมือขององค์กรด้านการศึกษาและมูลนิธิจากประเทศนอร์เวย์และประเทศไทย',
    },
    footer: {
      tagline: 'หลักสูตรการเรียนรู้นานาชาติจากประเทศนอร์เวย์ สำหรับเด็กอายุ 3–9 ปี ในกรุงเทพมหานคร',
      quickLinks: 'เมนูลัด',
      contactHeading: 'ติดต่อ KF Bangkok',
      copyright: 'KF Bangkok เป็นโครงการภายใต้มูลนิธิเน็กซัส (Nexus Foundation) © 2026 สงวนลิขสิทธิ์',
    },
  },

  en: {
    meta: {
      langName: 'English',
      shortLabel: 'EN',
      flag: '🇬🇧',
      pageTitle: 'KF Bangkok — International Learning Programme from Norway',
    },
    nav: {
      about: 'About Us',
      curriculum: 'Curriculum',
      values: 'Core Values',
      teachers: 'Teachers',
      admission: 'Admissions',
      calendar: 'Calendar',
      contact: 'Contact',
      bookVisit: 'Book a Visit',
      enrolmentOpen: 'Enrolment Now Open!',
    },
    hero: {
      badge: 'English-Medium International Programme from Norway • Ages 3–9',
      norwegianGreeting: 'Hei! Velkommen til KF Familien!',
      headline: 'Way to a Happier Childhood from Norway to Bangkok',
      subheading:
        'Hello from KF School in Norway! Taught primarily in English for international & local families (welcoming English, Chinese, Thai & Nordic communities).',
      primaryCta: 'Book a Campus Visit',
      secondaryCta: 'Explore the Curriculum',
      highlights: [
        { value: 'English', label: 'Primary Language of Instruction' },
        { value: 'Ages 3–9', label: 'Kindergarten 1–3 & Grades 1–3' },
        { value: 'ICDP', label: 'WHO-Integrated Child Development' },
      ],
    },
    intro: {
      eyebrow: 'Norway to Bangkok',
      heading: 'Building a Joyful Foundation with World-Leading Education',
      body: 'KF Bangkok is the first campus outside Norway — a nation consistently ranked at the top of the World’s Best Education Charts and among the World’s Happiest Countries.',
      stats: [
        {
          title: 'Norwegian Excellence',
          desc: 'Developed in close collaboration with KF Skolen in Norway for authentic holistic learning.',
        },
        {
          title: 'Safe & Nurturing',
          desc: 'A warm environment where every child feels valued, heard, and encouraged to explore.',
        },
        {
          title: 'Partnering with Parents',
          desc: 'Enrolled parents receive ICDP training so home and school grow together in harmony.',
        },
      ],
    },
    whoWeAre: {
      bannerFrom: 'KFskolen • NORWAY',
      bannerTo: 'KF Bangkok • THAILAND',
      eyebrow: 'Who We Are',
      prefix: 'At KF Bangkok, every child feels safe and supported to grow with',
      animatedWords: ['creativity', 'resilience', 'authentic being', 'joyful curiosity'],
      bodyPrimary:
        'Welcome to KF Bangkok, where children aged 3–9 embark on an international learning journey in collaboration with KF Skolen (Norway).',
      bodySecondary:
        'Our certified teachers implement the renowned ICDP (International Child Development Programme), empowering every child through world-recognized methods.',
      ctaLine: 'Join us in nurturing young minds!',
      icdpBadge: 'Certified ICDP Programme • WHO Integrated',
      icdpTitle: '“There are no difficult children, only difficult situations involving children.”',
      icdpDesc:
        'Recognized worldwide and integrated with the World Health Organization (WHO), ICDP builds positive child–caregiver relationships through our unique school–home–church cooperation.',
    },
    curriculum: {
      eyebrow: 'Norwegian Curriculum',
      heading: 'Exploring the Norwegian Curriculum: A Model of Holistic Development',
      body: 'The Norwegian curriculum, known as “Barnehage”, is internationally recognized for its unique and effective approach to early childhood education. This curriculum prioritizes holistic development, encompassing cognitive, social, emotional, and physical aspects of a child’s growth. It stands out for its commitment to fostering independence, resilience, and a deep connection with nature.',
      pillars: [
        {
          title: 'Cognitive & Play-Based Inquiry',
          desc: 'Learning through curiosity, play, and hands-on discovery that sparks lifelong motivation.',
        },
        {
          title: 'Social & Emotional Growth',
          desc: 'Cultivating empathy, friendship, communication, and emotional resilience every day.',
        },
        {
          title: 'Physical & Nature Connection',
          desc: 'Active outdoor play, music, and movement connected closely with the natural world.',
        },
        {
          title: 'Independence & Confidence',
          desc: 'Encouraging children to think independently, try new things, and build genuine self-belief.',
        },
      ],
    },
    coreValues: {
      eyebrow: 'KF Core Values',
      heading: '5 Core Values That Shape Every Day',
      subtitle: 'KF Bangkok has 5 core values that permeate all our teaching, relationships, and community life.',
      items: [
        {
          key: 'creativity',
          title: 'CREATIVITY',
          subtitle: 'Genesis 1:27 • Boundless imagination',
          description: 'Recognizes each child as a unique individual with boundless creativity, encouraging them to think outside the box.',
          image: '/images/val-creativity.webp',
          accent: '#FAA819',
        },
        {
          key: 'quality',
          title: 'QUALITY',
          subtitle: '2 Timothy 2:15 • Excellence in every task',
          description: 'Encourages children to give their best in every task, instilling excellence as an honor to their efforts and community.',
          image: '/images/val-quality.webp',
          accent: '#2397C8',
        },
        {
          key: 'truth',
          title: 'TRUTH',
          subtitle: 'John 8:32 • Integrity and authenticity',
          description: 'Emphasizes honesty, integrity, and authenticity through transparent communication rooted in biblical values.',
          image: '/images/val-truth.webp',
          accent: '#00958C',
        },
        {
          key: 'goodness',
          title: 'GOODNESS',
          subtitle: 'Psalm 145:9 • Kindness, grace & love',
          description: 'Teaches children to demonstrate kindness, grace, and love through positive daily interactions and social projects.',
          image: '/images/val-goodness.webp',
          accent: '#D91C5C',
        },
        {
          key: 'forgiveness',
          title: 'FORGIVENESS',
          subtitle: 'Ephesians 4:32 • Giving second chances',
          description: 'Understanding the importance of forgiveness, empathy, and resolving conflicts constructively.',
          image: '/images/val-forgiveness.webp',
          accent: '#1C538A',
        },
      ],
    },
    teachers: {
      eyebrow: 'KF Bangkok Teachers',
      heading: 'Meet Our Dedicated Team',
      subtitle:
        'Our international team of Norwegian and Thai educators, mentors, and leaders dedicated to your child’s flourishing.',
      tabAll: 'All Team (15)',
      tabLeadership: 'Leadership & Mentors (7)',
      tabTeaching: 'Teachers & Assistants (8)',
      viewPostersBtn: 'View Original Illustrated Team Posters',
      hidePostersBtn: 'Hide Original Posters',
      posterATitle: 'Leadership & Mentors (2025–2026)',
      posterBTitle: 'Teachers & Assistants (2025–2026)',
      members: [
        { name: 'Svein', thaiTitle: 'Kru Svein', role: 'Founder of KF Schools', group: 'leadership', initials: 'SV', badgeColor: '#2397C8' },
        { name: 'Olav', thaiTitle: 'Kru Olav', role: 'Academic Leader & Advisor', group: 'leadership', initials: 'OL', badgeColor: '#00958C' },
        { name: 'Torunn', thaiTitle: 'Kru Torunn', role: 'Teacher Mentor', group: 'leadership', initials: 'TO', badgeColor: '#FAA819' },
        { name: 'Sigve', thaiTitle: 'Kru Sigve', role: 'Teacher Mentor', group: 'leadership', initials: 'SI', badgeColor: '#D91C5C' },
        { name: 'Puk', thaiTitle: 'Kru Puk', role: 'Academic Consultant', group: 'leadership', initials: 'PK', badgeColor: '#2397C8' },
        { name: 'Dow', thaiTitle: 'Kru Dow', role: 'Administrative Leader', group: 'leadership', initials: 'DW', badgeColor: '#00958C' },
        { name: 'Nuk', thaiTitle: 'Kru Nuk', role: 'Admission & Administrative Manager', group: 'leadership', initials: 'NK', badgeColor: '#FAA819' },
        { name: 'Adrian', thaiTitle: 'Kru Adrian', role: 'Class Teacher', group: 'teaching', initials: 'AD', badgeColor: '#2397C8' },
        { name: 'Catherine', thaiTitle: 'Kru Catherine', role: 'Class Teacher', group: 'teaching', initials: 'CA', badgeColor: '#D91C5C' },
        { name: 'Andrea', thaiTitle: 'Kru Andrea', role: 'Class Teacher', group: 'teaching', initials: 'AN', badgeColor: '#00958C' },
        { name: 'Namkhang', thaiTitle: 'Kru Namkhang', role: 'Thai Language & Culture Teacher', group: 'teaching', initials: 'NM', badgeColor: '#FAA819' },
        { name: 'ARMZ', thaiTitle: 'Kru ARMZ', role: 'Music Teacher', group: 'teaching', initials: 'AZ', badgeColor: '#2397C8' },
        { name: 'Bow', thaiTitle: 'Kru Bow', role: 'Teacher Assistant', group: 'teaching', initials: 'BW', badgeColor: '#D91C5C' },
        { name: 'June', thaiTitle: 'Kru June', role: 'Teacher Assistant', group: 'teaching', initials: 'JN', badgeColor: '#00958C' },
        { name: 'Elida', thaiTitle: 'Kru Elida', role: 'Teacher Assistant', group: 'teaching', initials: 'EL', badgeColor: '#FAA819' },
      ],
    },
    admission: {
      eyebrow: 'Admissions',
      heading: 'Your Enrolment Journey',
      subtitle: 'Six clear, welcoming steps to join the KF Bangkok community.',
      steps: [
        {
          step: 1,
          title: 'Getting to Know KF Bangkok',
          summary: 'Visit our campus and meet our team',
          details: 'Schedule a friendly campus visit to experience our Norwegian learning spaces and ask any questions about the programme.',
        },
        {
          step: 2,
          title: 'Apply',
          summary: 'Submit your application & documents',
          details: 'Apply in person, by post, or via email with the completed application form and required supporting documents.',
        },
        {
          step: 3,
          title: 'Welcome Talk',
          summary: 'Family meeting with our KF expert',
          details: 'Parents and child attend a warm, relaxed Welcome Talk with a KF Bangkok specialist to get to know each other.',
        },
        {
          step: 4,
          title: 'Acceptance',
          summary: 'Official offer & enrolment package',
          details: 'Receive your official acceptance letter, enrolment form, document checklist, and tuition & fees invoice.',
        },
        {
          step: 5,
          title: 'Enrolment & Payment',
          summary: 'Confirm and secure your child’s seat',
          details: 'Submit the signed enrolment documents and complete fee payment by the due date to secure your child’s place.',
        },
        {
          step: 6,
          title: 'Start the Happy Learning Journey',
          summary: 'ICDP parent training & first day',
          details: 'Parents participate in ICDP training to partner closely with our teachers as your child begins their joyful journey.',
        },
      ],
      ctaBannerTitle: 'Ready to Begin Your Child’s Journey?',
      ctaBannerDesc: 'Reach out via LINE @KFBangkok or book a campus tour below — we would love to meet your family.',
      ctaBannerBtn: 'Book a Campus Tour',
    },
    ageRange: {
      eyebrow: 'Age Range',
      heading: 'Age Placement Guide',
      academicYear: 'Academic Year 2025 / 2026',
      periodLabel: 'August – July',
      kindergartenLabel: 'Kindergarten',
      primaryLabel: 'Primary School',
      calculatorTitle: 'Quick Grade & Age Finder',
      calculatorSubtitle: 'Enter your child’s date of birth to see their matching KF Bangkok class for 2025/2026.',
      dobLabel: 'Child’s Date of Birth',
      checkBtn: 'Check Placement',
      resultPrefix: 'Eligible Class:',
      resultOutOfRangeYoung: 'Your child is slightly younger than the 2025/2026 intake (up to 31 Jul 2022). Contact us to register early interest for next year!',
      resultOutOfRangeOld: 'Your child is above the 2025/2026 Grade 3 cutoff (from 01 Aug 2016). Please contact our admissions office for guidance.',
      rows: [
        { id: 'k1', level: 'Kindergarten 1', startDate: '2021-08-01', endDate: '2022-07-31', dateRangeLabel: '01 AUG 2021 – 31 JUL 2022', ageLabel: '3–4 yrs', category: 'kindergarten' },
        { id: 'k2', level: 'Kindergarten 2', startDate: '2020-08-01', endDate: '2021-07-31', dateRangeLabel: '01 AUG 2020 – 31 JUL 2021', ageLabel: '4–5 yrs', category: 'kindergarten' },
        { id: 'k3', level: 'Kindergarten 3', startDate: '2019-08-01', endDate: '2020-07-31', dateRangeLabel: '01 AUG 2019 – 31 JUL 2020', ageLabel: '5–6 yrs', category: 'kindergarten' },
        { id: 'g1', level: 'Grade 1', startDate: '2018-08-01', endDate: '2019-07-31', dateRangeLabel: '01 AUG 2018 – 31 JUL 2019', ageLabel: '6–7 yrs', category: 'primary' },
        { id: 'g2', level: 'Grade 2', startDate: '2017-08-01', endDate: '2018-07-31', dateRangeLabel: '01 AUG 2017 – 31 JUL 2018', ageLabel: '7–8 yrs', category: 'primary' },
        { id: 'g3', level: 'Grade 3', startDate: '2016-08-01', endDate: '2017-07-31', dateRangeLabel: '01 AUG 2016 – 31 JUL 2017', ageLabel: '8–9 yrs', category: 'primary' },
      ],
    },
    empowered: {
      eyebrow: 'Every Child Matters',
      heading: 'Every Child Empowered',
      subheading: 'Through music, joyful discovery, and meaningful relationships every single day.',
    },
    calendar: {
      eyebrow: 'Academic Calendar',
      heading: 'School Calendar 2025 / 2026',
      academicYear: '2025 / 2026',
      periodLabel: 'August – June',
      enrolmentBubble: 'ENROLMENT NOW OPEN!',
      periods: [
        {
          id: 'god-sommer',
          badge: 'Summer Preparation',
          title: 'GOD SOMMER',
          subtitle: 'Preparation Course',
          quarters: [{ label: 'Course Dates', dates: '30 JUN 2025 – 11 JUL 2025' }],
          accent: '#FAA819',
        },
        {
          id: 'term-1',
          badge: 'Semester 1',
          title: '1st TERM',
          quarters: [
            { label: '1st Quarter', dates: '14 AUG 2025 – 17 OCT 2025' },
            { label: '2nd Quarter', dates: '27 OCT 2025 – 16 JAN 2026' },
          ],
          accent: '#2397C8',
        },
        {
          id: 'term-2',
          badge: 'Semester 2',
          title: '2nd TERM',
          quarters: [
            { label: '3rd Quarter', dates: '19 JAN 2026 – 27 MAR 2026' },
            { label: '4th Quarter', dates: '30 MAR 2026 – 19 JUN 2026' },
          ],
          accent: '#00958C',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact Us',
      heading: 'Visit KF Bangkok',
      subtitle: 'We welcome families to visit our Ramindra campus near the MRT Pink Line.',
      locationTitle: 'Location',
      address: '77 Ramindra 51 Alley, Tha Raeng, Bang Khen, Bangkok 10230',
      openGoogleMaps: 'Open in Google Maps',
      hoursTitle: 'Our Hours',
      hours: '08:00 AM – 03:30 PM, Monday – Friday',
      channelsTitle: 'Contact Channels',
      phoneLabel: 'Phone',
      lineLabel: 'LINE Official',
      emailLabel: 'Email',
      mapTitle: 'Illustrated Campus Map',
      mapSubtitle: 'Located on Soi Ramindra 51, near D Condo Ramindra and MRT Pink Line (Maiyalap & Ramindra Kor Mor 4).',
      formTitle: 'Book a Campus Tour / Inquiry',
      formSubtitle: 'Leave your details and our admissions manager will reach out promptly.',
      parentName: 'Parent’s Full Name',
      parentNamePlaceholder: 'e.g. Anna Lindqvist',
      phoneOrLine: 'Phone Number or LINE ID',
      phoneOrLinePlaceholder: 'e.g. +66 8x xxx xxxx',
      emailField: 'Email Address',
      emailPlaceholder: 'parent@example.com',
      childAge: 'Programme of Interest',
      childAgeOptions: [
        'Kindergarten 1 (3–4 yrs)',
        'Kindergarten 2 (4–5 yrs)',
        'Kindergarten 3 (5–6 yrs)',
        'Grade 1 (6–7 yrs)',
        'Grade 2 (7–8 yrs)',
        'Grade 3 (8–9 yrs)',
        'God Sommer Preparation Course',
      ],
      messageLabel: 'Message (Optional)',
      messagePlaceholder: 'Preferred visit date or any questions for our team...',
      submitBtn: 'Request a Campus Visit',
      submittedTitle: 'Thank You! Inquiry Received',
      submittedDesc:
        'Our admissions team will contact you shortly. For immediate assistance, you can also chat with us on LINE @KFBangkok.',
      sendAnother: 'Send Another Inquiry',
    },
    collaboration: {
      eyebrow: 'The Collaboration',
      heading: 'Our Partners & Founders',
      subtitle: 'KF Bangkok is made possible through strong international partnership between Norway and Thailand.',
    },
    footer: {
      tagline: 'International Learning Programme from Norway for children aged 3–9 in Bangkok.',
      quickLinks: 'Quick Links',
      contactHeading: 'Contact KF Bangkok',
      copyright: 'KF Bangkok is a project of Nexus Foundation © 2026. All rights reserved.',
    },
  },

  no: {
    meta: {
      langName: 'Norsk',
      shortLabel: 'NO',
      flag: '🇳🇴',
      pageTitle: 'KF Bangkok — Internasjonalt læringsprogram fra Norge',
    },
    nav: {
      about: 'Om oss',
      curriculum: 'Læreplan',
      values: 'Kjerneverdier',
      teachers: 'Lærere',
      admission: 'Opptak',
      calendar: 'Skolekalender',
      contact: 'Kontakt',
      bookVisit: 'Avtal besøk',
      enrolmentOpen: 'Opptak er åpent!',
    },
    hero: {
      badge: 'Internasjonalt læringsprogram fra Norge • 3–9 år',
      norwegianGreeting: 'Hei! Velkommen til KF Familien!',
      headline: 'Veien til en lykkeligere barndom — fra Norge til Bangkok',
      subheading:
        'Hei fra KF Skolen i Norge! Vi håper du og dine kjære små har en fantastisk tid med læring, lek og vekst.',
      primaryCta: 'Avtal skolebesøk',
      secondaryCta: 'Utforsk norsk læreplan',
      highlights: [
        { value: '3–9 år', label: 'Barnehage 1–3 & 1.–3. trinn' },
        { value: 'ICDP', label: 'Sertifiserte ICDP-pedagoger' },
        { value: '1. campus', label: 'Første KF-campus utenfor Norge' },
      ],
    },
    intro: {
      eyebrow: 'Fra Norge til Bangkok',
      heading: 'Et trygt fundament basert på norsk pedagogikk i verdensklasse',
      body: 'KF Bangkok er den første campusen utenfor Norge — et land som år etter år rangeres i verdenstoppen både for utdanning og livsglede.',
      stats: [
        {
          title: 'Norsk kvalitet',
          desc: 'Utviklet i tett samarbeid med KF Skolen i Norge for helhetlig og meningsfull læring.',
        },
        {
          title: 'Trygt og inkluderende',
          desc: 'Et varmt miljø der hvert barn blir sett, lyttet til og oppmuntret til å blomstre.',
        },
        {
          title: 'Samarbeid med foreldre',
          desc: 'Alle foreldre får opplæring i ICDP slik at hjem og skole trekker i samme retning.',
        },
      ],
    },
    whoWeAre: {
      bannerFrom: 'KFskolen • NORGE',
      bannerTo: 'KF Bangkok • THAILAND',
      eyebrow: 'Hvem vi er',
      prefix: 'På KF Bangkok føler hvert barn seg trygt og støttet til å vokse med',
      animatedWords: ['kreativitet', 'robusthet', 'trygg identitet', 'læringsglede'],
      bodyPrimary:
        'Velkommen til KF Bangkok, der barn i alderen 3–9 år legger ut på en internasjonal læringsreise i samarbeid med KF Skolen i Norge.',
      bodySecondary:
        'Våre sertifiserte lærere anvender det anerkjente programmet ICDP (International Child Development Programme), som styrker hvert barn gjennom verdensledende metoder.',
      ctaLine: 'Bli med oss i å forme unge sinn!',
      icdpBadge: 'Sertifisert ICDP-program • WHO',
      icdpTitle: '«Det finnes ingen vanskelige barn, bare vanskelige situasjoner rundt barn.»',
      icdpDesc:
        'ICDP er anerkjent internasjonalt og integrert med Verdens helseorganisasjon (WHO). Gjennom vårt unike samarbeid mellom skole, hjem og kirke styrker vi relasjonen rundt hvert barn.',
    },
    curriculum: {
      eyebrow: 'Norsk læreplan',
      heading: 'Den norske modellen: Helhetlig utvikling gjennom Barnehage-pedagogikk',
      body: 'Den norske modellen, kjent som «Barnehage», er internasjonalt anerkjent for sin unike og effektive tilnærming til tidlig læring. Læreplanen prioriterer helhetlig utvikling — kognitivt, sosialt, emosjonelt og fysisk — og utmerker seg ved å fremme selvstendighet, livsmestring og en nær tilknytning til naturen.',
      pillars: [
        {
          title: 'Lekbasert nysgjerrighet',
          desc: 'Læring gjennom lek, utforskning og undring som skaper varig motivasjon.',
        },
        {
          title: 'Sosial og emosjonell vekst',
          desc: 'Utvikling av empati, vennskap, samarbeid og god kommunikasjon i hverdagen.',
        },
        {
          title: 'Bevegelse og naturglede',
          desc: 'Aktiv utendørslek, musikk og skaperglede i samspill med naturen.',
        },
        {
          title: 'Selvstendighet og mestring',
          desc: 'Barn får rom til å tenke selv, prøve nye ting og bygge ekte selvtillit.',
        },
      ],
    },
    coreValues: {
      eyebrow: 'KF Kjerneverdier',
      heading: '5 kjerneverdier som preger alt vi gjør',
      subtitle: 'KF Bangkok har 5 kjerneverdier som gjennomsyrer undervisningen, fellesskapet og møtet med hvert barn.',
      items: [
        {
          key: 'creativity',
          title: 'KREATIVITET (CREATIVITY)',
          subtitle: 'Skape glede og frigjøre energi',
          description: 'Oppmuntre til fantasi, skaperglede og nysgjerrig utforskning hver dag.',
          image: '/images/val-creativity.webp',
          accent: '#FAA819',
        },
        {
          key: 'quality',
          title: 'KVALITET (QUALITY)',
          subtitle: 'Hvert barn fortjener vårt beste',
          description: 'Høy faglig standard, varm omsorg og trygge læringsomgivelser.',
          image: '/images/val-quality.webp',
          accent: '#2397C8',
        },
        {
          key: 'truth',
          title: 'SANNHET (TRUTH)',
          subtitle: 'Integritet og ærlighet',
          description: 'Bygge tillit, åpenhet og mot til å gjøre det som er rett.',
          image: '/images/val-truth.webp',
          accent: '#00958C',
        },
        {
          key: 'goodness',
          title: 'GODHET (GOODNESS)',
          subtitle: 'Kjærlighet i praksis',
          description: 'Vise vennlighet, raushet og ekte omsorg for hverandre i hverdagen.',
          image: '/images/val-goodness.webp',
          accent: '#D91C5C',
        },
        {
          key: 'forgiveness',
          title: 'TILGIVELSE (FORGIVENESS)',
          subtitle: 'Alltid mulig å starte på nytt',
          description: 'Et trygt fellesskap der feil er naturlige steg i læring og vekst.',
          image: '/images/val-forgiveness.webp',
          accent: '#1C538A',
        },
      ],
    },
    teachers: {
      eyebrow: 'Våre lærere',
      heading: 'Møt teamet ved KF Bangkok',
      subtitle:
        'Et dedikert internasjonalt team av norske og thailandske pedagoger, veiledere og ledere.',
      tabAll: 'Hele teamet (15)',
      tabLeadership: 'Ledelse & veiledere (7)',
      tabTeaching: 'Lærere & assistenter (8)',
      viewPostersBtn: 'Vis originale illustrerte lagplakater',
      hidePostersBtn: 'Skjul originale plakater',
      posterATitle: 'Ledelse og veiledere (2025–2026)',
      posterBTitle: 'Lærere og assistenter (2025–2026)',
      members: [
        { name: 'Svein', thaiTitle: 'Kru Svein', role: 'Grunnlegger av KF-skolene', group: 'leadership', initials: 'SV', badgeColor: '#2397C8' },
        { name: 'Olav', thaiTitle: 'Kru Olav', role: 'Faglig leder og rådgiver', group: 'leadership', initials: 'OL', badgeColor: '#00958C' },
        { name: 'Torunn', thaiTitle: 'Kru Torunn', role: 'Lærerveileder (Mentor)', group: 'leadership', initials: 'TO', badgeColor: '#FAA819' },
        { name: 'Sigve', thaiTitle: 'Kru Sigve', role: 'Lærerveileder (Mentor)', group: 'leadership', initials: 'SI', badgeColor: '#D91C5C' },
        { name: 'Puk', thaiTitle: 'Kru Puk', role: 'Faglig konsulent', group: 'leadership', initials: 'PK', badgeColor: '#2397C8' },
        { name: 'Dow', thaiTitle: 'Kru Dow', role: 'Administrativ leder', group: 'leadership', initials: 'DW', badgeColor: '#00958C' },
        { name: 'Nuk', thaiTitle: 'Kru Nuk', role: 'Opptaks- og administrasjonsansvarlig', group: 'leadership', initials: 'NK', badgeColor: '#FAA819' },
        { name: 'Adrian', thaiTitle: 'Kru Adrian', role: 'Kontaktlærer', group: 'teaching', initials: 'AD', badgeColor: '#2397C8' },
        { name: 'Catherine', thaiTitle: 'Kru Catherine', role: 'Kontaktlærer', group: 'teaching', initials: 'CA', badgeColor: '#D91C5C' },
        { name: 'Andrea', thaiTitle: 'Kru Andrea', role: 'Kontaktlærer', group: 'teaching', initials: 'AN', badgeColor: '#00958C' },
        { name: 'Namkhang', thaiTitle: 'Kru Namkhang', role: 'Lærer i thai språk og kultur', group: 'teaching', initials: 'NM', badgeColor: '#FAA819' },
        { name: 'ARMZ', thaiTitle: 'Kru ARMZ', role: 'Musikklærer', group: 'teaching', initials: 'AZ', badgeColor: '#2397C8' },
        { name: 'Bow', thaiTitle: 'Kru Bow', role: 'Lærerassistent', group: 'teaching', initials: 'BW', badgeColor: '#D91C5C' },
        { name: 'June', thaiTitle: 'Kru June', role: 'Lærerassistent', group: 'teaching', initials: 'JN', badgeColor: '#00958C' },
        { name: 'Elida', thaiTitle: 'Kru Elida', role: 'Lærerassistent', group: 'teaching', initials: 'EL', badgeColor: '#FAA819' },
      ],
    },
    admission: {
      eyebrow: 'Opptaksprosess',
      heading: 'Veien inn til KF Bangkok',
      subtitle: 'Seks enkle og trygge steg for å bli en del av KF Bangkok-familien.',
      steps: [
        {
          step: 1,
          title: 'Bli kjent med KF Bangkok',
          summary: 'Besøk campus og møt teamet vårt',
          details: 'Avtal et uforpliktende besøk for å oppleve våre lokaler og stille spørsmål om læreplanen.',
        },
        {
          step: 2,
          title: 'Søk om plass (Apply)',
          summary: 'Send inn søknadsskjema og dokumenter',
          details: 'Søk personlig, per post eller via e-post med utfylt søknadsskjema og nødvendige vedlegg.',
        },
        {
          step: 3,
          title: 'Velkomstsamtale',
          summary: 'Samtale med vår pedagogiske rådgiver',
          details: 'Foreldre og barn deltar på en hyggelig velkomstsamtale med en spesialist fra KF Bangkok.',
        },
        {
          step: 4,
          title: 'Opptakstilbud',
          summary: 'Offisielt opptaksbrev og informasjon',
          details: 'Dere mottar offisielt opptaksbrev, innmeldingsskjema, sjekkliste for dokumenter og faktura.',
        },
        {
          step: 5,
          title: 'Innmelding og betaling',
          summary: 'Bekreft og sikre skoleplassen',
          details: 'Lever signerte dokumenter og betal innen fristen for å sikre barnets plass ved skolen.',
        },
        {
          step: 6,
          title: 'Start på en glad læringsreise',
          summary: 'ICDP-foreldrekurs og skolestart',
          details: 'Foreldre gjennomfører ICDP-opplæring som forberedelse til en trygg og gledelig skolestart.',
        },
      ],
      ctaBannerTitle: 'Klar for å starte læringsreisen?',
      ctaBannerDesc: 'Kontakt oss på LINE @KFBangkok eller send en forespørsel om skolebesøk nedenfor.',
      ctaBannerBtn: 'Avtal skolebesøk',
    },
    ageRange: {
      eyebrow: 'Aldersgrupper',
      heading: 'Aldersinndeling og klassetrinn',
      academicYear: 'Skoleåret 2025 / 2026',
      periodLabel: 'August – Juli',
      kindergartenLabel: 'Barnehage (Kindergarten)',
      primaryLabel: 'Grunnskole (Primary)',
      calculatorTitle: 'Finn riktig klassetrinn etter fødselsdato',
      calculatorSubtitle: 'Velg barnets fødselsdato for å se hvilket trinn som passer for skoleåret 2025/2026.',
      dobLabel: 'Barnets fødselsdato',
      checkBtn: 'Sjekk klassetrinn',
      resultPrefix: 'Anbefalt trinn:',
      resultOutOfRangeYoung: 'Barnet er litt yngre enn opptaket for 2025/2026 (født til 31. jul. 2022). Ta gjerne kontakt for å melde interesse til neste år!',
      resultOutOfRangeOld: 'Barnet er over aldersgrensen for 3. trinn i 2025/2026 (fra 01. aug. 2016). Kontakt opptakskontoret for veiledning.',
      rows: [
        { id: 'k1', level: 'Kindergarten 1 (Barnehage 1)', startDate: '2021-08-01', endDate: '2022-07-31', dateRangeLabel: '01. AUG 2021 – 31. JUL 2022', ageLabel: '3–4 år', category: 'kindergarten' },
        { id: 'k2', level: 'Kindergarten 2 (Barnehage 2)', startDate: '2020-08-01', endDate: '2021-07-31', dateRangeLabel: '01. AUG 2020 – 31. JUL 2021', ageLabel: '4–5 år', category: 'kindergarten' },
        { id: 'k3', level: 'Kindergarten 3 (Barnehage 3)', startDate: '2019-08-01', endDate: '2020-07-31', dateRangeLabel: '01. AUG 2019 – 31. JUL 2020', ageLabel: '5–6 år', category: 'kindergarten' },
        { id: 'g1', level: 'Grade 1 (1. trinn)', startDate: '2018-08-01', endDate: '2019-07-31', dateRangeLabel: '01. AUG 2018 – 31. JUL 2019', ageLabel: '6–7 år', category: 'primary' },
        { id: 'g2', level: 'Grade 2 (2. trinn)', startDate: '2017-08-01', endDate: '2018-07-31', dateRangeLabel: '01. AUG 2017 – 31. JUL 2018', ageLabel: '7–8 år', category: 'primary' },
        { id: 'g3', level: 'Grade 3 (3. trinn)', startDate: '2016-08-01', endDate: '2017-07-31', dateRangeLabel: '01. AUG 2016 – 31. JUL 2017', ageLabel: '8–9 år', category: 'primary' },
      ],
    },
    empowered: {
      eyebrow: 'Hvert barn teller',
      heading: 'Hvert barn styrket og sett',
      subheading: 'Gjennom musikk, skapende lek og varme relasjoner i hverdagen.',
    },
    calendar: {
      eyebrow: 'Skolekalender',
      heading: 'Skolerute 2025 / 2026',
      academicYear: '2025 / 2026',
      periodLabel: 'August – Juni',
      enrolmentBubble: 'OPPTAK ER ÅPENT!',
      periods: [
        {
          id: 'god-sommer',
          badge: 'Forberedelseskurs',
          title: 'GOD SOMMER',
          subtitle: 'Preparation Course',
          quarters: [{ label: 'Kursdatoer', dates: '30. JUN 2025 – 11. JUL 2025' }],
          accent: '#FAA819',
        },
        {
          id: 'term-1',
          badge: '1. semester',
          title: '1st TERM',
          quarters: [
            { label: '1. kvartal', dates: '14. AUG 2025 – 17. OKT 2025' },
            { label: '2. kvartal', dates: '27. OKT 2025 – 16. JAN 2026' },
          ],
          accent: '#2397C8',
        },
        {
          id: 'term-2',
          badge: '2. semester',
          title: '2nd TERM',
          quarters: [
            { label: '3. kvartal', dates: '19. JAN 2026 – 27. MAR 2026' },
            { label: '4. kvartal', dates: '30. MAR 2026 – 19. JUN 2026' },
          ],
          accent: '#00958C',
        },
      ],
    },
    contact: {
      eyebrow: 'Kontakt oss',
      heading: 'Besøk KF Bangkok',
      subtitle: 'Vi ønsker familier varmt velkommen til vår campus på Ramindra i Bangkok.',
      locationTitle: 'Adresse',
      address: '77 Ramindra 51 Alley, Tha Raeng, Bang Khen, Bangkok 10230',
      openGoogleMaps: 'Åpne i Google Maps',
      hoursTitle: 'Åpningstider',
      hours: '08:00 – 15:30, mandag – fredag',
      channelsTitle: 'Kontaktkanaler',
      phoneLabel: 'Telefon',
      lineLabel: 'LINE Official',
      emailLabel: 'E-post',
      mapTitle: 'Illustrert veibeskrivelse',
      mapSubtitle: 'Ligger i Soi Ramindra 51, nær D Condo Ramindra og MRT Pink Line (Maiyalap & Ramindra stasjoner).',
      formTitle: 'Avtal skolebesøk / Forespørsel',
      formSubtitle: 'Legg igjen kontaktinformasjon, så tar opptaksansvarlig kontakt med deg.',
      parentName: 'Foresattes navn',
      parentNamePlaceholder: 'F.eks. Ingrid Solberg',
      phoneOrLine: 'Telefonnummer eller LINE ID',
      phoneOrLinePlaceholder: 'F.eks. +66 8x xxx xxxx',
      emailField: 'E-postadresse',
      emailPlaceholder: 'forelder@example.com',
      childAge: 'Ønsket trinn',
      childAgeOptions: [
        'Kindergarten 1 (3–4 år)',
        'Kindergarten 2 (4–5 år)',
        'Kindergarten 3 (5–6 år)',
        'Grade 1 (6–7 år)',
        'Grade 2 (7–8 år)',
        'Grade 3 (8–9 år)',
        'God Sommer forberedelseskurs',
      ],
      messageLabel: 'Melding (valgfritt)',
      messagePlaceholder: 'Ønsket besøksdato eller spørsmål til skolen...',
      submitBtn: 'Send forespørsel',
      submittedTitle: 'Takk! Forespørselen er mottatt',
      submittedDesc:
        'Vårt opptaksteam tar kontakt snart. Du kan også nå oss direkte på LINE @KFBangkok.',
      sendAnother: 'Send en ny melding',
    },
    collaboration: {
      eyebrow: 'Samarbeid',
      heading: 'Våre samarbeidspartnere',
      subtitle: 'KF Bangkok er et resultat av et sterkt internasjonalt samarbeid mellom Norge og Thailand.',
    },
    footer: {
      tagline: 'Internasjonalt læringsprogram fra Norge for barn i alderen 3–9 år i Bangkok.',
      quickLinks: 'Snarveier',
      contactHeading: 'Kontakt KF Bangkok',
      copyright: 'KF Bangkok er et prosjekt under Nexus Foundation © 2026. Alle rettigheter forbeholdt.',
    },
  },

  zh: {
    meta: {
      langName: '中文',
      shortLabel: 'ZH',
      flag: '🇨🇳',
      pageTitle: 'KF Bangkok — 来自挪威的曼谷国际学习课程',
    },
    nav: {
      about: '关于我们',
      curriculum: '挪威课程',
      values: '核心价值观',
      teachers: '师资团队',
      admission: '招生入学',
      calendar: '校历安排',
      contact: '联系我们',
      bookVisit: '预约参观',
      enrolmentOpen: '现已开放报名！',
    },
    hero: {
      badge: '全英文授课 · 来自挪威的曼谷国际学习课程 • 3–9 岁',
      norwegianGreeting: 'Hei! Velkommen til KF Familien!',
      headline: '从挪威到曼谷，开启更快乐的童年成长之路',
      subheading:
        '来自挪威 KF 学校的问候！采用全英文国际教学环境，热情欢迎中国、泰国及国际家庭加入我们的温暖校园。',
      primaryCta: '预约校园参观',
      secondaryCta: '探索挪威课程',
      highlights: [
        { value: '全英文', label: '纯正国际英语教学环境' },
        { value: '3–9 岁', label: '幼儿园 K1–K3 及小学 G1–G3' },
        { value: 'ICDP', label: '世界卫生组织认可儿童发展项目' },
      ],
    },
    intro: {
      eyebrow: '从挪威到曼谷',
      heading: '用世界领先的教育体系，为孩子筑牢快乐童年的基石',
      body: 'KF Bangkok 是挪威 KF 学校在海外设立的首个校区。挪威常年位居全球最佳教育体系及全球最幸福国家榜单前列。',
      stats: [
        {
          title: '挪威教育典范',
          desc: '与挪威 KF Skolen 深度合作，原汁原味呈现北欧全人教育理念。',
        },
        {
          title: '安全与温暖陪伴',
          desc: '让每个孩子都感到被尊重、被倾听，并在鼓励中自信探索世界。',
        },
        {
          title: '家校共育同行',
          desc: '所有入学家庭都将接受 ICDP 家长培训，让家庭与学校理念一致、共同成长。',
        },
      ],
    },
    whoWeAre: {
      bannerFrom: 'KFskolen • 挪威',
      bannerTo: 'KF Bangkok • 泰国',
      eyebrow: '关于我们',
      prefix: '在 KF Bangkok，每个孩子都能在安全与支持中成长，收获',
      animatedWords: ['创造力', '心理韧性', '真实自我', '探索的喜悦'],
      bodyPrimary:
        '欢迎来到 KF Bangkok！在这里，3–9 岁的孩子将与挪威 KF Skolen 携手开启一段跨文化的国际学习之旅。',
      bodySecondary:
        '我们的认证教师团队全面实施国际公认的 ICDP（国际儿童发展项目），以科学且充满爱的方式赋能每一位孩子。',
      ctaLine: '加入我们，共同悉心培育孩子的未来！',
      icdpBadge: 'ICDP 国际认证项目 • 世卫组织认可',
      icdpTitle: '“没有难教的孩子，只有涉及孩子的棘手处境。”',
      icdpDesc:
        'ICDP 项目获得世界卫生组织（WHO）等权威机构认可，通过学校—家庭—教会三方协作，为教职员工与家长建立积极正向的亲子与师生关系。',
    },
    curriculum: {
      eyebrow: '挪威课程体系',
      heading: '探索挪威“Barnehage”课程：全人发展的教育典范',
      body: '挪威幼儿与小学早期教育课程“Barnehage”以其独特且高效的育人方式享誉国际。课程注重认知、社交、情感与体能的全面发展，尤为重视培养孩子的独立性、抗逆力以及与大自然的深度联结。',
      pillars: [
        {
          title: '认知与游戏化探究',
          desc: '通过游戏、提问与动手实践激发好奇心，点燃终身学习的内驱力。',
        },
        {
          title: '社交与情感发展',
          desc: '在日常互动中培养同理心、友谊、团队合作与情绪表达能力。',
        },
        {
          title: '体能与自然联结',
          desc: '丰富的户外探索、音乐与律动活动，让孩子在自然中强健体魄。',
        },
        {
          title: '独立与自信品格',
          desc: '鼓励孩子自主思考、勇敢尝试新事物，建立发自内心的自信。',
        },
      ],
    },
    coreValues: {
      eyebrow: 'KF 核心价值观',
      heading: '滋养成长的五大核心价值观',
      subtitle: 'KF Bangkok 秉持五大核心价值观，将其融入日常教学、师生关系与校园生活的每一处细节。',
      items: [
        {
          key: 'creativity',
          title: '创造力 (CREATIVITY)',
          subtitle: '创造快乐，释放无限活力',
          description: '在课堂中鼓励天马行空的想象、艺术创作与快乐表达。',
          image: '/images/val-creativity.webp',
          accent: '#FAA819',
        },
        {
          key: 'quality',
          title: '卓越品质 (QUALITY)',
          subtitle: '每个孩子都值得我们最好的付出',
          description: '坚持高标准教学品质、细致入微的照护与安全的学习环境。',
          image: '/images/val-quality.webp',
          accent: '#2397C8',
        },
        {
          key: 'truth',
          title: '真诚正直 (TRUTH)',
          subtitle: '诚实守信，坚守品格',
          description: '以身作则传递透明与信任，培养孩子做正确事情的勇气。',
          image: '/images/val-truth.webp',
          accent: '#00958C',
        },
        {
          key: 'goodness',
          title: '善良仁爱 (GOODNESS)',
          subtitle: '化作行动的爱与关怀',
          description: '在点滴日常中践行分享、友善、宽容与对他人的真诚关心。',
          image: '/images/val-goodness.webp',
          accent: '#D91C5C',
        },
        {
          key: 'forgiveness',
          title: '宽容接纳 (FORGIVENESS)',
          subtitle: '永远拥有重新开始的机会',
          description: '营造充满恩典与包容的校园氛围，让错误成为成长的安全阶梯。',
          image: '/images/val-forgiveness.webp',
          accent: '#1C538A',
        },
      ],
    },
    teachers: {
      eyebrow: 'KF Bangkok 师资团队',
      heading: '认识我们的专业教育团队',
      subtitle:
        '由经验丰富、充满爱心的挪威与泰国教育专家、导师及助教组成的国际化团队。',
      tabAll: '全部团队 (15位)',
      tabLeadership: '管理层与导师 (7位)',
      tabTeaching: '教师与助教 (8位)',
      viewPostersBtn: '查看原版手绘教师海报',
      hidePostersBtn: '隐藏原版海报',
      posterATitle: '管理团队与学术导师 (2025–2026)',
      posterBTitle: '授课教师与助教团队 (2025–2026)',
      members: [
        { name: 'Svein', thaiTitle: 'Svein 老师', role: 'KF Schools 创始人', group: 'leadership', initials: 'SV', badgeColor: '#2397C8' },
        { name: 'Olav', thaiTitle: 'Olav 老师', role: '学术总监与顾问', group: 'leadership', initials: 'OL', badgeColor: '#00958C' },
        { name: 'Torunn', thaiTitle: 'Torunn 老师', role: '教师导师 (Teacher Mentor)', group: 'leadership', initials: 'TO', badgeColor: '#FAA819' },
        { name: 'Sigve', thaiTitle: 'Sigve 老师', role: '教师导师 (Teacher Mentor)', group: 'leadership', initials: 'SI', badgeColor: '#D91C5C' },
        { name: 'Puk', thaiTitle: 'Puk 老师', role: '学术顾问', group: 'leadership', initials: 'PK', badgeColor: '#2397C8' },
        { name: 'Dow', thaiTitle: 'Dow 老师', role: '行政负责人', group: 'leadership', initials: 'DW', badgeColor: '#00958C' },
        { name: 'Nuk', thaiTitle: 'Nuk 老师', role: '招生与行政经理', group: 'leadership', initials: 'NK', badgeColor: '#FAA819' },
        { name: 'Adrian', thaiTitle: 'Adrian 老师', role: '班主任教师', group: 'teaching', initials: 'AD', badgeColor: '#2397C8' },
        { name: 'Catherine', thaiTitle: 'Catherine 老师', role: '班主任教师', group: 'teaching', initials: 'CA', badgeColor: '#D91C5C' },
        { name: 'Andrea', thaiTitle: 'Andrea 老师', role: '班主任教师', group: 'teaching', initials: 'AN', badgeColor: '#00958C' },
        { name: 'Namkhang', thaiTitle: 'Namkhang 老师', role: '泰语与文化教师', group: 'teaching', initials: 'NM', badgeColor: '#FAA819' },
        { name: 'ARMZ', thaiTitle: 'ARMZ 老师', role: '音乐教师', group: 'teaching', initials: 'AZ', badgeColor: '#2397C8' },
        { name: 'Bow', thaiTitle: 'Bow 老师', role: '助教', group: 'teaching', initials: 'BW', badgeColor: '#D91C5C' },
        { name: 'June', thaiTitle: 'June 老师', role: '助教', group: 'teaching', initials: 'JN', badgeColor: '#00958C' },
        { name: 'Elida', thaiTitle: 'Elida 老师', role: '助教', group: 'teaching', initials: 'EL', badgeColor: '#FAA819' },
      ],
    },
    admission: {
      eyebrow: '招生流程',
      heading: '入读 KF Bangkok 六步旅程',
      subtitle: '清晰、温馨的六个步骤，助您的孩子顺利加入 KF Bangkok 大家庭。',
      steps: [
        {
          step: 1,
          title: '认识 KF Bangkok',
          summary: '预约校园参观并与团队交流',
          details: '预约亲切的校园参观，实地感受挪威式学习环境，并咨询课程相关问题。',
        },
        {
          step: 2,
          title: '提交申请 (Apply)',
          summary: '递交申请表与相关资料',
          details: '可通过现场递交、邮寄或电子邮件提交填写完整的申请表及所需证明材料。',
        },
        {
          step: 3,
          title: '欢迎面谈 (Welcome Talk)',
          summary: '与教育专家轻松交流',
          details: '家长与孩子一同参加与 KF Bangkok 教育专家的温馨面谈，增进彼此了解。',
        },
        {
          step: 4,
          title: '录取通知 (Acceptance)',
          summary: '发放正式录取信与入学文件包',
          details: '收到正式录取通知书、注册登记表、资料清单及学费缴费通知。',
        },
        {
          step: 5,
          title: '注册与缴费',
          summary: '确认并锁定入学名额',
          details: '在截止日期前提交签署好的注册文件并完成学费缴纳，锁定学位。',
        },
        {
          step: 6,
          title: '开启快乐学习之旅',
          summary: 'ICDP 家长培训与正式开学',
          details: '家长参加 ICDP 培训课程，与教师携手陪伴孩子开启快乐的校园生活。',
        },
      ],
      ctaBannerTitle: '准备好开启孩子的成长之旅了吗？',
      ctaBannerDesc: '欢迎通过 LINE @KFBangkok 联系我们，或在下方预约校园参观。',
      ctaBannerBtn: '预约校园参观',
    },
    ageRange: {
      eyebrow: '年龄与年级划分',
      heading: '适龄年级对照指南',
      academicYear: '2025 / 2026 学年',
      periodLabel: '8月 – 次年7月',
      kindergartenLabel: '幼儿园阶段 (Kindergarten)',
      primaryLabel: '小学阶段 (Primary)',
      calculatorTitle: '根据出生日期快速查询年级',
      calculatorSubtitle: '选择孩子的出生日期，即可查看 2025/2026 学年对应的班级。',
      dobLabel: '孩子出生日期',
      checkBtn: '查询年级',
      resultPrefix: '适合入读班级：',
      resultOutOfRangeYoung: '孩子的年龄略小于 2025/2026 学年招生范围（截至 2022年7月31日），欢迎联系我们登记下一学年的提前意向！',
      resultOutOfRangeOld: '孩子的年龄超过 2025/2026 学年三年级范围（自 2016年8月1日起），请联系招生办公室获取升学建议。',
      rows: [
        { id: 'k1', level: '幼儿园小班 (Kindergarten 1)', startDate: '2021-08-01', endDate: '2022-07-31', dateRangeLabel: '2021年8月1日 – 2022年7月31日', ageLabel: '3–4 岁', category: 'kindergarten' },
        { id: 'k2', level: '幼儿园中班 (Kindergarten 2)', startDate: '2020-08-01', endDate: '2021-07-31', dateRangeLabel: '2020年8月1日 – 2021年7月31日', ageLabel: '4–5 岁', category: 'kindergarten' },
        { id: 'k3', level: '幼儿园大班 (Kindergarten 3)', startDate: '2019-08-01', endDate: '2020-07-31', dateRangeLabel: '2019年8月1日 – 2020年7月31日', ageLabel: '5–6 岁', category: 'kindergarten' },
        { id: 'g1', level: '小学一年级 (Grade 1)', startDate: '2018-08-01', endDate: '2019-07-31', dateRangeLabel: '2018年8月1日 – 2019年7月31日', ageLabel: '6–7 岁', category: 'primary' },
        { id: 'g2', level: '小学二年级 (Grade 2)', startDate: '2017-08-01', endDate: '2018-07-31', dateRangeLabel: '2017年8月1日 – 2018年7月31日', ageLabel: '7–8 岁', category: 'primary' },
        { id: 'g3', level: '小学三年级 (Grade 3)', startDate: '2016-08-01', endDate: '2017-07-31', dateRangeLabel: '2016年8月1日 – 2017年7月31日', ageLabel: '8–9 岁', category: 'primary' },
      ],
    },
    empowered: {
      eyebrow: '每个孩子都至关重要',
      heading: '赋能每一个孩子茁壮成长',
      subheading: '通过音乐律动、充满意义的探索与课堂中温暖的陪伴，点亮每一天。',
    },
    calendar: {
      eyebrow: '学年校历',
      heading: '2025 / 2026 学年校历安排',
      academicYear: '2025 / 2026',
      periodLabel: '8月 – 次年6月',
      enrolmentBubble: '现已开放报名！',
      periods: [
        {
          id: 'god-sommer',
          badge: '夏季预备课程',
          title: 'GOD SOMMER',
          subtitle: '入学衔接预备班',
          quarters: [{ label: '课程时间', dates: '2025年6月30日 – 2025年7月11日' }],
          accent: '#FAA819',
        },
        {
          id: 'term-1',
          badge: '第一学期',
          title: '1st TERM',
          quarters: [
            { label: '第一学季 (1st Quarter)', dates: '2025年8月14日 – 2025年10月17日' },
            { label: '第二学季 (2nd Quarter)', dates: '2025年10月27日 – 2026年1月16日' },
          ],
          accent: '#2397C8',
        },
        {
          id: 'term-2',
          badge: '第二学期',
          title: '2nd TERM',
          quarters: [
            { label: '第三学季 (3rd Quarter)', dates: '2026年1月19日 – 2026年3月27日' },
            { label: '第四学季 (4th Quarter)', dates: '2026年3月30日 – 2026年6月19日' },
          ],
          accent: '#00958C',
        },
      ],
    },
    contact: {
      eyebrow: '联系我们',
      heading: '预约参观 KF Bangkok 校园',
      subtitle: '欢迎各位家长莅临位于曼谷 Ramindra 区的校园（近地铁粉线）。',
      locationTitle: '学校地址',
      address: '77 Ramindra 51 Alley, Tha Raeng, Bang Khen, Bangkok 10230',
      openGoogleMaps: '在 Google 地图中打开',
      hoursTitle: '办公时间',
      hours: '周一至周五 08:00 – 15:30',
      channelsTitle: '联系方式',
      phoneLabel: '电话',
      lineLabel: 'LINE 官方账号',
      emailLabel: '电子邮箱',
      mapTitle: '手绘校园位置图',
      mapSubtitle: '位于 Soi Ramindra 51 巷，靠近 D Condo Ramindra 及 MRT 粉线 Maiyalap / Ramindra Kor Mor 4 站。',
      formTitle: '预约参观学校 / 在线咨询',
      formSubtitle: '留下您的联系方式，我们的招生团队将尽快与您联系安排参观。',
      parentName: '家长姓名',
      parentNamePlaceholder: '例如：张先生 / 王女士',
      phoneOrLine: '联系电话或 LINE ID',
      phoneOrLinePlaceholder: '08x-xxx-xxxx / LINE ID',
      emailField: '电子邮箱',
      emailPlaceholder: 'parent@example.com',
      childAge: '意向入读年级',
      childAgeOptions: [
        'Kindergarten 1 (3–4 岁)',
        'Kindergarten 2 (4–5 岁)',
        'Kindergarten 3 (5–6 岁)',
        'Grade 1 (6–7 岁)',
        'Grade 2 (7–8 岁)',
        'Grade 3 (8–9 岁)',
        'God Sommer 夏季预备班',
      ],
      messageLabel: '补充留言（选填）',
      messagePlaceholder: '期望参观日期或希望了解的问题...',
      submitBtn: '提交预约参观申请',
      submittedTitle: '感谢您！已收到您的预约信息',
      submittedDesc:
        '我们的招生老师将尽快与您联系。如需即时沟通，也可添加 LINE @KFBangkok。',
      sendAnother: '再次发送咨询',
    },
    collaboration: {
      eyebrow: '国际合作',
      heading: '联合创办与合作伙伴',
      subtitle: 'KF Bangkok 依托挪威与泰国教育机构及基金会的紧密合作而建立。',
    },
    footer: {
      tagline: '来自挪威的曼谷国际学习课程，专为 3–9 岁儿童打造。',
      quickLinks: '快速导航',
      contactHeading: '联系 KF Bangkok',
      copyright: 'KF Bangkok 为 Nexus Foundation 旗下项目 © 2026 保留所有权利。',
    },
  },
};
