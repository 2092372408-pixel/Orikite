// IndexedDB holds the account-bound, encrypted device envelope only.
// Cloud keys and the server encryption secret are never delivered to clients.
window.EduKeys = (() => {
  const route = '/api/account/model-key';
  let account, refreshPromise;
  const channel = typeof BroadcastChannel === 'function' ? new BroadcastChannel('edupilot-key-status') : null;

  async function storage(id, value) {
    const db = await new Promise((resolve, reject) => {
      const req = indexedDB.open('edupilot-private-models', 1);
      req.onupgradeneeded = () => req.result.createObjectStore('accounts');
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    try {
      return await new Promise((resolve, reject) => {
        const tx = db.transaction('accounts', value === undefined ? 'readonly' : 'readwrite');
        const store = tx.objectStore('accounts');
        const req = value === undefined ? store.get(id) : value ? store.put(value, id) : store.delete(id);
        tx.oncomplete = () => resolve(req.result);
        tx.onabort = () => reject(tx.error);
      });
    } finally { db.close(); }
  }

  function apply(owner, cloud) {
    if (account !== owner) return;
    const deviceProvider = owner.token?.split('.')[0] || '';
    const deviceModel = owner.token?.includes('~') ? owner.token.split('~')[0].slice(deviceProvider.length + 1)
      : cloud.choices.find(p => p.id === deviceProvider)?.model;
    owner.cloud = cloud;
    const trialActive = owner.trial;
    const trial = cloud.trial || (trialActive ? {paused:true, credits:0, creditsTotal:1000} : null);
    owner.auth.personalModel = { ...cloud, trial, trialActive, reselect:owner.reselect, cloudProvider: cloud.provider, deviceProvider, deviceModel,
      cloudModel: cloud.model, model: trialActive ? trial.model : deviceModel || cloud.model,
      deviceAvailable: owner.deviceAvailable, provider: deviceProvider || cloud.provider };
  }

  async function bind(auth, origin, request, onChange) {
    account = null;
    refreshPromise = null;
    if (!auth?.personalModel || !auth.user?.uid || !auth.currentSessionId) return;
    if (!origin.startsWith('https://') && !/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(origin)) return;
    const id = JSON.stringify([origin, auth.user.uid]);
    const choice = localStorage.getItem('orikite:chat-source:'+id);
    const owner = account = { auth, origin, request, id, onChange, deviceAvailable:true, trial:choice==='qwen',
      reselect:choice==='openrouter' || (!choice && localStorage.getItem('orikite:qwen:'+id)==='1') };
    try { owner.token = await storage(id); } catch { owner.deviceAvailable = false; }
    apply(owner, auth.personalModel);
  }

  function headers(path, origin) {
    if (!account || origin !== account.origin || !['/api/chat', '/api/chat/stream', '/api/chat/side-ask',
      '/api/practice/assistant', '/api/account/lesson-convert', '/api/health', '/api/web/config', route].includes(path)) return {};
    const extra = { 'X-EduPilot-Uid': account.auth.user.uid };
    if (path === route || path === '/api/chat/side-ask' || path === '/api/practice/assistant' || path === '/api/account/lesson-convert') return extra;
    if (account.trial || account.reselect)
      extra['X-EduPilot-Model'] = account.reselect ? 'trial-openrouter' : 'trial-qwen';
    else Object.assign(extra, personalHeaders(origin));
    return extra;
  }

  function personalHeaders(origin) {
    if (!account || origin !== account.origin) return {};
    return account.token ? { 'X-EduPilot-Model':account.token }
      : { 'X-EduPilot-Model-Version':String(account.auth.personalModel.version) };
  }

  async function refresh() {
    if (!account) return;
    if (refreshPromise) return refreshPromise;
    const owner = account;
    const before = owner.auth.personalModel;
    refreshPromise = (async () => {
      const result = await owner.request();
      if (!result?.ok || account !== owner || owner.auth.personalModel !== before) return;
      const token = owner.deviceAvailable ? await storage(owner.id) : null;
      if (account !== owner || owner.auth.personalModel !== before) return;
      if (token === owner.token && before.version === result.personalModel.version && JSON.stringify(before.trial) === JSON.stringify(result.personalModel.trial)) return;
      owner.token = token;
      apply(owner, result.personalModel);
      await owner.onChange();
    })().catch(() => {}).finally(() => { if (account === owner) refreshPromise = null; });
    return refreshPromise;
  }

  async function configure(data) {
    const owner = account;
    if (!owner) return { error: 'storage_unavailable' };
    const headers = (data.move || (data.reuse && data.scope === 'device')) && owner.token ? { 'X-EduPilot-Model': owner.token } : {};
    const result = await owner.request({ ...data, uid: owner.auth.user.uid, sid: owner.auth.currentSessionId }, headers);
    if (owner !== account) return { error: 'session_changed' };
    if (!result?.ok) {
      if (result?.error === 'key_changed') await refresh();
      return result;
    }
    if (data.scope === 'device' || (data.move && owner.token)) {
      const token = result.deviceToken || null;
      if (data.scope === 'device' && !data.remove && !token) return { error: 'storage_unavailable' };
      try { await storage(owner.id, token); } catch { return { error: 'storage_unavailable' }; }
      owner.token = token;
    }
    if (owner !== account) return { error: 'session_changed' };
    apply(owner, result.personalModel);
    channel?.postMessage('changed');
    await owner.onChange();
    return { ok: true };
  }

  window.addEventListener('focus', refresh);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
  if (channel) channel.onmessage = refresh;
  async function useTrial(value) {
    if (!account || (value && !account.cloud.trial)) return;
    account.trial = value;
    account.reselect = false;
    localStorage.setItem('orikite:chat-source:'+account.id,value ? 'qwen' : 'personal');
    apply(account, account.cloud);
    await account.onChange();
  }
  const personalModel = () => account?.auth.personalModel.deviceModel || account?.cloud.model;
  return { bind, headers, personalHeaders, refresh, configure, useTrial, personalModel };
})();