'use strict';

// Label service against its running instance: health and the labels list.
const test = require('node:test');
const assert = require('node:assert/strict');

const LABELS_URL = process.env.SKYRAMP_TEST_SERVICE_URL_LABELS || 'http://localhost:3100';

async function getJson(url) {
  const res = await fetch(url);
  return { status: res.status, body: await res.json() };
}

test('GET /health and GET /api/labels answer', async () => {
  const health = await getJson(`${LABELS_URL}/health`);
  assert.equal(health.status, 200);
  assert.deepEqual(health.body, { status: 'ok' });
  const labels = await getJson(`${LABELS_URL}/api/labels`);
  assert.equal(labels.status, 200);
  assert.ok(Array.isArray(labels.body));
});
