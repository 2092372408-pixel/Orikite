// Hold one re-encoded photo in the current composer only. No upload before Send.
window.EduChatImage = function ({ mobile, session, enabled, english, notify }) {
  const input = document.getElementById(mobile ? 'chatInput' : 'input');
  const picker = document.createElement('input');
  picker.type = 'file';
  picker.accept = 'image/jpeg,image/png,image/webp';
  picker.hidden = true;
  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'chatPhoto';
  button.className = mobile ? 'composer-circle-btn' : 'web-btn';
  button.innerHTML = '<svg viewBox="0 0 24 24" class="web-ico" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.5"/><path d="m4 18 5-4 3 2 4-5 5 6"/></svg>';
  const preview = document.createElement('div');
  preview.className = 'chat-photo-preview';
  preview.setAttribute('aria-live','polite');
  preview.innerHTML = '<img alt=""><small></small><button type="button">×</button>';
  const thumb = preview.querySelector('img');
  const remove = preview.querySelector('button');
  input.before(preview);
  document.getElementById(mobile ? 'chatAttachBtn' : 'attachmentBtn').after(button,picker);
  let draft;
  function clear() {
    draft = null;
    thumb.removeAttribute('src');
    preview.hidden = true;
  }
  function sync() {
    const active = enabled();
    button.hidden = !active;
    button.title = english() ? 'Add a photo or screenshot' : '添加照片或截图';
    button.setAttribute('aria-label', button.title);
    if (!active || draft?.sid !== session()) clear();
  }
  function display(item) {
    draft = item;
    preview.hidden = false;
    if (item.url) thumb.src = item.url;
    thumb.hidden = !item.url;
    preview.querySelector('small').textContent = !item.url ? (english() ? 'Preparing image…' : '正在处理图片…')
      : english() ? 'Alibaba Cloud will receive this image. It stays out of chat history.' : '发送给阿里云千问，图片不存入历史。';
    remove.setAttribute('aria-label',english() ? 'Remove image' : '移除图片');
  }
  async function choose(file) {
    if (!file || !enabled()) return;
    if (!['image/png','image/jpeg','image/webp'].includes(file.type) || file.size>15*1024*1024)
      return notify(english() ? 'Choose a JPEG, PNG or WebP up to 15 MB.' : '请选择不超过 15 MB 的 JPEG、PNG 或 WebP 图片。');
    const item = { sid:session() };
    display(item);
    const source = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = source;
      await img.decode();
      if (draft !== item || !enabled() || session() !== item.sid) return;
      const canvas = document.createElement('canvas');
      const scale = Math.min(1,1600/Math.max(img.width,img.height));
      for (const ratio of [1,0.78,0.6,0.45]) {
        canvas.width = Math.max(1,Math.round(img.width*scale*ratio));
        canvas.height = Math.max(1,Math.round(img.height*scale*ratio));
        const ctx = canvas.getContext('2d',{alpha:false});
        ctx.fillStyle = '#fff';
        ctx.fillRect(0,0,canvas.width,canvas.height);
        ctx.drawImage(img,0,0,canvas.width,canvas.height);
        const url = canvas.toDataURL('image/jpeg',0.86);
        if (url.startsWith('data:image/jpeg;base64,') && url.length<=780000) {
          item.url = url;
          display(item);
          return;
        }
      }
      throw new Error();
    } catch {
      if (draft !== item) return;
      clear();
      notify(english() ? 'Cannot read this image. Try another screenshot.' : '无法读取图片，请换一张截图。');
    } finally { URL.revokeObjectURL(source); }
  }
  if (mobile) {
    const sheet = document.getElementById('chatPhotoSheet');
    const camera = document.getElementById('takePhoto');
    const album = document.getElementById('choosePhoto');
    button.onclick = () => {
      document.getElementById('chatPhotoTitle').textContent = button.title;
      sheet.querySelector('.sheet-close').textContent = english() ? 'Cancel' : '取消';
      camera.textContent = english() ? 'Take a photo' : '拍照';
      album.textContent = english() ? 'Choose a photo or screenshot' : '从相册选择照片或截图';
      sheet.classList.remove('hidden');
    };
    camera.onclick = album.onclick = event => {
      sheet.classList.add('hidden');
      if (event.currentTarget === camera) picker.setAttribute('capture','environment');
      else picker.removeAttribute('capture');
      picker.click();
    };
  } else button.onclick = () => picker.click();
  remove.onclick = clear;
  picker.onchange = () => { choose(picker.files[0]); picker.value = ''; };
  input.addEventListener('paste', event => {
    const file = event.clipboardData?.files[0];
    if (enabled() && file?.type.startsWith('image/')) { event.preventDefault(); choose(file); }
  });
  sync();
  return { sync, clear, pending() { sync(); return draft; },
    restore(item) { if (item && !draft && enabled() && item.sid === session()) display(item); } };
};
