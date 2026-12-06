import assert from "node:assert/strict";
import { once } from "node:events";
import { after, before, test } from "node:test";

import { createAppServer } from "../railway/server.mjs";

let baseUrl;
let server;

before(async () => {
  server = createAppServer();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  server.close();
  await once(server, "close");
});

test("reports health without exposing runtime details", async () => {
  const response = await fetch(`${baseUrl}/healthz`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    status: "ok",
    service: "recursion-helpdesk",
  });
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
});

test("serves the built SPA for a page route", async () => {
  const response = await fetch(`${baseUrl}/customer/tickets`, {
    headers: { Accept: "text/html" },
  });
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /^text\/html/);
  assert.match(await response.text(), /<div id="root"><\/div>/);
});

test("serves the hashed JavaScript referenced by the built HTML", async () => {
  const pageResponse = await fetch(`${baseUrl}/`);
  const html = await pageResponse.text();
  const assetPath = html.match(/<script[^>]+src="([^"]+\.js)"/)?.[1];
  assert.ok(assetPath, "built HTML should reference a JavaScript asset");

  const assetResponse = await fetch(`${baseUrl}${assetPath}`);
  assert.equal(assetResponse.status, 200);
  assert.match(assetResponse.headers.get("content-type"), /^text\/javascript/);
  assert.ok((await assetResponse.text()).length > 1000);
});

test("does not turn missing asset requests into HTML", async () => {
  const response = await fetch(`${baseUrl}/assets/missing.js`, {
    headers: { Accept: "*/*" },
  });
  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: "not_found" });
});

test("rejects write methods", async () => {
  const response = await fetch(`${baseUrl}/`, { method: "POST" });
  assert.equal(response.status, 405);
});
