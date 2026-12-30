// Set before the application loads its environment or opens SQLite.
const fs = require('node:fs');
const path = require('node:path');
const dir = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'orikite-'));
process.on('exit', () => fs.rmSync(dir, { recursive: true, force: true }));
Object.assign(process.env, {
  EDUOWL_ENV_FILE: path.join(dir, '.env'), EDUOWL_COURSES_DIR: dir, EDUOWL_DB: ':memory:',
  HOST: '127.0.0.1', EDUPILOT_EMBEDDED: '1', LLM_MODE: 'mock', LLM_API_KEY: '',
  EMBED_PROVIDER: 'dashscope', DASHSCOPE_API_KEY: '',
});
