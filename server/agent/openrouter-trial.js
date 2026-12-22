'use strict';

const { getDb } = require('../store/sessionStore');
const key = process.env.ORIKITE_OPENROUTER_API_KEY?.trim();
delete process.env.ORIKITE_OPENROUTER_API_KEY;
const base = 'https://openrouter.ai/api/v1';
const endpoint = base + '/chat/completions';
const model = 'recursive/flint-v1.1:free';

// The practice helper never uses a personal key or draws from the Qwen budgets.
// Keep shared provider limits across restarts, without an individual allowance.
async function answer(messages, signal) {
  if (!key || !messages.every(m => typeof m.content === 'string')) return;
  const db = getDb();
  db.exec('CREATE TABLE IF NOT EXISTS helper_calls (started INTEGER NOT NULL)');
  const allowed = db.transaction(() => {
    const now = Date.now();
    db.prepare('DELETE FROM helper_calls WHERE started<?').run(now - now%86400000 - 60000);
    const count = db.prepare('SELECT count(*) n FROM helper_calls WHERE started>=?');
    if (count.get(now - 60000).n >= 20 || count.get(now - now%86400000).n >= 1000) return false;
    db.prepare('INSERT INTO helper_calls VALUES (?)').run(now);
    return true;
  }).immediate();
  if (!allowed) return;
  const response = await fetch(endpoint, {
    method:'POST', redirect:'error', signal:signal ? AbortSignal.any([signal, AbortSignal.timeout(20000)]) : AbortSignal.timeout(20000),
    headers:{ 'Content-Type':'application/json', Authorization:'Bearer ' + key },
    body:JSON.stringify({ model, messages, max_tokens:420, temperature:0.35,
      provider:{ data_collection:'deny', max_price:{ prompt:0, completion:0, request:0 } },
      reasoning:{ effort:'low', exclude:true } }),
  });
  if (!response.ok) {
    await response.body?.cancel();
    return;
  }
  return (await response.json()).choices?.[0]?.message?.content;
}

module.exports = { answer };
