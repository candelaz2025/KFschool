import type { Language, TeacherMember } from '../i18n/translations';

export const safeProfilePhoto = (value: unknown): string =>
  typeof value === 'string' && /^\/(?:uploads|images)\/[\w-]+\.(?:jpe?g|png|webp)$/i.test(value)
    ? value : '';

export const normalizeProfiles = (rows: TeacherMember[] | undefined) =>
  (Array.isArray(rows) ? rows : []).filter(row => row && typeof row.name === 'string').map((row, i) => ({
    id: row.id || `legacy-${i}`,
    name: row.name,
    thaiTitle: typeof row.thaiTitle === 'string' ? row.thaiTitle : '',
    role: typeof row.role === 'string' ? row.role : '',
    group: row.group === 'leadership' || row.group === 'staff' ? row.group : 'teaching' as const,
    initials: typeof row.initials === 'string' ? row.initials : '',
    badgeColor: /^#[\da-f]{6}$/i.test(row.badgeColor) ? row.badgeColor : '#1C538A',
    bio: typeof row.bio === 'string' ? row.bio : '',
    photo: safeProfilePhoto(row.photo),
  }));

export const teamPublic = {
  en: { staff: 'Staff', details: 'View profile', close: 'Close profile', empty: 'No profiles in this group yet.', overview: 'About' },
  th: { staff: 'ทีมงาน', details: 'ดูโปรไฟล์', close: 'ปิดโปรไฟล์', empty: 'ยังไม่มีโปรไฟล์ในกลุ่มนี้', overview: 'เกี่ยวกับ' },
  zh: { staff: '教职员工', details: '查看个人简介', close: '关闭个人简介', empty: '该组暂无个人简介。', overview: '个人简介' },
  no: { staff: 'Ansatte', details: 'Se profil', close: 'Lukk profil', empty: 'Ingen profiler i denne gruppen ennå.', overview: 'Om' },
} satisfies Record<Language, Record<string, string>>;

export async function resizeProfilePhoto(file: File) {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 8 * 1024 * 1024)
    throw new Error('Select a JPG, PNG or WebP image up to 8 MB.');
  const image = await createImageBitmap(file);
  try {
    const canvas = document.createElement('canvas');
    const scale = Math.min(1, 1000 / Math.max(image.width, image.height));
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Image preview is unavailable.');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', .85);
  } finally { image.close(); }
}
