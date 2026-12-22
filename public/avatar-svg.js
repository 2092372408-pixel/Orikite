/* Orikite 品牌标识与轻盈浅色圆形用户头像渲染（8 套浅色预设 + 自定义本地照片） */
window.BRAND_SVG = '<img src="/logo-mark.png" alt="Orikite" width="42" height="42" />';
window.USER_SVG = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 13 15 2l12 9-8 14Z" fill="#2b5fc4"/><path d="m5 13 10-11 2 10Z" fill="#36b7b2"/><path d="m17 12 10-1-8 14Z" fill="#6397ef"/><path d="M19 25c-2 6-10 3-10 0s3-2 2 0" fill="none" stroke="#2251ac" stroke-width="1.8" stroke-linecap="round"/></svg>';

window.EDU_AVATAR_PRESETS = [
  { id: 'mist', label: '纸鸢', bg: '#eaf3ff', border: '#daeaff', fg: '#64748b', silhouette: true },
  { id: 'ice', label: '云蓝', bg: '#eff6ff', border: '#dbeafe', fg: '#2563eb' },
  { id: 'sage', label: '青岚', bg: '#ecfdf5', border: '#d1fae5', fg: '#059669' },
  { id: 'sand', label: '暖沙', bg: '#fffbeb', border: '#fef3c7', fg: '#b45309' },
  { id: 'rose', label: '浅樱', bg: '#fff1f2', border: '#ffe4e6', fg: '#e11d48' },
  { id: 'lavender', label: '淡紫', bg: '#f5f3ff', border: '#ede9fe', fg: '#7c3aed' },
  { id: 'slate', label: '浅灰', bg: '#f4f4f5', border: '#e4e4e7', fg: '#52525b' },
  { id: 'edupilot', label: 'Orikite', bg: '#ffffff', border: '#e4e4e7', fg: '#18181b', logo: true, src: document.currentScript?.src.includes('/assets/') ? 'assets/logo.png' : '/logo-mark.png' },
];

const LEGACY_AVATAR_MAP = {
  ink: 'mist',
  cobalt: 'ice',
  emerald: 'sage',
  amber: 'sand',
  violet: 'lavender',
};

window.renderEduAvatarHtml = function (profile) {
  const raw = String(profile?.avatar || 'mist');
  const avatar = LEGACY_AVATAR_MAP[raw] || raw;
  const nick = String(profile?.nickname || '').trim();
  if (avatar.startsWith('data:image/')) {
    const safeSrc = avatar.replace(/"/g, '&quot;');
    return `<img src="${safeSrc}" alt="" class="edu-avatar-img" />`;
  }
  const preset = window.EDU_AVATAR_PRESETS.find(p => p.id === avatar) || window.EDU_AVATAR_PRESETS[0];
  if (preset.logo) {
    return `<span class="edu-avatar-swatch is-logo" style="background:${preset.bg};border-color:${preset.border}"><img src="${preset.src}" alt="Orikite" class="edu-avatar-logo" /></span>`;
  }
  if (preset.silhouette || !nick) {
    return `<span class="edu-avatar-swatch" style="background:${preset.bg};border-color:${preset.border};color:${preset.fg}">${window.USER_SVG}</span>`;
  }
  const initial = [...nick][0].toUpperCase();
  const safeChar = initial.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return `<span class="edu-avatar-swatch" style="background:${preset.bg};border-color:${preset.border};color:${preset.fg}">${safeChar}</span>`;
};
