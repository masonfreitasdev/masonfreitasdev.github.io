'use strict';

const path = require('node:path');
const pm2 = require('pm2');

const APPS_ROOT = path.resolve(process.env.BOT_APPS_ROOT || path.join(__dirname, '..', 'apps'));
const SAFE_ID = /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,47}$/;

function connect() {
  return new Promise((resolve, reject) => {
    pm2.connect(error => error ? reject(error) : resolve());
  });
}
function disconnect() {
  try { pm2.disconnect(); } catch {}
}
function call(method, args) {
  return new Promise((resolve, reject) => {
    pm2[method](...args, (error, result) => error ? reject(error) : resolve(result));
  });
}
function resolveApp(id, entryFile = 'index.js') {
  if (typeof id !== 'string' || !SAFE_ID.test(id)) throw new Error('Invalid project ID.');
  if (typeof entryFile !== 'string' || path.isAbsolute(entryFile)) throw new Error('Entry file must be a relative path.');
  const appDir = path.resolve(APPS_ROOT, id);
  const script = path.resolve(appDir, entryFile);
  if (appDir !== APPS_ROOT && !appDir.startsWith(APPS_ROOT + path.sep)) throw new Error('Invalid project directory.');
  if (script !== appDir && !script.startsWith(appDir + path.sep)) throw new Error('Entry file escapes the project directory.');
  return { appDir, script, name: 'shorehost-' + id };
}

// These methods are for a trusted, isolated runner host. Do not expose them
// directly to unauthenticated users or run untrusted customer code as the API user.
async function startBot({ id, entryFile = 'index.js', env = {} }) {
  const app = resolveApp(id, entryFile);
  if (!env || typeof env !== 'object' || Array.isArray(env)) throw new Error('Environment must be an object.');
  const safeEnv = {};
  for (const [key, value] of Object.entries(env)) {
    if (!/^[A-Z_][A-Z0-9_]{0,63}$/.test(key) || typeof value !== 'string') throw new Error('Invalid environment variable.');
    safeEnv[key] = value;
  }
  await connect();
  try {
    await call('start', [{
      name: app.name,
      script: app.script,
      cwd: app.appDir,
      interpreter: 'node',
      autorestart: true,
      min_uptime: '10s',
      max_restarts: 5,
      restart_delay: 3000,
      exp_backoff_restart_delay: 100,
      max_memory_restart: '256M',
      time: true,
      env: { ...safeEnv, NODE_ENV: 'production' }
    }]);
    return { id, name: app.name, status: 'starting', autoRestart: true, maxRestarts: 5 };
  } finally { disconnect(); }
}

async function restartBot(id) {
  const app = resolveApp(id);
  await connect();
  try { await call('restart', [app.name]); return { id, status: 'restarting' }; }
  finally { disconnect(); }
}

async function stopBot(id) {
  const app = resolveApp(id);
  await connect();
  try { await call('stop', [app.name]); return { id, status: 'stopped' }; }
  finally { disconnect(); }
}

async function getBotStatus(id) {
  const app = resolveApp(id);
  await connect();
  try {
    const list = await call('describe', [app.name]);
    const item = Array.isArray(list) ? list[0] : null;
    if (!item) return { id, status: 'not-found' };
    return {
      id,
      status: item.pm2_env?.status || 'unknown',
      restartCount: item.pm2_env?.restart_time ?? 0,
      uptime: item.pm2_env?.pm_uptime ?? null
    };
  } finally { disconnect(); }
}

module.exports = { startBot, restartBot, stopBot, getBotStatus };
