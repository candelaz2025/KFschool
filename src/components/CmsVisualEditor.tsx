import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

interface CmsVisualEditorProps {
  value: unknown;
  onChange: (next: unknown) => void;
  depth?: number;
}

const FIELD_LABELS: Record<string, string> = {
  badge: 'ป้ายกำกับด้านบน (Badge)',
  norwegianGreeting: 'คำทักทายภาษานอร์เวย์',
  headline: 'หัวข้อหลัก (Headline)',
  subheading: 'คำอธิบายรอง (Subheading)',
  primaryCta: 'ปุ่มหลัก (Primary CTA)',
  secondaryCta: 'ปุ่มรอง (Secondary CTA)',
  highlights: 'จุดเด่น (Highlights)',
  value: 'ตัวเลข / ข้อความเด่น',
  label: 'คำอธิบาย',
  eyebrow: 'ป้ายหัวข้อ (Eyebrow)',
  heading: 'หัวข้อ (Heading)',
  body: 'เนื้อหาหลัก (Body)',
  bodyPrimary: 'เนื้อหาย่อหน้าแรก',
  bodySecondary: 'เนื้อหาย่อหน้าที่สอง',
  prefix: 'ข้อความนำหน้า',
  animatedWords: 'คำที่หมุนเปลี่ยนอัตโนมัติ',
  ctaLine: 'ข้อความเชิญชวน (CTA)',
  icdpBadge: 'ป้าย ICDP',
  icdpTitle: 'หัวข้อ ICDP',
  icdpDesc: 'คำอธิบาย ICDP',
  bannerFrom: 'ข้อความฝั่งซ้าย (นอร์เวย์)',
  bannerTo: 'ข้อความฝั่งขวา (ไทย)',
  stats: 'จุดเด่น 3 ข้อ',
  pillars: 'เสาหลัก 4 ด้าน',
  title: 'หัวข้อ (Title)',
  subtitle: 'หัวข้อย่อย (Subtitle)',
  desc: 'รายละเอียด',
  description: 'คำอธิบาย',
  items: 'รายการทั้งหมด',
  members: 'รายชื่อคุณครูและทีมงาน',
  name: 'ชื่อ',
  thaiTitle: 'ชื่อเรียก (เช่น คุณครู...)',
  role: 'ตำแหน่ง / บทบาท',
  group: 'กลุ่ม (leadership / teaching)',
  initials: 'อักษรย่อ (2 ตัว)',
  badgeColor: 'สีประจำตัว (Hex)',
  steps: 'ขั้นตอนการรับสมัคร',
  step: 'ลำดับขั้นตอน',
  summary: 'สรุปสั้นๆ',
  details: 'รายละเอียดเพิ่มเติม',
  ctaBannerTitle: 'หัวข้อแบนเนอร์เชิญชวน',
  ctaBannerDesc: 'คำอธิบายแบนเนอร์เชิญชวน',
  ctaBannerBtn: 'ข้อความปุ่มแบนเนอร์',
  academicYear: 'ปีการศึกษา',
  periodLabel: 'ช่วงเดือน',
  rows: 'ตารางระดับชั้นและเกณฑ์อายุ',
  level: 'ระดับชั้น',
  dateRangeLabel: 'ช่วงวันเกิดที่รับสมัคร',
  ageLabel: 'ช่วงอายุ',
  periods: 'กำหนดการภาคเรียน',
  quarters: 'ไตรมาส / ช่วงเวลา',
  dates: 'วันที่',
  address: 'ที่อยู่โรงเรียน',
  hours: 'เวลาทำการ',
  tagline: 'สโลแกนท้ายเว็บ',
  copyright: 'ข้อความลิขสิทธิ์ (Copyright)',
  about: 'เกี่ยวกับเรา',
  curriculum: 'หลักสูตร',
  values: 'ค่านิยม',
  teachers: 'คุณครู',
  admission: 'รับสมัคร',
  calendar: 'ปฏิทิน',
  contact: 'ติดต่อเรา',
  bookVisit: 'ปุ่มนัดเยี่ยมชม',
};

function formatFieldLabel(key: string): string {
  if (FIELD_LABELS[key]) return FIELD_LABELS[key];
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (s) => s.toUpperCase());
}

export const CmsVisualEditor: React.FC<CmsVisualEditorProps> = ({
  value,
  onChange,
  depth = 0,
}) => {
  if (value === null || value === undefined) {
    return null;
  }

  if (typeof value === 'string') {
    const isLong = value.length > 75 || value.includes('\n');
    return isLong ? (
      <textarea
        rows={3}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2397C8]"
      />
    ) : (
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2397C8]"
      />
    );
  }

  if (typeof value === 'number') {
    return (
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2397C8]"
      />
    );
  }

  if (typeof value === 'boolean') {
    return (
      <label className="inline-flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={value}
          onChange={(e) => onChange(e.target.checked)}
          className="w-4 h-4 accent-[#00958C]"
        />
        <span className="text-sm font-medium text-slate-700">{value ? 'เปิดใช้งาน' : 'ปิด'}</span>
      </label>
    );
  }

  if (Array.isArray(value)) {
    const isPrimitiveArray = value.every((item) => typeof item === 'string');

    return (
      <div className="space-y-3">
        {value.map((item, idx) => (
          <div
            key={idx}
            className="relative rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-[#1C538A] bg-white border border-sky-100 px-2.5 py-0.5 rounded-full">
                รายการที่ #{idx + 1}
              </span>
              {isPrimitiveArray && value.length > 1 && (
                <button
                  type="button"
                  onClick={() => onChange(value.filter((_, i) => i !== idx))}
                  className="text-rose-500 hover:bg-rose-50 p-1 rounded-lg cursor-pointer"
                  title="ลบรายการ"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <CmsVisualEditor
              value={item}
              onChange={(nextItem) => {
                const copy = [...value];
                copy[idx] = nextItem;
                onChange(copy);
              }}
              depth={depth + 1}
            />
          </div>
        ))}
        {isPrimitiveArray && (
          <button
            type="button"
            onClick={() => onChange([...value, ''])}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00958C] hover:bg-[#E5F3F2] px-3 py-1.5 rounded-xl border border-[#00958C]/30 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>เพิ่มรายการ</span>
          </button>
        )}
      </div>
    );
  }

  if (typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>);
    return (
      <div className={`space-y-4 ${depth > 0 ? '' : 'divide-y divide-slate-100'}`}>
        {entries.map(([key, val]) => {
          // Skip internal read-only image/id keys if desired, or keep editable cleanly
          const isReadOnlyMeta = key === 'id' || key === 'key';
          if (isReadOnlyMeta) return null;

          return (
            <div key={key} className={depth === 0 ? 'pt-4 first:pt-0' : ''}>
              <label className="block text-xs font-bold text-[#1C538A] mb-1.5">
                {formatFieldLabel(key)}
              </label>
              <CmsVisualEditor
                value={val}
                onChange={(nextVal) => {
                  onChange({
                    ...(value as Record<string, unknown>),
                    [key]: nextVal,
                  });
                }}
                depth={depth + 1}
              />
            </div>
          );
        })}
      </div>
    );
  }

  return null;
};
