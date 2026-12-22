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
    box.querySelector('.dismiss').onclick = () => box.close();
    document.body.append(box);
    box.showModal();
    return box;
  }
  const { level, points, answered, mastered } = xp;
  const remaining = level * 100 - points;
  rank.textContent = `Lv.${level} · ${points} ${t('积分', 'XP')} ›`;
  rank.onclick = () => open(t('学习等级', 'Learning level'), `
    <div class="xp-row"><strong>Lv.${level}</strong>${t(`还差 ${remaining} 分升至`, `${remaining} XP to`)} Lv.${level+1}</div>
    <progress max="100" value="${points % 100}" aria-label="${t('本级进度', 'Level progress')}"></progress>
    <p>${t(`累计 ${points} 分，每 100 分升一级。`, `${points} XP earned. Every 100 XP adds a level.`)}</p>
    <div class="xp-row">${t('首次有效作答', 'First graded answer')}<b>${answered} × 5 = ${answered*5}</b></div>
    <div class="xp-row">${t('首次掌握', 'First mastery')}<b>${mastered} × 15 = ${mastered*15}</b></div>
    <p>${t('每个知识点首次提交并完成判分得 5 分，首次复习测验全对再得 15 分。学完并掌握 5 个知识点即可从 Lv.1 升到 Lv.2。', 'Earn 5 XP for the first graded attempt on each topic and 15 more for the first perfect review quiz. Master five topics to reach Lv.2.')}</p>
    <p>${t('阅读、聊天和重复刷题不计分。等级记录累计学习成果，与 AI 体验额度无关。', 'Reading, chats and repeats earn no XP. Your level tracks learning achievements separately from AI credits.')}</p>
    <footer><button class="dismiss">${t('知道了', 'Got it')}</button></footer>`);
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
