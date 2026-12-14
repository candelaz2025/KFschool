import React, { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  ExternalLink,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  action?: {
    label: string;
    type: 'scroll-contact' | 'link';
    href?: string;
  };
}

interface FloatingMascotChatProps {
  hidden?: boolean;
}

export const FloatingMascotChat: React.FC<FloatingMascotChatProps> = ({ hidden }) => {
  const { lang, settings } = useLanguage();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  const aiChat = settings.aiChat;
  const channels = settings.channels;

  const pick = (th: string, en: string, no: string, zh: string) =>
    lang === 'th' ? th : lang === 'zh' ? zh : lang === 'no' ? no : en;

  const welcomeText =
    aiChat.welcomeMessage?.[lang] ||
    pick(
      'สวัสดีครับ! ผมน้อง Wilhelm มาสคอต AI ของ KF Bangkok 🦒 ถามเรื่องหลักสูตรนอร์เวย์ LK20, เกณฑ์อายุ, อาหารออร์แกนิก หรือนัดเยี่ยมชมโรงเรียนได้เลยครับ!',
      'Hei! I am Wilhelm, your KF Bangkok AI Mascot 🦒 Ask me about our Norwegian LK20 curriculum, ages 1–12 admissions, organic meals, PM2.5 safety, or booking a campus visit!',
      'Hei! Jeg er Wilhelm, KF Bangkoks AI-maskot 🦒 Spør meg om norsk LK20-læreplan, opptak for 1–12 år, økologisk mat eller skolebesøk!',
      '你好！我是 KF Bangkok 的 AI 吉祥物 Wilhelm 🦒 欢迎咨询挪威 LK20 课程、1–12 岁招生、有机餐食、PM2.5 防护或预约校园参观！'
    );

  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'welcome', sender: 'ai', text: welcomeText },
  ]);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [{ id: 'welcome', sender: 'ai', text: welcomeText }];
      }
      return prev;
    });
  }, [welcomeText]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  if (hidden || !aiChat.enabled) return null;

  const quickPrompts = [
    {
      label: pick('หลักสูตรนอร์เวย์ LK20', 'Norwegian LK20 Curriculum', 'Norsk LK20-læreplan', '挪威 LK20 课程'),
      query: 'curriculum lk20',
    },
    {
      label: pick('เกณฑ์อายุ & รับสมัคร', 'Ages & Admissions', 'Alder & Opptak', '年龄与招生'),
      query: 'admission age',
    },
    {
      label: pick('อาหาร & ความปลอดภัย PM2.5', 'Organic Meals & PM2.5', 'Mat & PM2.5-sikkerhet', '有机餐食与 PM2.5 防护'),
      query: 'meals pm2.5 safety',
    },
    {
      label: pick('นัดเยี่ยมชมโรงเรียน', 'Book a Campus Visit', 'Bestill skolebesøk', '预约校园参观'),
      query: 'visit contact',
    },
  ];

  const generateReply = (raw: string): Omit<ChatMessage, 'id' | 'sender'> => {
    const q = raw.toLowerCase();

    if (
      q.includes('lk20') ||
      q.includes('curriculum') ||
      q.includes('icdp') ||
      q.includes('หลักสูตร') ||
      q.includes('เรียน') ||
      q.includes('课程') ||
      q.includes('læreplan')
    ) {
      return {
        text: pick(
          'KF Bangkok ใช้หลักสูตรมาตรฐานนอร์เวย์ (LK20) ทั้งระดับ Barnehage (อนุบาล) และ Barneskole (ประถม) ครอบคลุม 8 วิชาหลัก ผสานแนวทาง ICDP ที่เน้นความรัก ความปลอดภัย และการเรียนรู้ผ่านการลงมือทำครับ 🌿',
          'KF Bangkok follows Norway’s acclaimed LK20 curriculum across Barnehage (Kindergarten) and Barneskole (Primary) covering 8 core subjects, paired with ICDP relational care and play-based inquiry. 🌿',
          'KF Bangkok følger den norske LK20-læreplanen i både barnehage og barneskole med 8 kjernefag, kombinert med ICDP-veiledning og lekbasert læring. 🌿',
          'KF Bangkok 采用备受赞誉的挪威 LK20 课程体系，涵盖幼儿园（Barnehage）与小学（Barneskole）8 大核心学科，并融合 ICDP 关爱教育理念。🌿'
        ),
      };
    }

    if (
      q.includes('meal') ||
      q.includes('food') ||
      q.includes('pm2.5') ||
      q.includes('pm 2.5') ||
      q.includes('safety') ||
      q.includes('อาหาร') ||
      q.includes('ปลอด') ||
      q.includes('有机') ||
      q.includes('餐') ||
      q.includes('mat')
    ) {
      return {
        text: pick(
          'เราดูแลโภชนาการด้วยอาหารออร์แกนิกปรุงสดวันละ 3 มื้อ และมีนโยบายความปลอดภัยด้านอากาศเข้มงวด: หากค่า PM2.5 สูงกว่า 100 จะย้ายกิจกรรมทั้งหมดเข้าห้องเรียนติดเครื่องฟอกอากาศ พร้อมมาตรฐาน Child Protection Act B.E. 2546 & UNCRC ครับ 🛡️🥗',
          'We serve 3 freshly cooked organic meals daily and enforce a strict PM2.5 > 100 indoor policy with air-purified classrooms, plus full Child Protection Act B.E. 2546 & UNCRC safeguarding standards. 🛡️🥗',
          'Vi serverer 3 ferske økologiske måltider daglig og flytter alle aktiviteter innendørs i luftrensede rom når PM2.5 overstiger 100. 🛡️🥗',
          '学校每日提供 3 顿新鲜烹制的有机餐食，并严格执行 PM2.5 > 100 室内活动政策与空气净化标准，全面遵循儿童保护法与 UNCRC 规范。🛡️🥗'
        ),
      };
    }

    if (
      q.includes('age') ||
      q.includes('admis') ||
      q.includes('tuition') ||
      q.includes('fee') ||
      q.includes('อายุ') ||
      q.includes('สมัคร') ||
      q.includes('ค่าเทอม') ||
      q.includes('招生') ||
      q.includes('学费') ||
      q.includes('alder')
    ) {
      return {
        text: pick(
          'KF Bangkok เปิดรับเด็กอายุ 1–12 ปี (ตั้งแต่อนุบาล Barnehage ถึงประถม Barneskole) ปัจจุบันมีครอบครัวอบอุ่นกว่า 40+ คน สามารถนัดเยี่ยมชมโรงเรียนและสอบถามรายละเอียดค่าเล่าเรียนกับทีมรับสมัครได้เลยครับ 🎓',
          'KF Bangkok welcomes children ages 1–12 across Barnehage (Kindergarten) and Barneskole (Primary), with a warm growing community of 40+ students. Book a campus visit to meet our teachers and receive the latest fee schedule! 🎓',
          'KF Bangkok tar imot barn i alderen 1–12 år i barnehage og barneskole. Bestill gjerne et skolebesøk for å møte lærerne og få full informasjon om skolepenger! 🎓',
          'KF Bangkok 招收 1–12 岁儿童（涵盖幼儿园与小学），目前已有 40+ 名学生。欢迎预约校园参观，与老师面对面交流并获取最新学费说明！🎓'
        ),
        action: {
          label: pick('ไปที่ฟอร์มนัดเยี่ยมชม →', 'Book a Campus Visit →', 'Bestill skolebesøk →', '前往预约参观 →'),
          type: 'scroll-contact',
        },
      };
    }

    if (
      q.includes('line') ||
      q.includes('facebook') ||
      q.includes('fb') ||
      q.includes('messenger') ||
      q.includes('contact') ||
      q.includes('visit') ||
      q.includes('นัด') ||
      q.includes('ติดต่อ') ||
      q.includes('โทร') ||
      q.includes('联系') ||
      q.includes('预约') ||
      q.includes('besøk')
    ) {
      return {
        text: pick(
          `สามารถติดต่อ KF Bangkok ได้ทันทีที่โทร ${settings.contactPhone}, LINE OA: ${channels.lineOaId || settings.contactLine} หรือ Facebook Page: ${channels.facebookPageName || 'KF Bangkok'} หรือกรอกฟอร์มนัดเยี่ยมชมด้านล่างครับ 📍`,
          `You can reach KF Bangkok directly at ${settings.contactPhone}, LINE OA (${channels.lineOaId || settings.contactLine}), Facebook Page (${channels.facebookPageName || 'KF Bangkok'}), or book your campus visit below! 📍`,
          `Kontakt KF Bangkok på ${settings.contactPhone}, LINE OA (${channels.lineOaId || settings.contactLine}), Facebook (${channels.facebookPageName || 'KF Bangkok'}), eller bestill skolebesøk nedenfor! 📍`,
          `您可直接联系 KF Bangkok：电话 ${settings.contactPhone}、LINE OA（${channels.lineOaId || settings.contactLine}）或 Facebook 主页（${channels.facebookPageName || 'KF Bangkok'}），也可立即在线预约校园参观！📍`
        ),
        action: {
          label: pick('เปิดฟอร์มนัดเยี่ยมชม →', 'Open Campus Visit Form →', 'Åpne skjema →', '打开预约表单 →'),
          type: 'scroll-contact',
        },
      };
    }

    return {
      text: pick(
        'ขอบคุณสำหรับคำถามครับ! ผมสามารถช่วยตอบเรื่อง หลักสูตรนอร์เวย์ LK20, เกณฑ์อายุ 1–12 ปี, อาหารออร์แกนิก & PM2.5 หรือช่วยพาไปนัดเยี่ยมชมโรงเรียน / แชตต่อผ่าน LINE OA และ Facebook Page ได้ทันทีครับ 🦒✨',
        'Thank you for asking! I can help with our Norwegian LK20 curriculum, ages 1–12 admissions, organic meals & PM2.5 safety, or connect you directly to our admissions team via Campus Visit Form, LINE OA, or Facebook Page. 🦒✨',
        'Takk for spørsmålet! Jeg kan hjelpe med LK20-læreplanen, opptak (1–12 år), økologisk mat & PM2.5, eller koble deg direkte til LINE OA og Facebook. 🦒✨',
        '感谢您的提问！我可以为您介绍挪威 LK20 课程、1–12 岁招生、有机餐食与 PM2.5 安全标准，也可以帮您直接连接 LINE OA、Facebook 主页或预约校园参观。🦒✨'
      ),
      action: {
        label: pick('นัดเยี่ยมชมโรงเรียน →', 'Book a Visit →', 'Bestill besøk →', '预约参观 →'),
        type: 'scroll-contact',
      },
    };
  };

  const sendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const reply = generateReply(trimmed);
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, sender: 'ai', ...reply },
      ]);
      setTyping(false);
    }, 350);
  };

  const avatarSrc =
    aiChat.mascotAvatar || settings.media.mascotWilhelm || '/images/mascot-wilhelm.webp';

  const lineHref =
    channels.lineOaUrl ||
    (channels.lineOaId
      ? `https://line.me/R/ti/p/${encodeURIComponent(channels.lineOaId)}`
      : '');
  const fbHref = channels.facebookMessengerUrl || channels.facebookPageUrl || '';

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {/* Expanded Chat Window */}
      {open && (
        <div
          role="dialog"
          aria-label="KF Bangkok AI Mascot Chat"
          className="w-[calc(100vw-2.5rem)] sm:w-96 max-h-[78vh] bg-white rounded-3xl shadow-2xl border border-sky-200 flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#133B63] via-[#1C538A] to-[#2397C8] px-4 py-3.5 text-white flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative w-10 h-10 rounded-full bg-white/95 p-0.5 border-2 border-[#FAA819] shrink-0 overflow-hidden">
                <img
                  src={avatarSrc}
                  alt={aiChat.mascotName}
                  className="w-full h-full object-contain"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-white" />
              </div>
              <div className="min-w-0">
                <div className="font-bold text-sm truncate flex items-center gap-1.5">
                  <span>{aiChat.mascotName || 'Wilhelm AI Mascot'}</span>
                  <Sparkles className="w-3.5 h-3.5 text-[#FAA819] shrink-0" />
                </div>
                <div className="text-[11px] text-sky-100">
                  {pick(
                    'ผู้ช่วย AI ออนไลน์ • ตอบทันที 4 ภาษา',
                    'AI Mascot Online • 4 Languages',
                    'AI-assistent pålogget • 4 språk',
                    'AI 吉祥物在线 • 支持 4 种语言'
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setMessages([{ id: 'welcome', sender: 'ai', text: welcomeText }])}
                title="Reset chat"
                className="p-1.5 rounded-full hover:bg-white/15 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI chat"
                className="p-1.5 rounded-full hover:bg-white/15 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F7FBFD] min-h-[220px] max-h-[340px]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed shadow-2xs ${
                    msg.sender === 'user'
                      ? 'bg-[#1C538A] text-white rounded-br-sm'
                      : 'bg-white text-slate-700 border border-sky-100 rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.action && (
                  <button
                    type="button"
                    onClick={() => {
                      if (msg.action?.type === 'scroll-contact') {
                        setOpen(false);
                        setTimeout(() => {
                          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                        }, 100);
                      } else if (msg.action?.href) {
                        window.open(msg.action.href, '_blank', 'noopener,noreferrer');
                      }
                    }}
                    className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold bg-[#FAA819] hover:bg-[#e5960b] text-white px-3 py-1.5 rounded-full shadow-xs cursor-pointer"
                  >
                    <Calendar className="w-3 h-3" />
                    <span>{msg.action.label}</span>
                  </button>
                )}
              </div>
            ))}
            {typing && (
              <div className="flex items-center gap-1.5 text-xs text-slate-400 px-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2397C8] animate-bounce" />
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#2397C8] animate-bounce"
                  style={{ animationDelay: '0.15s' }}
                />
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#2397C8] animate-bounce"
                  style={{ animationDelay: '0.3s' }}
                />
              </div>
            )}
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-3 py-2 bg-white border-t border-slate-100 flex flex-wrap gap-1.5">
            {quickPrompts.map((chip) => (
              <button
                key={chip.query}
                type="button"
                onClick={() => sendMessage(chip.label)}
                className="text-[11px] font-semibold bg-[#E5F5FA] hover:bg-sky-200/70 text-[#1C538A] px-2.5 py-1 rounded-full transition-colors cursor-pointer"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Connected Channels Strip: LINE OA & Facebook Page */}
          {(channels.lineOaEnabled || channels.facebookEnabled) && (
            <div className="px-3 py-2 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {pick('แชตกับเจ้าหน้าที่:', 'Live Staff:', 'Direkte chat:', '人工客服：')}
              </span>
              <div className="flex items-center gap-1.5">
                {channels.lineOaEnabled && lineHref && (
                  <a
                    href={lineHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 bg-[#06C755] hover:bg-[#05b04b] text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-2xs transition-colors"
                  >
                    <MessageCircle className="w-3 h-3" />
                    <span>LINE OA</span>
                    <ExternalLink className="w-2.5 h-2.5 opacity-80" />
                  </a>
                )}
                {channels.facebookEnabled && fbHref && (
                  <a
                    href={fbHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 bg-[#1877F2] hover:bg-[#1465d1] text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-2xs transition-colors"
                  >
                    <MessageCircle className="w-3 h-3" />
                    <span>Facebook</span>
                    <ExternalLink className="w-2.5 h-2.5 opacity-80" />
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={pick(
                'พิมพ์คำถามถึงน้อง Wilhelm AI...',
                'Ask Wilhelm AI anything...',
                'Spør Wilhelm AI om noe...',
                '向 Wilhelm AI 提问...'
              )}
              className="flex-1 rounded-full border border-slate-200 px-3.5 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#2397C8]"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send message"
              className="w-9 h-9 rounded-full bg-[#1C538A] hover:bg-[#143d66] disabled:opacity-40 text-white flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Mascot Launcher Button */}
      <div className="flex items-center gap-2.5">
        {!open && showTooltip && (
          <div className="hidden sm:flex items-center gap-2 bg-white border border-sky-200 shadow-lg rounded-full pl-3.5 pr-2 py-1.5 text-xs font-bold text-[#1C538A]">
            <Sparkles className="w-3.5 h-3.5 text-[#FAA819]" />
            <span>
              {pick(
                'แชตกับน้อง Wilhelm AI',
                'Chat with Wilhelm AI',
                'Chat med Wilhelm AI',
                '与 Wilhelm AI 聊天'
              )}
            </span>
            <button
              type="button"
              onClick={() => setShowTooltip(false)}
              aria-label="Dismiss chat tooltip"
              className="p-0.5 rounded-full hover:bg-slate-100 text-slate-400 cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            setOpen((prev) => !prev);
            setShowTooltip(false);
          }}
          aria-label="Open KF Bangkok AI Mascot Chat"
          className="group relative w-16 h-16 rounded-full bg-gradient-to-br from-[#1C538A] to-[#2397C8] p-1 shadow-xl hover:shadow-2xl hover:scale-105 transition-all border-2 border-[#FAA819] cursor-pointer"
        >
          <div className="w-full h-full rounded-full bg-white overflow-hidden flex items-center justify-center">
            <img
              src={avatarSrc}
              alt={aiChat.mascotName || 'Wilhelm AI Mascot'}
              className="w-13 h-13 object-contain group-hover:scale-110 transition-transform"
            />
          </div>
          <span className="absolute -top-1 -right-1 inline-flex items-center gap-0.5 bg-[#FAA819] text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded-full shadow-sm">
            <Sparkles className="w-2.5 h-2.5" />
            AI
          </span>
          <span className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-white animate-pulse" />
        </button>
      </div>
    </div>
  );
};
