require('./offline.cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { callCore } = require('../server/harness/python-core');
const { withRun } = require('../server/harness/runtime');
const { searchHybrid } = require('../server/kb/search');
const { expandQuery, fuseByChunk } = require('../server/kb/query');
const { sourceContains } = require('../server/agent/grounding');
const memory = require('../server/store/memoryStore');
const { metrics, report } = require('./benchmark.cjs');

test('Harness / the verifier can record a grade but the agent cannot', () => {
  const grade = actor => callCore('authorize', { actor, action: 'record_grade' });
  assert.equal(grade('verifier').ok, true);
  assert.equal(grade('agent').code, 'actor_forbidden');
});

test('Harness / a student submission cannot grade a stale task', () => {
  const result = callCore('authorize', { actor: 'student', action: 'submit', taskVersion: 2, currentTaskVersion: 3 });
  assert.equal(result.code, 'stale_task');
});

test('Harness / a hint changes whether a verified pass counts as independent', () => {
  const task = { purpose: 'transfer', wasUnseen: true, validation: { ok: true }, attemptNumber: 1,
    verified: true, passed: 4, total: 4, assistance: { state: 'known_none' } };
  assert.equal(callCore('eligibility', task).independent, true);
  task.assistance.hintsUsed = 1;
  const assisted = callCore('eligibility', task);
  assert.equal(assisted.independent, false);
  assert.deepEqual(assisted.reasons, ['system_assistance']);
});

test('Harness / an outstanding reservation counts against the next model call', () => {
  const request = { now: 1, kind: 'model', reserveTokens: 6,
    budget: { deadline: 2, maxModelCalls: 2, maxEstimatedTokens: 10, tokensUsed: 4 } };
  const { budget } = callCore('reserve_budget', request);
  assert.equal(budget.tokensReserved, 6);
  assert.equal(callCore('reserve_budget', { ...request, budget, reserveTokens: 1 }).code, 'budget_exhausted');
});

test('Harness / replay returns the original result and rejects changed input', async () => {
  const req = { sessionId: 'demo@loops', triggerId: 'hint-1', input: { step: 1 } };
  const first = await withRun(req, () => ({ hint: 'Trace i' }));
  const replay = await withRun(req, assert.fail);
  assert.equal(replay.hint, first.hint);
  assert.equal(replay.harness.replayed, true);
  await assert.rejects(withRun({ ...req, input: { step: 2 } }, assert.fail), { code: 'request_conflict' });
});

test('RAG / a failed rewrite keeps the original query', async () => {
  const llm = { callApi: async () => { throw Error('offline'); } };
  const result = await expandQuery('range step', { enabled: true, llm });
  assert.deepEqual(result.queries, ['range step']);
});

test('RAG / reciprocal rank fusion promotes the shared passage', () => {
  const [a, b, c] = ['a', 'b', 'c'].map(chunkId => ({ chunkId }));
  const index = new Map([a, b, c].map(chunk => [chunk.chunkId, chunk]));
  assert.deepEqual(fuseByChunk([[a, b], [c, b]], index, 2), [b, a]);
});

test('RAG / lexical fallback respects the requested lesson', async () => {
  const hits = await searchHybrid('break continue', { kpId: 'kp4' });
  assert.equal(hits[0].chunkId, 'chunk-20');
  assert.ok(hits.every(hit => hit.kpId === 'kp4' && hit.engine === 'bm25'));
});

test('RAG / excerpts cannot drop negation or clip a decimal', () => {
  assert.equal(sourceContains('Do not skip step 4', 'skip step 4'), false);
  assert.equal(sourceContains('score = 12.5', 'score = 12'), false);
  assert.equal(sourceContains('score = 12.5', 'score=12.5'), true);
});

test('Memory / appending a duplicate does not evict another core note', () => {
  for (const text of ['draw', 'trace', 'draw']) memory.appendCore('demo', 'student', text, { limit: 10 });
  assert.equal(memory.getCore('demo', 'student').value, 'draw\ntrace');
});

test('Memory / recall separates chats and learners even for identical terms', async () => {
  const sessions = ['one@data~a', 'one@data~b', 'two@data~a'];
  for (const id of sessions) assert.ok(memory.appendRecall(id, { role: 'user', content: 'histogram' }));
  const recall = async opts => (await memory.searchRecall('one', 'histogram', opts)).map(r => r.sessionId).sort();
  assert.deepEqual(await recall(), sessions.slice(0, 2));
  assert.deepEqual(await recall({ sessionId: sessions[1] }), [sessions[1]]);
});

test('Memory / explicit cross-course recall preserves provenance and user isolation', async () => {
  const fact = { type: 'fact', text: 'Sketch a parabola' };
  await memory.ingestArchival('atlas@math~a', [fact, fact]);
  assert.deepEqual(await memory.searchArchival('atlas@art', 'parabola'), []);
  const opts = { includeOtherCourses: true };
  const matches = await memory.searchArchival('atlas@art', 'parabola', opts);
  assert.deepEqual(matches.map(m => m.sourceSessionId), ['atlas@math~a']);
  assert.deepEqual(await memory.searchArchival('other@art', 'parabola', opts), []);
});

test('Memory / an invalid conflict decision keeps the old fact until a verified update', async () => {
  const id = 'maple@stats';
  const save = (minutes, response) => memory.ingestArchival(id, [{ text: 'Study minutes ' + minutes }],
    { llm: { callApi: async () => response } });
  await save(15);
  assert.equal((await save(25, 'invalid')).deferred, 1);
  assert.deepEqual(memory.listArchival(id).map(m => m.text), ['Study minutes 15']);
  assert.equal((await save(25, '{"action":"UPDATE","targetIndex":1}')).updated, 1);
  assert.deepEqual(memory.listArchival(id).map(m => m.text), ['Study minutes 25']);
  assert.equal(memory.listArchival(id, true).find(m => m.text === 'Study minutes 15').status, 'superseded');
});

test('Evaluation / misses and results below rank three contribute zero', () => {
  assert.deepEqual(metrics([1, 2, 3, 4, 0]), [1, 3, '0.3667']);
});

test('Evaluation / every published rank and aggregate matches a fresh run', () => {
  const page = readFileSync(require.resolve('./BENCHMARK.md'), 'utf8').replaceAll('\r\n', '\n');
  assert.equal(page.split('<!-- results -->')[1].trim(), report());
});
