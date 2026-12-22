// Private account controls shared by the desktop and mobile shells.
window.renderLearningProfile = function (data, en, save) {
  const rank = document.getElementById('accountRankBadge');
  const status = document.getElementById('studyStatus');
  const xp = data?.learningPoints;
  rank.hidden = status.hidden = !xp;
  clearTimeout(status.expiry);
  if (!xp) {
    status.textContent = status.title = '';
    rank.textContent = '';
    rank.onclick = status.onclick = null;
    return;
  }
  const t = (zh, english) => en ? english : zh;
  const moods = {
    focus: t('专注中', 'Focusing'), review: t('复习中', 'Reviewing'),
    practice: t('刷题中', 'Practicing'), reading: t('阅读中', 'Reading'), break: t('休息中', 'On a break'),
  };
  function open(title, content) {
    const box = document.createElement('dialog');
    box.className = 'learner-dialog';
    box.setAttribute('aria-label', title);
    box.innerHTML = `<h2>${title}</h2>${content}`;
    box.onclose = () => box.remove();
    if (box.querySelector('.level-summary')) {
      box.classList.add('level-dialog');
      box.setAttribute('closedby', 'any');
    }
    box.querySelector('.dismiss').onclick = () => box.close();
    document.body.append(box);
    box.showModal();
    return box;
  }
  const { level, points, answered, mastered } = xp;
  const remaining = level * 100 - points;
  const meter = `<progress max="100" value="${points % 100}" aria-label="${t('本级进度', 'Level progress')}"></progress>`;
  const total = `${points} ${t('积分', 'XP')}`;
  const progressText = rank.closest('#accountPopover') ? `${points % 100} / 100 ${t('积分','XP')}` : total;
  const next = t(`还差 ${remaining} 分升至 Lv.${level+1}`, `${remaining} XP to Lv.${level+1}`);
  rank.setAttribute('aria-label', `${t('学习等级','Learning level')} Lv.${level}, ${total}, ${next}`);
  rank.setAttribute('aria-haspopup', 'dialog');
  rank.innerHTML = `<span class="rank-line"><strong>Lv.${level}</strong><span>${progressText}</span></span>${meter}`;
  rank.onclick = () => open(t('学习等级', 'Learning level'), `
    <button class="dismiss level-close" aria-label="${t('关闭','Close')}"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg></button>
    <div class="level-summary">
      <div><strong>Lv.${level}</strong><span>${t('累计','Total')} ${total}</span></div>
      ${meter}
      <div><span>${next}</span><span>${points % 100} / 100</span></div>
    </div>
    <h3>${t('积分来源', 'How you earned XP')}</h3>
    <div class="xp-row"><div>${t('首次有效作答', 'First graded answer')}<small>${t('每个知识点首次判分', 'Once per topic')} +5</small></div>
      <div>${answered * 5} ${t('分','XP')}<small>${t(`${answered} 个知识点`, `${answered} topic${answered === 1 ? '' : 's'}`)}</small></div></div>
    <div class="xp-row"><div>${t('首次掌握', 'First mastery')}<small>${t('首次复习测验全对', 'First perfect review')} +15</small></div>
      <div>${mastered * 15} ${t('分','XP')}<small>${t(`${mastered} 个知识点`, `${mastered} topic${mastered === 1 ? '' : 's'}`)}</small></div></div>
    <p class="level-note">${t('每 100 分升一级。阅读、聊天和重复刷题不加分。积分与 AI 额度独立。','Every 100 XP adds a level. Reading, chatting and repeat attempts earn no XP. AI credits are separate.')}</p>`);
  function refresh() {
    const current = data.studyStatus;
    const active = current?.expiresAt > Date.now();
    status.textContent = active ? [moods[current.mood], current.note].filter(Boolean).join(' · ') : t('＋ 设置学习状态', '+ Set study status');
    status.title = status.textContent;
    if (active) status.expiry = setTimeout(refresh, current.expiresAt - Date.now() + 1);
  }
  refresh();
  status.onclick = () => {
    const current = data.studyStatus?.expiresAt > Date.now() ? data.studyStatus : null;
    const box = open(t('学习状态', 'Study status'), `
      <div class="study-moods">${Object.entries(moods).map(([id,label]) => `<button data-mood="${id}">${label}</button>`).join('')}</div>
      <input type="text" maxlength="60" aria-label="${t('一句话', 'Note')}" placeholder="${t('写一句话（选填）', 'Add a note (optional)')}">
      <p>${t('仅自己可见，保存后 24 小时自动消失。', 'Only you can see this. It expires 24 hours after saving.')}</p>
      <p role="alert"></p>
      <footer>${current ? `<button class="clear">${t('清除', 'Clear')}</button>` : ''}
      <button class="dismiss">${t('取消', 'Cancel')}</button><button class="primary">${t('保存', 'Save')}</button></footer>`);
    const buttons = box.querySelectorAll('[data-mood]');
    const input = box.querySelector('input');
    input.value = current?.note || '';
    let mood = current?.mood || 'focus';
    function pick(id) {
      mood = id;
      for (const button of buttons) button.setAttribute('aria-pressed', button.dataset.mood === id);
    }
    for (const button of buttons) button.onclick = () => pick(button.dataset.mood);
    pick(mood);
    async function submit(value) {
      box.inert = true;
      try {
        data.studyStatus = await save(value);
        if (status.onclick === edit) {
          clearTimeout(status.expiry);
          refresh();
        }
        box.close();
      } catch {
        box.querySelector('[role=alert]').textContent = t('保存失败，请重试。','Could not save. Try again.');
      } finally { box.inert = false; }
    }
    const edit = status.onclick;
    if (current) box.querySelector('.clear').onclick = () => submit(null);
    box.querySelector('.primary').onclick = () => submit({ mood, note:input.value });
  };
};
