'use strict';
process.env.PORT = '0';
process.env.RELEASE_ID = 'test-release';
const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { once } = require('node:events');
const server = require('../server.js');
let base;

before(async () => {
  if (!server.listening) await once(server, 'listening');
  base = `http://localhost:${server.address().port}`;
});
after(() => server.close());

test('/health reports ready and the running release', async () => {
  const res = await fetch(`${base}/health`);
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { status: 'ok', release: 'test-release' });
});

test('unknown paths return 404', async () => {
  assert.strictEqual((await fetch(`${base}/nope`)).status, 404);
});
