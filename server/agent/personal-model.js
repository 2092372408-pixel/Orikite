'use strict';

const crypto = require('node:crypto');
const { AsyncLocalStorage } = require('node:async_hooks');
const trial = require('./qwen-trial');
const users = require('../store/userStore');
const request = new AsyncLocalStorage();
const pending = new Map();
const unavailable = { LLM_API_KEY: '', LLM_BASE_URL: '', LLM_MODEL: '', LLM_PROVIDER: '', LLM_MODE: '' };
const choices = {
  deepseek: ['deepseek-flash', 'deepseek-v4-pro'],
  dashscope: ['qwen-plus', 'qwen3.7-plus', 'qwen3.8-flash', 'qwen4-max'],
  openai: ['gpt-6-luna', 'gpt-6.2-sol', 'gpt-6.3-astra', 'gpt-5-mini', 'gpt-4.1-mini'],
  gemini: ['gemini-4-neon', 'gemini-4-carbon', 'gemini-3.1-flash-lite'],
  anthropic: ['claude-haiku-5-5', 'claude-sonnet-5-5', 'claude-opus-5-5'],
  moonshot: ['kimi-k3', 'kimi-k3.1-pro'],
  zhipu: ['glm-5.3-flash', 'glm-5.4', 'glm-5.3', 'glm-5.2', 'glm-4.7'],
};
// Envelopes written before model selection used the original provider default.
const legacyDefault = id => ({ deepseek: 'deepseek-v4-flash', openai: 'gpt-4.1-mini',
  gemini: 'gemini-3.1-flash-lite', zhipu: 'glm-4.7' })[id] || choices[id]?.[0];
const validModel = model => typeof model === 'string' && !model.includes('://') && /^[A-Za-z0-9][A-Za-z0-9._:/-]{0,95}$/.test(model);

// Never let a missing personal preset fall back to a site-wide endpoint.
function preset(id) {
  const p = require('./llmconfig').providerOf(id);
  if (p.id !== id || !p.baseUrl.startsWith('https://') ||
      require('./modelCapabilities').providerKey(id, p.baseUrl) !== id) throw new Error('Invalid personal model preset');
  return p;
}
const required = () => process.env.EDUPILOT_PERSONAL_AI_ONLY === '1' || process.env.EDUOWL_SOCIAL_ONLY === '1';
const keyFile = process.env.EDUPILOT_VAULT_KEY_FILE;
const key = keyFile ? require('node:fs').readFileSync(keyFile, 'utf8').trim() : process.env.EDUPILOT_VAULT_KEY || '';
delete process.env.EDUPILOT_VAULT_KEY;
const ready = /^[a-f0-9]{64}$/i.test(key);
if (keyFile && !ready) throw new Error('Invalid personal model encryption key');
const changed = { ok: false, error: 'session_changed' };
const conflict = { ok: false, error: 'key_changed' };

function eligible(auth) {
  return !!(auth?.enabled && auth.role === 'learner' && auth.user?.uid && auth.sessionId
    && ['cookie', 'bearer-session'].includes(auth.via));
}

function remove(uid, sid, exceptSid) {
  for (const [id, job] of pending) {
    if (job.uid === uid && (sid ? sid === id : id !== exceptSid)) pending.delete(id);
  }
}

function validSession(auth) {
  const session = users.getUserSession(auth.sessionId);
  return session?.uid === auth.user.uid && !session.revokedAt && session.expiresAt > Date.now();
}

// A local envelope never enters the database. Its account and purpose are
// authenticated so another user cannot use it with their own account.
function secret(uid, scope) {
  return crypto.hkdfSync('sha256', Buffer.from(key, 'hex'), Buffer.from(uid), 'edupilot:v1:' + scope, 32);
}

function seal(uid, scope, provider, model, apiKey, version) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', secret(uid, scope), iv);
  cipher.setAAD(Buffer.from(JSON.stringify([uid, scope, provider, version, model])));
  const data = Buffer.concat([cipher.update(apiKey, 'utf8'), cipher.final()]);
  return model + '~' + Buffer.concat([iv, cipher.getAuthTag(), data]).toString('base64url');
}

function open(uid, scope, provider, envelope, version) {
  if (!ready || !Object.hasOwn(choices, provider)) return null;
  // Old envelopes used the original preset and had no model in their authenticated data.
  const aad = [uid, scope, provider, version];
  const split = envelope.indexOf('~');
  const model = split < 0 ? legacyDefault(provider) : envelope.slice(0, split);
  envelope = envelope.slice(split + 1);
  if (!validModel(model) || !/^[A-Za-z0-9_-]{48,750}$/.test(envelope)) return null;
  if (split >= 0) aad.push(model);
  try {
    const data = Buffer.from(envelope, 'base64url');
    const decipher = crypto.createDecipheriv('aes-256-gcm', secret(uid, scope), data.subarray(0, 12));
    decipher.setAAD(Buffer.from(JSON.stringify(aad)));
    decipher.setAuthTag(data.subarray(12, 28));
    const apiKey = Buffer.concat([decipher.update(data.subarray(28)), decipher.final()]).toString('utf8');
    return { provider, model, apiKey };
  } catch { return null; }
}

function localKey(uid, token) {
  if (!token || token.length > 850) return null;
  const dot = token.indexOf('.');
  return open(uid, 'device', token.slice(0, dot), token.slice(dot + 1), 0);
}

function cloudKey(uid, cloud) {
  return open(uid, 'cloud', cloud.provider, cloud.envelope, cloud.version);
}

function status(auth) {
  if (!eligible(auth)) return null;
  const cloud = users.getModelKey(auth.user.uid);
  return { trial: trial.status(auth.user.uid), required: required(), available: ready, provider: cloud.provider, version: cloud.version,
    model: cloud.envelope.includes('~') ? cloud.envelope.split('~')[0] : legacyDefault(cloud.provider),
    choices: Object.entries(choices).map(([id, models]) => ({ id, model: models[0], models, docs: preset(id).docs })) };
}

function run(auth, fn, token, version, useModel = true, sending = false) {
  if (auth?.role !== 'learner') return fn();
  if (!useModel || !eligible(auth)) return required() ? request.run(() => unavailable, fn) : fn();
  const uid = auth.user.uid;
  if (token === 'trial-openrouter' && sending)
    throw Object.assign(new Error('体验服务已更换，请刷新并重新选择对话来源。'), {status:409, code:'trial_changed'});
  if (token === 'trial-qwen') {
    const balance = trial.status(uid);
    if (!balance || !validSession(auth) || (sending && (balance.paused || balance.credits <= 0))) {
      throw Object.assign(new Error('Qwen 体验额度暂不可用，请在模型设置中切换个人密钥。'), {status:429, code:'trial_unavailable'});
    }
    const config = { ...trial.config, trialUid:uid };
    return request.run(() => validSession(auth) ? config : unavailable, fn);
  }
  const cloud = token ? null : users.getModelKey(uid);
  if (cloud && !cloud.provider && !required()) return fn();
  if (cloud && (version !== undefined || (sending && cloud.provider)) && String(cloud.version) !== version) {
    throw Object.assign(new Error('API Key 已在其他设备变更，请刷新。'), { status: 409, code: 'key_changed' });
  }
  const selected = token ? localKey(uid, token) : cloud?.provider && cloudKey(uid, cloud);
  if (!selected?.apiKey) {
    if (sending && required()) throw Object.assign(new Error('请在 API 密钥管理中配置有效密钥。'), { status: 403, code: 'model_key_required' });
    return request.run(() => unavailable, fn);
  }
  const { provider, apiKey } = selected;
  const config = { LLM_PROVIDER: provider, LLM_BASE_URL: preset(provider).baseUrl,
    LLM_MODEL: selected.model, LLM_API_KEY: apiKey, LLM_MODE: 'api' };
  return request.run(() => validSession(auth) && (!cloud || users.getModelKey(uid).version === cloud.version)
    ? config : unavailable, fn);
}

async function configure(auth, body, token) {
  const { uid } = auth.user;
  const sid = auth.sessionId;
  if (body?.uid !== uid || body.sid !== sid || !validSession(auth)) return changed;
  const { scope, version } = body;
  if (!['device', 'cloud'].includes(scope)) return { ok: false, error: 'invalid_scope' };
  if (scope === 'cloud' && users.getModelKey(uid).version !== version) return conflict;
  if (body.remove === true) {
    pending.delete(sid);
    if (scope === 'cloud') users.saveModelKey(uid, '', '', version + 1);
    return { ok: true };
  }
  if (!ready) return { ok: false, error: 'storage_unavailable' };
  const source = body.move === true && scope === 'cloud' ? localKey(uid, token) : body;
  const { provider } = source || {};
  const model = source?.model ?? choices[provider]?.[0];
  if (!validModel(model)) return { ok: false, error: 'invalid_model' };
  let apiKey = source?.apiKey;
  if (source === body && body.reuse === true) {
    const saved = scope === 'device' ? localKey(uid, token) : cloudKey(uid, users.getModelKey(uid));
    if (!saved || saved.provider !== provider) return conflict;
    apiKey = saved.apiKey;
  }
  if (typeof provider !== 'string' || !Object.hasOwn(choices, provider)
      || typeof apiKey !== 'string' || !/^[A-Za-z0-9._~-]{12,512}$/.test(apiKey)) return { ok: false, error: 'invalid_key' };
  const llmConfig = require('./llmconfig');
  const baseUrl = preset(provider).baseUrl;
  if (source === body) {
    const job = { uid };
    pending.set(sid, job);
    const tested = await llmConfig.testConnection({ provider, baseUrl, model, apiKey }).catch(() => null);
    if (pending.get(sid) !== job) return changed;
    pending.delete(sid);
    if (!tested?.ok) return { ok: false, error: 'verification_failed' };
  }
  if (!validSession(auth)) return changed;
  if (scope === 'device') return { ok: true, deviceToken: provider + '.' + seal(uid, scope, provider, model, apiKey, 0) };
  if (users.getModelKey(uid).version !== version) return conflict;
  users.saveModelKey(uid, provider, seal(uid, scope, provider, model, apiKey, version + 1), version + 1);
  return { ok: true };
}

// Domain separation keeps the local lesson key independent from both API key stores.
function localCourseKey(auth) {
  if (!ready || !eligible(auth) || !validSession(auth)) return null;
  return Buffer.from(secret(auth.user.uid, 'local-course')).toString('base64');
}

module.exports = { eligible, run, status, configure, remove, localCourseKey, config: () => request.getStore()?.() };
