import type { Language, TeacherMember } from '../i18n/translations';

export const safeProfilePhoto = (value: unknown): string =>
  typeof value === 'string' &&
  (/^\/uploads\/[\w.-]+$/i.test(value) || /^\/images\/[\w./-]+\.(?:jpe?g|png|webp|gif|svg)$/i.test(value))
    ? value
    : '';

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
  const validMime = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'].includes(
    (file.type || '').toLowerCase()
  );
  const validExt = /\.(?:jpe?g|png|webp|gif)$/i.test(file.name || '');
  if ((!validMime && !validExt) || file.size > 15 * 1024 * 1024) {
    throw new Error('Select a JPG, PNG or WebP image up to 15 MB.');
  }

  // Cross-browser loader (createImageBitmap with HTMLImageElement fallback for Safari/WebKit)
  let width = 0;
  let height = 0;
  let source: ImageBitmap | HTMLImageElement;
  let closeSource = () => {};

  if (typeof createImageBitmap === 'function') {
    try {
      const bmp = await createImageBitmap(file);
      width = bmp.width;
      height = bmp.height;
      source = bmp;
      closeSource = () => bmp.close();
    } catch {
      const img = await loadHtmlImage(file);
      width = img.naturalWidth || img.width;
      height = img.naturalHeight || img.height;
      source = img;
    }
  } else {
    const img = await loadHtmlImage(file);
    width = img.naturalWidth || img.width;
    height = img.naturalHeight || img.height;
    source = img;
  }

  try {
    const canvas = document.createElement('canvas');
    const scale = Math.min(1, 1000 / Math.max(1, width, height));
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Image preview is unavailable.');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.85);
  } finally {
    closeSource();
  }
}

function loadHtmlImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Could not decode image.'));
    };
    img.src = url;
  });
}
