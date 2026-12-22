// The server supplies a bounded page with increasing IDs. Older rows stay in this origin.
window.EduDeviceHistory = async function (server, sessionId, page, before = null) {
  const incoming = page?.messages || [];
  if (!page?.generation || !window.indexedDB) return incoming;
  const key = JSON.stringify([server, sessionId]);
  return new Promise((resolve) => {
    const open = indexedDB.open('edupilot-device-history', 1);
    open.onupgradeneeded = () => open.result.createObjectStore('threads');
    open.onerror = open.onblocked = () => resolve(incoming);
    open.onsuccess = () => {
      const db = open.result;
      const tx = db.transaction('threads', 'readwrite');
      const threads = tx.objectStore('threads');
      const read = threads.get(key);
      let messages = incoming;
      read.onsuccess = () => {
        const saved = read.result;
        const prior = saved?.generation === page.generation ? saved.messages : [];
        // Rewind replaces the overlapping tail. A course reset changes the generation.
        const cutoff = before ?? incoming[0]?.id;
        messages = prior.filter(m => m.id < cutoff).concat(incoming);
        threads.put({ generation: page.generation, messages }, key);
      };
      tx.oncomplete = () => { db.close(); resolve(messages); };
      tx.onabort = () => { db.close(); resolve(incoming); };
    };
  });
};

// Keep conversation actions separate from the button that opens the thread.
window.EduChatRow = function (button, archived, en, onAction) {
  const row = document.createElement('div');
  row.className = 'thread-row';
  const actions = document.createElement('div');
  actions.className = 'thread-actions';
  const icons = {
    archive:'M3 4h18v4H3z M5 8v12h14V8 M10 12h4',
    restore:'M4 10a8 8 0 1 1 1 7 M4 4v6h6',
    delete:'M4 6h16 M9 6V3h6v3 M6 6l1 15h10l1-15 M10 10v7 M14 10v7',
  };
  for (const action of [archived ? 'restore' : 'archive', 'delete']) {
    const control = document.createElement('button');
    control.type = 'button';
    control.dataset.chatAction = action;
    const label = (en ? { archive:'Archive', restore:'Restore', delete:'Delete' }
      : { archive:'归档', restore:'恢复', delete:'删除' })[action];
    control.title = label;
    control.setAttribute('aria-label', label + ' · ' + button.title);
    control.innerHTML = `<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[action]}"/></svg>`;
    control.onclick = async () => {
      if (action === 'delete') {
        const dialog = document.createElement('dialog');
        dialog.className = 'learner-dialog';
        dialog.setAttribute('aria-labelledby', 'deleteChatTitle');
        dialog.innerHTML = `<form method="dialog"><h2 id="deleteChatTitle">${en ? 'Delete chat?' : '删除这条对话？'}</h2>
          <p class="thread-name"></p><p>${en ? 'This cannot be undone. Other chats and course progress will stay.' : '删除后无法恢复。其他对话、分支和课程进度都会保留。'}</p>
          <footer><button autofocus value="cancel">${en ? 'Cancel' : '取消'}</button>
          <button class="danger" value="delete">${en ? 'Delete' : '确认删除'}</button></footer></form>`;
        dialog.querySelector('.thread-name').textContent = button.title;
        document.body.append(dialog);
        dialog.showModal();
        await new Promise(resolve => dialog.onclose = resolve);
        dialog.remove();
        if (dialog.returnValue !== 'delete' || !row.isConnected) return;
      }
      if (row.inert) return;
      row.inert = true;
      try { await onAction(action); } finally { row.inert = false; }
    };
    actions.append(control);
  }
  if (archived) {
    const label = document.createElement('div');
    label.className = 'thread-label';
    label.textContent = button.title;
    row.append(label);
  } else row.append(button);
  row.append(actions);
  return row;
};
