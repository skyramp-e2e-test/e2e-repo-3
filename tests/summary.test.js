'use strict';

// GET /api/summary when the items app cannot be reached. Runs the label service in-process with an
// items URL nothing listens on, so the shared running app is not stopped.
const test = require('node:test');
const assert = require('node:assert');
const { createApp } = require('../src/app');

test('GET /api/summary answers 502 when the items app is unreachable', async () => {
  const server = createApp({ itemsUrl: 'http://127.0.0.1:1/api/items' }).listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  try {
    const { port } = server.address();
    const res = await fetch(`http://127.0.0.1:${port}/api/summary`);
    assert.strictEqual(res.status, 502);
    assert.deepStrictEqual(await res.json(), { error: 'items service unavailable' });
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
