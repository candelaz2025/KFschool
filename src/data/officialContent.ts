import { Language } from '../i18n/translations';

export interface OfficialExtras {
  welcome: {
    eyebrow: string;
    heading: string;
    salutation: string;
    paragraphs: string[];
    verse: string;
    verseRef: string;
    signOff: string;
    author: string;
    org: string;
  };
  story: {
    eyebrow: string;
    heading: string;
    verse: string;
    verseRef: string;
    milestones: { value: string; label: string }[];
    paragraphs: string[];
  };
  careAndSafety: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    cards: {
      id: 'food' | 'air' | 'hygiene' | 'safeguarding';
      title: string;
      badge: string;
      points: string[];
    }[];
  };
  programmeDetails: {
    lk20Badge: string;
    kindergartenTitle: string;
    kindergartenGreeting: string;
    kindergartenDesc: string;
    themesTitle: string;
    themes: string[];
    primaryTitle: string;
    primaryGreeting: string;
    primaryDesc: string;
    subjectsTitle: string;
    subjects: { name: string; summary: string }[];
  };
  community: {
    eyebrow: string;
    heading: string;
    newsTitle: string;
    newsItems: string[];
    eventsTitle: string;
    eventAlbums: string[];
    quote: string;
    quoteAuthor: string;
    quoteRole: string;
    secondTeacher: string;
    secondTeacherRole: string;
  };
  serveAndPray: {
    eyebrow: string;
    heading: string;
    serveTitle: string;
    serveSubtitle: string;
    serveBody: string;
    serveContactLabel: string;
    rolesTitle: string;
    teachingRoles: string[];
    volunteerRoles: string[];
    prayerTitle: string;
    prayers: string[];
    togglePrayersOpen: string;
    togglePrayersClose: string;
  };
}

export const officialExtras: Record<Language, OfficialExtras> = {
  th: {
    welcome: {
      eyebrow: 'สารต้อนรับจากผู้บริหาร',
      heading: 'Welcome Message — พันธกิจแห่งความรักและการเรียนรู้',
      salutation: 'เรียน ท่านผู้ปกครองและผู้ดูแลทุกท่าน',
      paragraphs: [
        'เรามีความยินดีเป็นอย่างยิ่งที่ได้ต้อนรับทุกท่านเข้าสู่ KF Bangkok International Learning Programme โครงการพันธกิจด้านการศึกษานี้ก่อตั้งขึ้นด้วยความปรารถนาจากใจจริงในการมอบการศึกษาคุณภาพสูงที่หยั่งรากบนค่านิยมคริสเตียนแก่ชุมชน เพื่อเสริมสร้างผู้เรียนตัวน้อยให้เติบโตเป็นพลเมืองที่มีความรับผิดชอบและรับใช้สังคมอย่างเต็มหัวใจ',
        'ที่ KF Bangkok เราเชื่อว่าเด็กทุกคนคือ “เมล็ดพันธุ์ที่ดี” ไม่ใช่เพียงภาชนะที่ว่างเปล่า ดังนั้นเราจึงมุ่งมั่นพัฒนาและดูแลพวกเขาตามพระฉายาของพระเจ้าที่ทรงสร้างไว้อย่างงดงาม',
      ],
      verse: '“ดูเถิด บุตรทั้งหลายเป็นมรดกจากพระเจ้า ผลของครรภ์เป็นรางวัล บุตรที่เกิดในวัยหนุ่มสาวก็เหมือนลูกธนูในมือของนักรบ”',
      verseRef: 'สดุดี 127: 3–4 (Psalms 127: 3–4)',
      signOff: 'ด้วยพระคุณของพระองค์',
      author: 'ศจ. ธนนท์ ชาญจิตโสภณ และคณะกรรมการบริหาร',
      org: 'KF Bangkok International Learning Programme',
    },
    story: {
      eyebrow: 'เรื่องราวและการเติบโตของ KF Bangkok',
      heading: 'จาก 16 คนในวันแรก สู่ครอบครัวกว่า 40 ชีวิต',
      verse: '“เหตุฉะนั้นเจ้าทั้งหลายจงออกไปสั่งสอนชนทุกชาติ ให้เป็นสาวกของเรา...”',
      verseRef: 'มัทธิว 28:19–20 (NIV)',
      milestones: [
        { value: 'ส.ค. 2024', label: 'เปิดภาคเรียนแรกด้วยนักเรียน 16 คน (K1–G2)' },
        { value: '40+ คน', label: 'เติบโตสู่นักเรียนกว่า 40 คนในปีการศึกษาที่สอง' },
        { value: 'ทุนการศึกษา', label: 'มอบโอกาสทางการศึกษานานาชาติแก่ครอบครัวที่ขาดแคลน' },
      ],
      paragraphs: [
        'ในเดือนสิงหาคม 2024 ด้วยการจัดเตรียมของพระเจ้า KF Bangkok ได้เปิดประตูต้อนรับนักเรียนรุ่นแรกจำนวน 16 คน ตั้งแต่ระดับ Kindergarten 1 ถึง Grade 2 ท่ามกลางการดูแลของคุณครูชาวนอร์เวย์และชาวไทยที่ตอบรับการทรงเรียกมาร่วมกันสร้างครอบครัวแห่งความรัก',
        'ปัจจุบันเรากำลังก้าวเข้าสู่ปีการศึกษาที่สองด้วยจำนวนนักเรียนกว่า 40 คน และกำลังเดินหน้าในกระบวนการจดทะเบียนโรงเรียนนานาชาติ รวมถึงโครงการก่อสร้างแคมปัสโรงเรียนในอนาคต',
      ],
    },
    careAndSafety: {
      eyebrow: 'โภชนาการ ความปลอดภัย และการคุ้มครองเด็ก',
      heading: 'ใส่ใจทุกรายละเอียดเพื่อสุขภาวะที่ดีของลูกน้อย',
      subtitle: 'ตั้งแต่ผักผลไม้ออร์แกนิกในทุกมื้ออาหาร การควบคุมฝุ่น PM2.5 ไปจนถึงนโยบายคุ้มครองเด็กตามมาตรฐานสากล',
      cards: [
        {
          id: 'food',
          title: 'อาหารออร์แกนิก 3 มื้อต่อวัน',
          badge: 'Nutrition & Organic',
          points: [
            'จัดเตรียมอาหาร 3 มื้อ: อาหารว่างเช้า, อาหารกลางวัน และอาหารว่างบ่าย',
            'คัดสรรวัตถุดิบสดใหม่ ผักออร์แกนิก และผลไม้ตามฤดูกาลจากเกษตรกรท้องถิ่น ปลอดสารพิษ 100%',
            'รองรับความต้องการด้านโภชนาการเฉพาะบุคคลและอาการแพ้อาหารของเด็กแต่ละคนอย่างเคร่งครัด',
          ],
        },
        {
          id: 'air',
          title: 'การจัดการคุณภาพอากาศ (PM2.5)',
          badge: 'Air Quality Policy',
          points: [
            'ติดตั้งเครื่องฟอกอากาศในทุกห้องเรียนและเปิดใช้งานอย่างสม่ำเสมอ',
            'ตรวจวัดค่าคุณภาพอากาศเป็นประจำทุกวัน',
            'มีนโยบายเข้มงวดให้ทำกิจกรรมทั้งหมดภายในอาคารทันทีเมื่อค่า PM2.5 เกิน 100',
          ],
        },
        {
          id: 'hygiene',
          title: 'สุขอนามัยในชีวิตประจำวัน',
          badge: 'Hygiene Care',
          points: [
            'ให้ความสำคัญกับความสะอาดและสุขอนามัยของเด็กๆ อย่างจริงจัง',
            'ส่งเสริมให้เด็กทุกคนล้างมือเป็นประจำเพื่อป้องกันการเจ็บป่วย',
          ],
        },
        {
          id: 'safeguarding',
          title: 'การคุ้มครองและพิทักษ์สิทธิเด็ก',
          badge: 'CPA B.E. 2546 & UNCRC',
          points: [
            'บุคลากรและเด็กทุกคนสมควรได้รับการปฏิบัติด้วยความเคารพและศักดิ์ศรี',
            'นโยบายความปลอดภัยเด็กสอดคล้องกับ พ.ร.บ. คุ้มครองเด็ก พ.ศ. 2546 และอนุสัญญาว่าด้วยสิทธิเด็กแห่งสหประชาชาติ (UNCRC)',
          ],
        },
      ],
    },
    programmeDetails: {
      lk20Badge: 'LK20 • Top 4 Education System Worldwide',
      kindergartenTitle: 'ระดับอนุบาล — Kindergarten (Barnehage K1–K3)',
      kindergartenGreeting: 'Velkommen til barnehagen vår!',
      kindergartenDesc:
        'ใช้หลักสูตรนอร์เวย์ควบคู่กับเครื่องมือเสริมสร้างพัฒนาการ HEI Toolkit และสถานีการเรียนรู้ (Learning Stations) กลุ่มย่อย สอนหลักเป็นภาษาอังกฤษควบคู่ภาษาและวัฒนธรรมไทย',
      themesTitle: 'หัวข้อการเรียนรู้หลัก (Learning Themes)',
      themes: ['Around the World (รอบโลกของเรา)', 'Flora and Fauna (พืชพรรณและสัตว์โลก)', 'Home and Community (บ้านและชุมชน)', 'City Life (วิถีชีวิตในเมือง)'],
      primaryTitle: 'ระดับประถมศึกษา — Primary (Barneskole G1–G3)',
      primaryGreeting: 'Velkommen til vår barneskole!',
      primaryDesc:
        'ต่อยอดจากหลักสูตรนอร์เวย์ Fagfornyelsen และ 5 ค่านิยมหลัก พัฒนาเด็กแบบองค์รวมทั้งด้านวิชาการ จิตวิญญาณ สังคม และทักษะการคิดวิเคราะห์ ผ่าน 8 กลุ่มสาระวิชาหลัก:',
      subjectsTitle: '8 กลุ่มสาระวิชาหลัก (Core Subjects)',
      subjects: [
        { name: 'English', summary: 'โฟนิกส์ การสื่อสาร SEL และการเขียนไวยากรณ์' },
        { name: 'Science', summary: 'การทดลอง ลงมือทำจริง และเชื่อมโยงสู่ชีวิตประจำวัน' },
        { name: 'Maths', summary: 'การคิดเชิงเหตุผลและการแก้ปัญหาอย่างเป็นระบบ' },
        { name: 'Thai Language', summary: 'ความคล่องแคล่วทางภาษาไทยและรากเหง้าวัฒนธรรม' },
        { name: 'Physical Education', summary: 'สุขภาพ กีฬา ทักษะกล้ามเนื้อ และการทำงานเป็นทีม' },
        { name: 'Arts, Crafts & Music', summary: 'งานฝีมือ ดนตรี และการแสดงออกอย่างสร้างสรรค์' },
        { name: 'Social Studies', summary: 'ประวัติศาสตร์ ความหลากหลายทางวัฒนธรรม และพลเมืองดี' },
        { name: 'CREL', summary: 'ศาสนาคริสต์ จริยธรรม และมุมมองชีวิตตามหลักพระคัมภีร์' },
      ],
    },
    community: {
      eyebrow: 'ข่าวสาร กิจกรรม และเสียงจากคุณครู',
      heading: 'KF Community & Highlights',
      newsTitle: 'ข่าวสารและทัศนศึกษา (News & Announcements)',
      newsItems: [
        'ทัศนศึกษาสถานีดับเพลิงบางรัก (Bang Rak Fire Station Field Trip)',
        'ทัศนศึกษาพิพิธภัณฑ์เด็กกรุงเทพมหานคร (Children’s Discovery Museum)',
        'งานเฉลิมฉลองคริสต์มาส (Christmas Celebration at KF Bangkok)',
        'งานกีฬาสีครอบครัว (Family Sports Day 2027)',
      ],
      eventsTitle: 'อัลบั้มกิจกรรมประจำปี (KF Event Albums)',
      eventAlbums: ['Christmas Concert', 'Loy Krathong Event', 'Songkran Event', 'Thai Streetfood Market', 'Family Sports Day'],
      quote:
        '“การสอนที่ KF เป็นสิทธิพิเศษอย่างยิ่ง ผมรักการได้เป็นส่วนหนึ่งของโรงเรียนที่ใช้แนวทางนอร์เวย์ซึ่งยึดเด็กเป็นศูนย์กลาง เรียนรู้ผ่านการเล่น และพัฒนาเด็กทั้งองค์รวม — สิ่งที่ทำให้ KF พิเศษคือการที่เราได้แบ่งปันข่าวประเสริฐของพระเยซู และย้ำเตือนเด็กๆ ถึงคุณค่าและเป้าหมายที่พระเจ้าทรงประทานให้”',
      quoteAuthor: 'Adrian van Zyl',
      quoteRole: 'Kindergarten Homeroom Teacher',
      secondTeacher: 'Andrea Skjetne',
      secondTeacherRole: 'Primary Homeroom Teacher',
    },
    serveAndPray: {
      eyebrow: 'ร่วมรับใช้ สนับสนุน และอธิษฐานเผื่อ',
      heading: 'Serve & Support KF Bangkok',
      serveTitle: 'ร่วมเป็นส่วนหนึ่งของพันธกิจ (Serve with KF Bangkok)',
      serveSubtitle: 'เปิดรับคุณครูและอาสาสมัครจากนานาชาติที่มีใจรักเด็กและพันธกิจคริสเตียน',
      serveBody:
        'ชั้นเรียนของเราสอนเป็นภาษาอังกฤษ (ยกเว้นวิชาภาษาไทยและวัฒนธรรม) ปัจจุบันเรามีทีมครูและอาสาสมัครจากนอร์เวย์ แอฟริกาใต้ เคนยา และไทย สนใจร่วมรับใช้หรือเป็นพันธมิตรกับ Nexus Foundation ติดต่อได้ที่ ruksit@nexusfellowship.com',
      serveContactLabel: 'ติดต่อฝ่ายบุคลากร / อาสาสมัคร:',
      rolesTitle: 'ตำแหน่งและกิจกรรมอาสาสมัคร',
      teachingRoles: ['Homeroom Teacher (Kindergarten & Primary)', 'Teaching Assistants (TAs)', 'Subject Teacher (Math, Science, Language Arts)'],
      volunteerRoles: ['Extra-Curricular Activities & After School Clubs', 'Student Chapel & Sports/Cultural Events', 'Library Support & Parent Coffee Mornings'],
      prayerTitle: 'หัวข้ออธิษฐานเผื่อ KF Bangkok (8 Prayer Requests)',
      togglePrayersOpen: 'เปิดอ่านหัวข้ออธิษฐานทั้ง 8 ข้อ',
      togglePrayersClose: 'ซ่อนหัวข้ออธิษฐาน',
      prayers: [
        'ขอให้พระเจ้านำพี่น้องที่มีใจสัตย์ซื่อเข้ามาอย่างต่อเนื่อง และใช้ของประทานของพวกเขาให้เป็นพระพรแก่ชุมชน',
        'อธิษฐานให้ครูและพนักงานได้รับกำลังจากพระเจ้าในการบ่มเพาะและเสริมสร้างนักเรียนให้โตขึ้นทั้งด้านจิตวิญญาณและสติปัญญา',
        'อธิษฐานให้นักเรียนได้รับการเปลี่ยนแปลงโดยการเป็นสาวก และพระองค์ทรงนำพวกเขาให้รับใช้ในรุ่นต่อๆ ไป',
        'อธิษฐานให้ทีมผู้นำแสวงหาการทรงนำของพระเจ้าเกี่ยวกับการเติบโตของ KF Bangkok เพื่อเป็นพระพรแก่ชุมชน',
        'ขอพระเจ้าทรงยกตั้งครูผู้มีใจมุ่งมั่นในการรับใช้และสร้างสาวกให้มากยิ่งขึ้น',
        'อธิษฐานให้พระองค์ทรงจัดเตรียมที่ดินที่เหมาะสมสำหรับการก่อสร้างอาคารโรงเรียนในอนาคต',
        'อธิษฐานให้ KF Bangkok ได้รับการสนับสนุนทางการเงินอย่างมั่นคงและยั่งยืนในระยะยาว',
        'อธิษฐานขอพันธมิตรกับคริสตจักร องค์กร และสถาบันที่มีนิมิตเดียวกันในการรับใช้พระเจ้าผ่านการศึกษา',
      ],
    },
  },

  en: {
    welcome: {
      eyebrow: 'Welcome Message',
      heading: 'A Christian Educational Ministry Rooted in Love',
      salutation: 'Dear Parents and Caregivers,',
      paragraphs: [
        'It is our immense pleasure to welcome you to KF Bangkok International Learning Programme. This educational ministry project was established with a heartfelt desire to provide a high-quality education rooted in Christian values to the local community, empowering young learners to grow into responsible citizens who serve wholeheartedly.',
        'At KF Bangkok, we believe that every child is a good seed, not just an empty container. We strive to develop and nurture them as they are created in God’s image.',
      ],
      verse: '“Children are a heritage from the Lord, offspring a reward from him. Like arrows in the hands of a warrior are children born in one’s youth.”',
      verseRef: 'Psalms 127: 3–4',
      signOff: 'In His Grace,',
      author: 'Pastor Thanon Chanchitsopon & The Board of Directors',
      org: 'KF Bangkok International Learning Programme',
    },
    story: {
      eyebrow: 'Project Developments • KF Bangkok Story',
      heading: 'From 16 Pioneer Students to Over 40+ Learners',
      verse: '“Therefore go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit...”',
      verseRef: 'Matthew 28:19–20 (NIV)',
      milestones: [
        { value: 'Aug 2024', label: 'Opened doors welcoming our first 16 students (K1–G2)' },
        { value: '40+ Students', label: 'Grown to over 40 enrolled learners in Year 2' },
        { value: 'Scholarships', label: 'Accessible international education for families in need' },
      ],
      paragraphs: [
        'In August 2024, by God’s provision, KF Bangkok opened its doors for the first time welcoming 16 students from Kindergarten 1 to Grade 2, supported by devoted teachers from both Norway and Thailand.',
        'Now in our second academic year with more than 40 students, we are moving forward with international school registration and our future school campus construction project.',
      ],
    },
    careAndSafety: {
      eyebrow: 'Nutrition, Safety & Safeguarding',
      heading: 'Caring for Every Child’s Health and Well-Being',
      subtitle: 'From three organic meals a day and strict PM2.5 indoor policies to child safeguarding aligned with Thai and UN standards.',
      cards: [
        {
          id: 'food',
          title: 'Organic 3-Course Daily Meals',
          badge: 'Nutrition & Organic',
          points: [
            'Three daily courses: morning starter, lunch, and afternoon snacks.',
            'Ingredients sourced from local organic farmers — fresh vegetables and seasonal fruits, pesticide- and toxin-free.',
            'Careful accommodation for children with allergies or special dietary needs.',
          ],
        },
        {
          id: 'air',
          title: 'Air Quality Management (PM2.5)',
          badge: 'Air Quality Policy',
          points: [
            'Every classroom is equipped with an air purifier operated regularly.',
            'Daily air quality monitoring across campus.',
            'Strict policy moving all activities indoors whenever PM2.5 exceeds 100.',
          ],
        },
        {
          id: 'hygiene',
          title: 'Daily Hygiene Standards',
          badge: 'Hygiene Care',
          points: [
            'High priority on children’s cleanliness and preventive care.',
            'Every child practices regular handwashing throughout the school day.',
          ],
        },
        {
          id: 'safeguarding',
          title: 'Child Safeguarding Policy',
          badge: 'CPA B.E. 2546 & UNCRC',
          points: [
            'Every staff member and every child deserves respect and dignity.',
            'Child safety policies aligned with Thailand’s Child Protection Act B.E. 2546 (CPA) and the UN Convention on the Rights of the Child.',
          ],
        },
      ],
    },
    programmeDetails: {
      lk20Badge: 'LK20 • Top 4 Education System Worldwide',
      kindergartenTitle: 'Kindergarten (Barnehage K1–K3)',
      kindergartenGreeting: 'Velkommen til barnehagen vår!',
      kindergartenDesc:
        'Combining the Norwegian Barnehage approach with the play-based HEI Toolkit and small-group Learning Stations. English is our main language of instruction alongside Thai language and culture.',
      themesTitle: 'Our Learning Themes',
      themes: ['Around the world', 'Flora and Fauna', 'Home and Community', 'City Life'],
      primaryTitle: 'Primary School (Barneskole G1–G3)',
      primaryGreeting: 'Velkommen til vår barneskole!',
      primaryDesc:
        'Grounded in Norway’s Fagfornyelsen (LK20) and KF’s Five Core Values, nurturing the whole child academically, spiritually, and socially across 8 core subjects:',
      subjectsTitle: '8 Core Subjects',
      subjects: [
        { name: 'English', summary: 'Phonics, conversation, SEL, writing & grammar' },
        { name: 'Science', summary: 'Experiments, hands-on inquiry & real-world discovery' },
        { name: 'Maths', summary: 'Structured reasoning & collaborative problem solving' },
        { name: 'Thai Language', summary: 'Home-language fluency & cultural heritage' },
        { name: 'Physical Education', summary: 'Active lifestyle, motor skills & teamwork' },
        { name: 'Arts, Crafts & Music', summary: 'Creative expression through handcraft & music' },
        { name: 'Social Studies', summary: 'Society, culture, history & global citizenship' },
        { name: 'CREL', summary: 'Christianity, Religion, Ethics & Life with a biblical worldview' },
      ],
    },
    community: {
      eyebrow: 'News, Events & Teacher Voices',
      heading: 'KF Community & Highlights',
      newsTitle: 'News & Announcements',
      newsItems: [
        'Bang Rak Fire Station Field Trip',
        'Children’s Discovery Museum Field Trip',
        'Christmas Celebration at KF Bangkok',
        'Family Sports Day 2027',
      ],
      eventsTitle: 'KF Event Albums',
      eventAlbums: ['Christmas Concert', 'Loy Krathong Event', 'Songkran Event', 'Thai Streetfood Market', 'Family Sports Day'],
      quote:
        '“Teaching at KF is such a privilege. I love being part of a school that follows the Norwegian approach, which is child-centered, play-based, and focused on developing the whole child—academically, socially, physically, and emotionally. What makes KF unique is that, as a Christian school, we also share the good news of Jesus.”',
      quoteAuthor: 'Adrian van Zyl',
      quoteRole: 'Kindergarten Homeroom Teacher',
      secondTeacher: 'Andrea Skjetne',
      secondTeacherRole: 'Primary Homeroom Teacher',
    },
    serveAndPray: {
      eyebrow: 'Serve, Partner & Pray',
      heading: 'Serve & Support KF Bangkok',
      serveTitle: 'Serve with KF Bangkok',
      serveSubtitle: 'Join teachers and volunteers from Norway, South Africa, Kenya, and Thailand.',
      serveBody:
        'Classes are instructed in English (except Thai language and culture). If you feel called to serve as a teacher or volunteer supported by a sending organization, please reach out to ruksit@nexusfellowship.com.',
      serveContactLabel: 'Ministry & Volunteer Contact:',
      rolesTitle: 'Roles at KF Bangkok',
      teachingRoles: ['Homeroom Teacher (Kindergarten & Primary)', 'Teaching Assistants (TAs)', 'Subject Teacher (Math, Science, Language Arts)'],
      volunteerRoles: ['Extra-Curricular Activities & After School Clubs', 'Student Chapel & Sports / Cultural Events', 'Library Support & Parent Coffee Mornings'],
      prayerTitle: 'Prayer Requests for KF Bangkok (8 Points)',
      togglePrayersOpen: 'Read All 8 Prayer Requests',
      togglePrayersClose: 'Hide Prayer Requests',
      prayers: [
        'Pray for God to continue bringing devoted individuals to use their gifts as a blessing and share His Word.',
        'Pray for teachers and staff to receive strength from God to nurture students spiritually and academically.',
        'Pray that young learners be transformed through discipleship and serve future generations.',
        'Pray for the leadership team to seek God’s guidance for KF Bangkok’s future growth.',
        'Pray for God to raise more devoted teachers who share a heart for discipling students.',
        'Pray for a suitable plot of land for our future school campus construction.',
        'Pray for stable financial support for operations, staff wages, and long-term sustainability.',
        'Pray for partnerships with churches, organizations, and institutions sharing this educational mission.',
      ],
    },
  },

  no: {
    welcome: {
      eyebrow: 'Velkomsthilsen',
      heading: 'En kristen utdanningstjeneste forankret i kjærlighet',
      salutation: 'Kjære foreldre og foresatte,',
      paragraphs: [
        'Det er en stor glede å ønske dere velkommen til KF Bangkok International Learning Programme. Dette prosjektet ble etablert med et ønske om å tilby utdanning av høy kvalitet forankret i kristne verdier, og utruste barna til å bli ansvarsfulle medborgere.',
        'På KF Bangkok tror vi at hvert barn er et godt frø — skapt i Guds bilde med unike gaver og muligheter.',
      ],
      verse: '«Se, barn er en gave fra Herren, livsfrukt er en lønn fra ham. Som piler i krigerens hånd er sønner en får i sin ungdom.»',
      verseRef: 'Salme 127: 3–4',
      signOff: 'I Hans nåde,',
      author: 'Pastor Thanon Chanchitsopon & Styret',
      org: 'KF Bangkok International Learning Programme',
    },
    story: {
      eyebrow: 'Prosjektutvikling • Vår historie',
      heading: 'Fra 16 elever ved oppstart til over 40 elever',
      verse: '«Gå derfor ut og gjør alle folkeslag til disipler...»',
      verseRef: 'Matteus 28:19–20',
      milestones: [
        { value: 'Aug 2024', label: 'Åpnet dørene for de første 16 elevene (K1–G2)' },
        { value: '40+ elever', label: 'Vokst til over 40 elever i vårt andre skoleår' },
        { value: 'Stipend', label: 'Internasjonal utdanning tilgjengelig for familier med behov' },
      ],
      paragraphs: [
        'I august 2024 åpnet KF Bangkok dørene for første gang med 16 elever fra Kindergarten 1 til Grade 2, støttet av dedikerte lærere fra både Norge og Thailand.',
        'Nå i vårt andre skoleår har vi vokst til over 40 elever og arbeider videre med internasjonal skolegodkjenning og bygging av fremtidig campus.',
      ],
    },
    careAndSafety: {
      eyebrow: 'Ernæring, sikkerhet og barnevern',
      heading: 'Omsorg for hvert barns helse og trygghet',
      subtitle: 'Tre økologiske måltider daglig, streng PM2.5-policy og barnevernsrutiner etter thailandsk og internasjonal standard.',
      cards: [
        {
          id: 'food',
          title: 'Økologiske måltider (3 ganger daglig)',
          badge: 'Ernæring & Økologisk',
          points: [
            'Tre måltider hver dag: formiddagsmat, lunsj og ettermiddagssnacks.',
            'Råvarer fra lokale økologiske bønder — friske grønnsaker og sesongens frukt uten sprøytemidler.',
            'Tilrettelegging for barn med allergier og spesielle kostholdsbehov.',
          ],
        },
        {
          id: 'air',
          title: 'Luftkvalitet og PM2.5-kontroll',
          badge: 'Luftkvalitet',
          points: [
            'Alle klasserom har luftrenser som brukes regelmessig.',
            'Daglig overvåking av luftkvaliteten.',
            'Alle aktiviteter flyttes innendørs når PM2.5 overstiger 100.',
          ],
        },
        {
          id: 'hygiene',
          title: 'Daglig hygiene',
          badge: 'Hygiene',
          points: [
            'Vi tar barnas hygiene på største alvor.',
            'Regelmessig håndvask for alle barn gjennom skoledagen.',
          ],
        },
        {
          id: 'safeguarding',
          title: 'Trygghet og barnevern (Safeguarding)',
          badge: 'CPA B.E. 2546 & UNCRC',
          points: [
            'Hvert barn og hver ansatt fortjener å bli møtt med respekt og verdighet.',
            'Retningslinjene følger Thailands Child Protection Act B.E. 2546 og FNs barnekonvensjon.',
          ],
        },
      ],
    },
    programmeDetails: {
      lk20Badge: 'LK20 • Topp 4 skolesystem i verden',
      kindergartenTitle: 'Barnehage (Kindergarten K1–K3)',
      kindergartenGreeting: 'Velkommen til barnehagen vår!',
      kindergartenDesc:
        'Kombinerer norsk barnehagepedagogikk med HEI Toolkit og læringsstasjoner i små grupper. Engelsk er hovedspråk sammen med thai språk og kultur.',
      themesTitle: 'Læringstemaer',
      themes: ['Around the world', 'Flora and Fauna', 'Home and Community', 'City Life'],
      primaryTitle: 'Grunnskole (Barneskole G1–G3)',
      primaryGreeting: 'Velkommen til vår barneskole!',
      primaryDesc:
        'Bygger på norsk Fagfornyelsen (LK20) og KF sine fem kjerneverdier på tvers av 8 hovedfag:',
      subjectsTitle: '8 hovedfag',
      subjects: [
        { name: 'English', summary: 'Fonetikk, samtale, SEL, skriving og grammatikk' },
        { name: 'Science', summary: 'Eksperimenter og utforskende læring' },
        { name: 'Maths', summary: 'Logisk tenkning og problemløsning' },
        { name: 'Thai Language', summary: 'Morsmålsutvikling og thailandsk kultur' },
        { name: 'Physical Education', summary: 'Aktiv livsstil, motorikk og samarbeid' },
        { name: 'Arts, Crafts & Music', summary: 'Kreativt håndverk og musikkglede' },
        { name: 'Social Studies', summary: 'Samfunn, historie og mangfold' },
        { name: 'CREL', summary: 'Kristendom, religion, etikk og livssyn' },
      ],
    },
    community: {
      eyebrow: 'Nyheter, arrangementer og lærerstemmer',
      heading: 'KF-fellesskapet',
      newsTitle: 'Nyheter og utflukter',
      newsItems: [
        'Utflukt til Bang Rak brannstasjon',
        'Utflukt til Children’s Discovery Museum',
        'Julefeiring på KF Bangkok',
        'Familieidrettsdag 2027',
      ],
      eventsTitle: 'Arrangementsalbum',
      eventAlbums: ['Christmas Concert', 'Loy Krathong Event', 'Songkran Event', 'Thai Streetfood Market', 'Family Sports Day'],
      quote:
        '«Å undervise på KF er et stort privilegium. Jeg elsker å være en del av en skole som følger den norske modellen — barnesentrert, lekbasert og fokusert på hele barnet. Det unike med KF er at vi også får dele de gode nyhetene om Jesus.»',
      quoteAuthor: 'Adrian van Zyl',
      quoteRole: 'Kontaktlærer i barnehagen',
      secondTeacher: 'Andrea Skjetne',
      secondTeacherRole: 'Kontaktlærer på grunnskolen',
    },
    serveAndPray: {
      eyebrow: 'Tjeneste, støtte og forbønn',
      heading: 'Engasjer deg i KF Bangkok',
      serveTitle: 'Tjen sammen med KF Bangkok',
      serveSubtitle: 'Lærere og frivillige fra Norge, Sør-Afrika, Kenya og Thailand.',
      serveBody:
        'Undervisningen foregår på engelsk (unntatt thai). Ønsker du å tjene som lærer eller frivillig gjennom en utsendende organisasjon, ta kontakt på ruksit@nexusfellowship.com.',
      serveContactLabel: 'Kontakt for tjeneste og frivillige:',
      rolesTitle: 'Roller ved KF Bangkok',
      teachingRoles: ['Kontaktlærer (Barnehage & Barneskole)', 'Lærerassistenter (TAs)', 'Faglærere (Matematikk, Naturfag, Språk)'],
      volunteerRoles: ['Fritidsaktiviteter & skoleklubber', 'Studentandakter & idretts-/kulturarrangementer', 'Bibliotek & foreldrekaffe'],
      prayerTitle: 'Bønneemner for KF Bangkok (8 punkter)',
      togglePrayersOpen: 'Vis alle 8 bønneemner',
      togglePrayersClose: 'Skjul bønneemner',
      prayers: [
        'Be om at Gud fortsetter å sende trofaste medarbeidere som bruker sine gaver til velsignelse.',
        'Be om styrke til lærere og ansatte i å veilede elevene åndelig og faglig.',
        'Be om at elevene blir forvandlet gjennom disippelskap og tjener fremtidige generasjoner.',
        'Be om visdom for lederteamet i arbeidet med videre vekst.',
        'Be om at Gud reiser opp flere dedikerte lærere med hjerte for disippelskap.',
        'Be om en egnet tomt til bygging av fremtidig skolecampus.',
        'Be om stabil og langsiktig økonomisk støtte til drift og lønninger.',
        'Be om gode partnerskap med kirker og organisasjoner som deler samme visjon.',
      ],
    },
  },

  zh: {
    welcome: {
      eyebrow: '校方欢迎辞',
      heading: '扎根于基督之爱的国际教育事工',
      salutation: '亲爱的家长与监护人：',
      paragraphs: [
        '我们怀着无比喜悦的心情欢迎您来到 KF Bangkok 国际学习课程。本项目怀着诚挚的愿景而建立，旨在为本地社区提供扎根于基督教价值观的高品质教育，培养孩子们成长为有责任感、全心服务社会的未来栋梁。',
        '在 KF Bangkok，我们相信每一个孩子都是一颗“好种子”，而不仅仅是一个空容器。我们用心培育他们按照神美好的形象健康成长。',
      ],
      verse: '“儿女是耶和华所赐的产业，所怀的胎是他所给的赏赐。少年时所生的儿女，好像勇士手中的箭。”',
      verseRef: '诗篇 127: 3–4',
      signOff: '在神的恩典中，',
      author: 'Thanon Chanchitsopon 牧师及董事会',
      org: 'KF Bangkok International Learning Programme',
    },
    story: {
      eyebrow: '项目发展历程 • KF Bangkok 故事',
      heading: '从最初的 16 名学生，成长为 40+ 人的大家庭',
      verse: '“所以，你们要去，使万民作我的门徒，奉父、子、圣灵的名给他们施洗...”',
      verseRef: '马太福音 28:19–20 (NIV)',
      milestones: [
        { value: '2024年8月', label: '正式开学，迎来首批 16 名学生 (K1–G2)' },
        { value: '40+ 名学生', label: '第二学年在读学生已突破 40 名' },
        { value: '助学金支持', label: '为有需要的家庭提供接触国际教育的机会' },
      ],
      paragraphs: [
        '2024 年 8 月，在神的供应下，KF Bangkok 首次敞开校门，迎接了首批 16 名 K1 至 G2 的学生，并由来自挪威与泰国的敬业教师共同呵护成长。',
        '迈入第二学年，学生人数已增长至 40 多名。我们正稳步推进国际学校正式注册及未来新校舍的建设规划。',
      ],
    },
    careAndSafety: {
      eyebrow: '营养膳食、校园安全与儿童保护',
      heading: '全方位守护孩子的健康与安全',
      subtitle: '每日三餐有机营养膳食、严格的 PM2.5 室内防护政策，以及符合泰国与联合国标准的儿童保护制度。',
      cards: [
        {
          id: 'food',
          title: '每日三餐有机营养餐食',
          badge: '有机营养膳食',
          points: [
            '每日提供三餐：上午加餐、营养午餐与下午茶点。',
            '食材采购自本地有机农场，新鲜蔬菜与时令水果零农药残留。',
            '细致照顾有食物过敏或特殊饮食需求的每一位孩子。',
          ],
        },
        {
          id: 'air',
          title: '空气质量管理 (PM2.5)',
          badge: '空气防护政策',
          points: [
            '每间教室均配备空气净化器并定期开启。',
            '校园每日定时监测空气质量指数。',
            '严格执行：当 PM2.5 超过 100 时，所有活动全部转入室内进行。',
          ],
        },
        {
          id: 'hygiene',
          title: '日常卫生规范',
          badge: '卫生保健',
          points: [
            '高度重视儿童日常卫生习惯与疾病预防。',
            '引导每位孩子养成勤洗手的良好习惯。',
          ],
        },
        {
          id: 'safeguarding',
          title: '儿童安全与保护制度',
          badge: 'CPA B.E. 2546 & UNCRC',
          points: [
            '每位教职员工与孩子都应得到尊重与尊严对待。',
            '儿童保护政策完全符合《泰国儿童保护法 B.E. 2546》与《联合国儿童权利公约》。',
          ],
        },
      ],
    },
    programmeDetails: {
      lk20Badge: 'LK20 • 全球前四的儿童中心教育体系',
      kindergartenTitle: '幼儿园阶段 — Kindergarten (Barnehage K1–K3)',
      kindergartenGreeting: 'Velkommen til barnehagen vår!',
      kindergartenDesc:
        '融合挪威 Barnehage 课程理念、HEI 游戏化工具包与小组学习站（Learning Stations）。以英语为主要教学语言，并结合泰语与文化课程。',
      themesTitle: '核心学习主题 (Learning Themes)',
      themes: ['环游世界 (Around the world)', '自然动植物 (Flora and Fauna)', '家庭与社区 (Home and Community)', '城市生活 (City Life)'],
      primaryTitle: '小学阶段 — Primary (Barneskole G1–G3)',
      primaryGreeting: 'Velkommen til vår barneskole!',
      primaryDesc:
        '基于挪威 Fagfornyelsen (LK20) 课程框架与 KF 五大核心价值观，通过八大核心学科全面培养孩子：',
      subjectsTitle: '八大核心学科 (8 Core Subjects)',
      subjects: [
        { name: 'English', summary: '自然拼读、对话交流、SEL 与写作语法' },
        { name: 'Science', summary: '科学实验、动手探究与现实应用' },
        { name: 'Maths', summary: '逻辑推理与结构化问题解决' },
        { name: 'Thai Language', summary: '泰语流利度与本土文化传承' },
        { name: 'Physical Education', summary: '健康体魄、精细动作与团队协作' },
        { name: 'Arts, Crafts & Music', summary: '手工艺术、音乐与创意表达' },
        { name: 'Social Studies', summary: '社会历史、多元文化与公民意识' },
        { name: 'CREL', summary: '基督教信仰、伦理道德与生命教育' },
      ],
    },
    community: {
      eyebrow: '校园新闻、活动与教师心声',
      heading: 'KF 校园社区与精彩瞬间',
      newsTitle: '最新消息与研学活动',
      newsItems: [
        'Bang Rak 消防局研学之旅',
        '儿童探索博物馆研学之旅',
        'KF Bangkok 圣诞庆典活动',
        '2027 家庭运动日 (Family Sports Day)',
      ],
      eventsTitle: '年度活动相册 (KF Event Albums)',
      eventAlbums: ['圣诞音乐会', '水灯节活动', '宋干节活动', '泰国街头美食集市', '家庭运动日'],
      quote:
        '“在 KF 任教是一份莫大的荣幸。我热爱这所践行挪威教育理念的学校——以儿童为中心、以游戏为基础，全面关注学术、社交、体能与情感发展。更特别的是，作为一所基督教学校，我们分享耶稣的福音，提醒孩子们神所赐予的价值与使命。”',
      quoteAuthor: 'Adrian van Zyl',
      quoteRole: '幼儿园班主任教师',
      secondTeacher: 'Andrea Skjetne',
      secondTeacherRole: '小学部班主任教师',
    },
    serveAndPray: {
      eyebrow: '参与服事、携手支持与代祷',
      heading: '与 KF Bangkok 同行服事',
      serveTitle: '加入 KF Bangkok 教师与义工团队',
      serveSubtitle: '来自挪威、南非、肯尼亚和泰国的国际化教育同工大家庭',
      serveBody:
        '除泰语和文化课外，所有课程均以英语授课。如果您蒙召通过差派机构加入我们成为教师或义工，欢迎联系 ruksit@nexusfellowship.com。',
      serveContactLabel: '服事与义工联系邮箱：',
      rolesTitle: '开放岗位与义工活动',
      teachingRoles: ['班主任教师 (幼儿园 & 小学)', '教学助理 (TAs)', '学科教师 (数学、科学、语言艺术)'],
      volunteerRoles: ['课外拓展与放学后兴趣班', '学生崇拜与体育文化活动', '图书馆支持与家长咖啡晨会'],
      prayerTitle: '为 KF Bangkok 代祷事项 (8项)',
      togglePrayersOpen: '展开全部 8 项代祷事项',
      togglePrayersClose: '收起代祷事项',
      prayers: [
        '祈求神继续带领忠心的同工加入，用他们的恩赐祝福社区并分享神的话语。',
        '为老师和员工祷告，祈求神赐予力量，在灵性与学业上悉心培育学生。',
        '为年轻的学子祷告，愿他们借着门徒训练生命得着改变，服事未来世代。',
        '为领导团队祷告，持续寻求神对 KF Bangkok 未来发展的带领。',
        '祈求神兴起更多热心门徒训练与教育服事的敬业教师。',
        '祈求神预备合适的土地，用于建设未来的学校新校园。',
        '祈求 KF Bangkok 获得稳定持久的财务支持，保障日常运营与长期发展。',
        '祈求与拥有共同教育异象的教会、机构及学校建立美好的合作伙伴关系。',
      ],
    },
  },
};
