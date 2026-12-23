import React, { useEffect, useState } from 'react';
import { Image, Plus, Save, Trash2, Users } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { translations, type Language, type TeacherMember } from '../i18n/translations';
import { normalizeProfiles, resizeProfilePhoto, safeProfilePhoto } from '../features/teamProfiles';

type Entry = ReturnType<typeof normalizeProfiles>[number] & { preview?: string };
const languages = { en: 'English', th: 'ไทย', zh: '中文', no: 'Norsk' } as const;
const labels = {
  en: ['Teachers & staff', 'Content language', 'New profile', 'Publish profiles', 'Name', 'Position', 'Honorific / short label', 'Group', 'Public profile details', 'Profile photo', 'Remove photo', 'Remove profile', 'Leadership', 'Teaching', 'Staff', 'Profiles and photos are public after publishing. Only use details and images the person has approved for the website.', 'Published.', 'Reload profiles', 'No profiles yet. Create one above.', 'Somebody edited these profiles since you opened the editor. Reload before publishing.', 'Could not read or save profiles. Check your connection and try again.'],
  th: ['ครูและทีมงาน', 'ภาษาของเนื้อหา', 'เพิ่มโปรไฟล์', 'เผยแพร่โปรไฟล์', 'ชื่อที่แสดง', 'ตำแหน่ง', 'คำนำหน้าหรือป้ายกำกับสั้น', 'กลุ่ม', 'ประวัติหรือรายละเอียดที่เปิดเผยได้', 'รูปโปรไฟล์', 'เอารูปออก', 'นำโปรไฟล์ออก', 'ผู้บริหาร', 'ครูผู้สอน', 'ทีมงาน', 'โปรไฟล์และรูปจะเปิดให้ผู้เข้าชมเห็นหลังเผยแพร่ ใช้เฉพาะข้อมูลและรูปที่เจ้าตัวอนุญาตให้ลงเว็บไซต์', 'เผยแพร่แล้ว', 'โหลดโปรไฟล์ใหม่', 'ยังไม่มีโปรไฟล์ กดเพิ่มโปรไฟล์เพื่อเริ่มต้น', 'มีคนแก้โปรไฟล์หลังจากคุณเปิดหน้านี้ โปรดโหลดข้อมูลใหม่ก่อนเผยแพร่', 'อ่านหรือบันทึกโปรไฟล์ไม่สำเร็จ ตรวจสอบการเชื่อมต่อแล้วลองใหม่'],
  zh: ['教师及员工', '内容语言', '添加资料', '发布资料', '显示名称', '职位', '称谓或短标签', '分组', '公开个人简介', '头像', '移除头像', '移除资料', '管理团队', '教师', '员工', '发布后的文字与照片为公开内容，请取得本人同意。', '已发布。', '重新加载资料', '暂无资料。', '资料已被修改，请重新加载。', '无法读取或保存资料，请检查连接后重试。'],
  no: ['Lærere og ansatte', 'Innholdsspråk', 'Ny profil', 'Publiser profiler', 'Visningsnavn', 'Stilling', 'Tittel eller kort etikett', 'Gruppe', 'Offentlig biografi', 'Profilbilde', 'Fjern bilde', 'Fjern profil', 'Ledelse', 'Lærere', 'Ansatte', 'Profiler og bilder blir offentlige. Bruk kun opplysninger og bilder godkjent av personen.', 'Publisert.', 'Last inn profiler på nytt', 'Ingen profiler ennå.', 'Profilene er endret. Last inn på nytt før publisering.', 'Kunne ikke lese eller lagre profiler. Kontroller tilkoblingen.'],
} as const;
const field = 'w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-900 bg-white';
const safeText = (v: string | undefined, max: number) => (v || '').trim().slice(0, max);

export const AdminTeamPanel = ({ uiLang, token }: { uiLang: Language; token: string }) => {
  const { allContent, refreshCms, cmsOnline } = useLanguage();
  const [contentLang, setContentLang] = useState<Language>(uiLang);
  const [rows, setRows] = useState<Entry[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const [baseline, setBaseline] = useState('');
  const [result, setResult] = useState<{ message: string; kind: 'ok' | 'error' } | null>(null);
  const [working, setWorking] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [heading, languageLabel, add, publish, nameLabel, position, label, group, bio, photo, removePhoto, remove, leadership, teaching, staff, caution, done, reloadLabel, empty, stale, broken] = labels[uiLang];
  const t = allContent[contentLang]?.teachers ?? translations[contentLang].teachers;
  const selected = rows.find(row => row.id === active);
  const saveList = normalizeProfiles(t.members);
  const fingerprint = JSON.stringify(saveList);
  useEffect(() => {
    if (!dirty) {
      const fresh = JSON.parse(fingerprint) as Entry[];
      setRows(fresh); setBaseline(fingerprint);
      setActive(current => fresh.some(row => row.id === current) ? current : fresh[0]?.id ?? null);
    }
  }, [fingerprint, contentLang, dirty]);
  const patch = (id: string, x: Partial<Entry>) => { setRows(old => old.map(r => r.id === id ? { ...r, ...x } : r)); setDirty(true); setResult(null); };
  const addRow = () => {
    const id = crypto.randomUUID();
    setRows(old => [...old, {id, name:'', thaiTitle:'', role:'', group:'staff', initials:'', badgeColor:'#1C538A', photo:'', bio:''}]);
    setActive(id); setDirty(true); setResult(null);
  };
  const dropRow = (id: string) => { setRows(old => old.filter(row => row.id !== id)); setActive(rows.find(row => row.id !== id)?.id ?? null); setDirty(true); setResult(null); };
  const choosePhoto = async (id: string, file?: File) => {
    if (!file) return;
    setUploading(true);
    try { patch(id, { preview: await resizeProfilePhoto(file) }); }
    catch { setResult({kind:'error', message: uiLang === 'th' ? 'เปิดรูปไม่ได้ เลือก JPG, PNG หรือ WebP ขนาดไม่เกิน 8 MB' : 'Could not open image. Choose a JPG, PNG or WebP up to 8 MB.'}); }
    finally { setUploading(false); }
  };
  async function publishTeam() {
    if (!dirty || working || uploading || rows.some(row => !row.name.trim() || !row.role.trim())) return;
    setWorking(true); setResult(null);
    const headers = {'Content-Type':'application/json', Authorization:`Bearer ${token}`};
    try {
      const latest = await fetch('/api/cms', {cache:'no-store'});
      if (!latest.ok) throw new Error(broken);
      const json = await latest.json();
      const current = { ...translations[contentLang].teachers, ...json?.content?.[contentLang]?.teachers };
      if (JSON.stringify(normalizeProfiles(current.members)) !== baseline) throw new Error(stale);
      const members: TeacherMember[] = [];
      for (const row of rows) {
        let photoUrl = safeProfilePhoto(row.photo);
        if (row.preview) {
          const upload = await fetch('/api/upload', {method:'POST', headers, body:JSON.stringify({filename:`team-${row.id}`, dataUrl:row.preview})});
          const data = await upload.json();
          photoUrl = safeProfilePhoto(data.url);
          if (!upload.ok || !photoUrl) throw new Error(broken);
          // Keep successful uploads in the current draft for a retry.
          setRows(old => old.map(entry => entry.id === row.id ? {...entry, photo:photoUrl, preview:undefined} : entry));
        }
        members.push({id:row.id, name:safeText(row.name,120), thaiTitle:safeText(row.thaiTitle,100),
          role:safeText(row.role,140), group:row.group, initials:row.initials || Array.from(row.name.trim()).slice(0,2).join(''),
          badgeColor:row.badgeColor, photo:photoUrl, bio:safeText(row.bio,2400)});
      }
      // Re-read after uploads, and preserve any unrelated edits to the section.
      const again = await fetch('/api/cms', {cache:'no-store'});
      if (!again.ok) throw new Error(broken);
      const live = await again.json();
      const section = { ...translations[contentLang].teachers, ...live?.content?.[contentLang]?.teachers };
      if (JSON.stringify(normalizeProfiles(section.members)) !== baseline) throw new Error(stale);
      const saved = await fetch(`/api/cms/${contentLang}/teachers`, {method:'PATCH', headers,
        body:JSON.stringify({...section, members})});
      if (!saved.ok) {
        const errData = await saved.json().catch(() => ({}));
        throw new Error(errData?.error || broken);
      }
      const expected = JSON.stringify(normalizeProfiles(members));
      await refreshCms(); setRows(normalizeProfiles(members)); setBaseline(expected); setDirty(false); setResult({kind:'ok',message:done});
    } catch (error) { setResult({kind:'error', message:error instanceof Error && error.message ? error.message : broken}); }
    finally { setWorking(false); }
  }
  return <section aria-labelledby="kf-team-admin-title" className="space-y-5 max-w-6xl">
    <div className="bg-white p-5 sm:p-7 rounded-3xl border border-slate-200">
      <h2 id="kf-team-admin-title" className="text-2xl font-bold text-[#1C538A] flex items-center gap-2"><Users className="w-6 h-6"/>{heading}</h2>
      <p className="mt-2 text-sm text-slate-600 max-w-prose">{caution}</p>
      <div className="mt-5 flex flex-wrap items-end gap-2">
        <label className="text-sm font-semibold">{languageLabel}<select className={field+' block mt-1'} value={contentLang}
          onChange={e=>{setContentLang(e.target.value as Language);setResult(null);}} disabled={dirty || working || uploading}>
          {Object.entries(languages).map(([key,value])=><option key={key} value={key}>{value}</option>)}</select></label>
        <button type="button" className="flex gap-2 items-center px-4 py-2 bg-sky-100 rounded-lg font-bold text-[#1C538A] disabled:opacity-50" onClick={addRow} disabled={!cmsOnline || working || uploading || rows.length>=100}><Plus className="w-4 h-4"/>{add}</button>
        <button type="button" className="flex gap-2 items-center px-4 py-2 rounded-lg bg-[#1C538A] font-bold text-white disabled:opacity-45"
          onClick={publishTeam} disabled={!dirty || !cmsOnline || working || uploading || rows.some(r=>!r.name.trim()||!r.role.trim())}><Save className="w-4 h-4"/>{publish}</button>
        <button type="button" className="text-sm underline p-2" disabled={working || uploading} onClick={async()=>{await refreshCms();setDirty(false);setResult(null);}}>{reloadLabel}</button>
      </div>
      {!cmsOnline && <p role="status" className="mt-3 text-sm text-amber-800">{broken}</p>}
      {result && <p role={result.kind==='error'?'alert':'status'} className={`mt-3 text-sm font-bold ${result.kind==='error'?'text-red-700':'text-emerald-800'}`}>{result.message}</p>}
    </div>
    <div className="grid gap-4 lg:grid-cols-[15rem_1fr]">
      <div className="bg-white rounded-2xl border border-slate-200 p-3 space-y-1 max-h-96 overflow-y-auto">
        {!rows.length && <p className="p-2 text-sm text-slate-600">{empty}</p>}
        {rows.map(row=><button type="button" key={row.id} aria-pressed={active===row.id} onClick={()=>setActive(row.id)}
          className={`block w-full text-left p-2 rounded-lg border break-words ${active===row.id?'bg-sky-100 border-sky-300':'border-transparent hover:bg-slate-50'}`}>
          <span className="block font-semibold">{row.name||add}</span><span className="block text-xs text-slate-600">{row.role}</span></button>)}
      </div>
      {selected && <fieldset disabled={working || uploading} className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 grid sm:grid-cols-2 gap-4 min-w-0">
        <label className="text-sm font-semibold">{nameLabel}<input className={field} value={selected.name} required maxLength={120} onChange={e=>patch(selected.id,{name:e.target.value})}/></label>
        <label className="text-sm font-semibold">{position}<input className={field} value={selected.role} required maxLength={140} onChange={e=>patch(selected.id,{role:e.target.value})}/></label>
        <label className="text-sm font-semibold">{label}<input className={field} value={selected.thaiTitle} maxLength={100} onChange={e=>patch(selected.id,{thaiTitle:e.target.value})}/></label>
        <label className="text-sm font-semibold">{group}<select className={field} value={selected.group} onChange={e=>patch(selected.id,{group:e.target.value as TeacherMember['group']})}><option value="leadership">{leadership}</option><option value="teaching">{teaching}</option><option value="staff">{staff}</option></select></label>
        <label className="sm:col-span-2 text-sm font-semibold">{bio}<textarea rows={5} className={field} maxLength={2400} value={selected.bio} onChange={e=>patch(selected.id,{bio:e.target.value})}/></label>
        <div className="sm:col-span-2 flex flex-wrap gap-3 items-center">
          <div className="w-16 h-16 rounded-lg overflow-hidden grid place-items-center bg-sky-100 text-[#1C538A]">
            {selected.preview || selected.photo ? <img alt="" className="w-full h-full object-cover" src={selected.preview || selected.photo} /> : <Image className="w-5 h-5" />}
          </div>
          <label className="text-sm font-semibold">{photo}<input key={selected.id} type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="block w-full max-w-60 mt-1 text-xs file:mr-2.5 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#1C538A] file:text-white hover:file:bg-[#143d66] cursor-pointer" onChange={e=>{const file=e.target.files?.[0];e.currentTarget.value='';void choosePhoto(selected.id,file);}}/></label>
          {selected.preview && <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">{uiLang === 'th' ? '✓ เลือกรูปแล้ว — กดเผยแพร่โปรไฟล์ด้านบนเพื่อบันทึก' : '✓ Photo ready — click Publish profiles above to save'}</span>}
          {(selected.preview || selected.photo) && <button type="button" className="text-sm underline" onClick={()=>patch(selected.id,{preview:undefined,photo:''})}>{removePhoto}</button>}
        </div>
        <button type="button" className="text-red-700 text-sm inline-flex items-center justify-self-start gap-1 p-2 hover:bg-red-50 rounded" onClick={()=>dropRow(selected.id)}><Trash2 className="w-4 h-4"/>{remove}</button>
      </fieldset>}
    </div>
  </section>;
};
