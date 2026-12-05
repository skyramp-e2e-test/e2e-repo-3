'use strict';

// Runs against the running label service: node --test test/
const test = require('node:test');
const assert = require('node:assert/strict');

const LABELS_URL = process.env.SKYRAMP_TEST_SERVICE_URL_LABELS || 'http://localhost:3100';

function authHeaders() {
  return process.env.SKYRAMP_TEST_TOKEN ? { Authorization: `Bearer ${process.env.SKYRAMP_TEST_TOKEN}` } : {};
}

async function getJson(url) {
  const res = await fetch(url, { headers: authHeaders() });
  return { status: res.status, body: await res.json() };
}

test('GET /health returns {status: ok}', async () => {
  const { status, body } = await getJson(`${LABELS_URL}/health`);
  assert.equal(status, 200);
  assert.deepEqual(body, { status: 'ok' });
});
