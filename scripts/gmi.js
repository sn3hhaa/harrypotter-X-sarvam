// Shared GMI Cloud helpers. Reads GMI_API_KEY from env or .env; never prints it.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const BASE = 'https://console.gmicloud.ai/api/v1/ie/requestqueue/apikey';

function apiKey() {
  if (process.env.GMI_API_KEY) return process.env.GMI_API_KEY.trim();
  const envFile = path.join(ROOT, '.env');
  if (fs.existsSync(envFile)) {
    const line = fs.readFileSync(envFile, 'utf8').split(/\r?\n/).find((l) => l.startsWith('GMI_API_KEY='));
    if (line) return line.slice('GMI_API_KEY='.length).trim();
  }
  throw new Error('GMI_API_KEY not found in environment or .env');
}

async function api(method, route, body) {
  const res = await fetch(BASE + route, {
    method,
    headers: { Authorization: `Bearer ${apiKey()}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${route} -> HTTP ${res.status}: ${text.slice(0, 500)}`);
  return text ? JSON.parse(text) : {};
}

module.exports = { ROOT, api };
