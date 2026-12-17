import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "../workers/site.js";

const email = "tester@example.com";
const password = "sample password";
const admin = { Authorization: "Bearer test-admin" };

function beta(t) {
  const rows = new Map();
  const sent = [];
  const pending = [];
  const env = {
    ADMIN_SECRET: "test-admin", SESSION_SECRET: "test-session", MAIL_FROM: "test@example.com", RESEND_API_KEY: "mock",
    STORE: {
      async get(key, type) {
        const value = rows.get(key) ?? null;
        return type === "json" ? JSON.parse(value) : value;
      },
      async put(key, value) { rows.set(key, value); },
      async delete(key) { rows.delete(key); },
      async list({ prefix }) {
        return { list_complete: true, keys: [...rows.keys()].filter(key => key.startsWith(prefix)).map(name => ({ name })) };
      },
    },
    ASSETS: { fetch: () => new Response("gallery") },
  };
  t.mock.method(globalThis, "fetch", async (url, init) => {
    assert.equal(url, "https://api.resend.com/emails");
    sent.push(JSON.parse(init.body));
    return new Response("{}", { status: 200 });
  });
  async function api(path, body, headers = {}) {
    const req = new Request("https://blokset.dev" + path, {
      method: body ? "POST" : "GET", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body),
    });
    const res = await worker.fetch(req, env, { waitUntil: task => pending.push(task) });
    await Promise.all(pending);
    return res;
  }
  async function invite() {
    const result = await (await api("/api/admin/invite", { email, expires: "2099-12-31" }, admin)).json();
    assert.equal(result.delivery, "sent");
    assert.ok(sent.at(-1).text.includes(result.inviteUrl));
    return new URL(result.inviteUrl).searchParams.get("invite");
  }
  async function activate() {
    const token = await invite();
    const res = await api("/api/invite/accept", { token, password });
    assert.equal(res.status, 200);
    return { Cookie: res.headers.get("set-cookie").split(";")[0] };
  }
  return { api, invite, activate, env, sent };
}

test("beta dates follow the invite; suspension closes existing access and restore requires login", async t => {
  const { api, activate } = beta(t);
  const user = await activate();
  const people = await (await api("/api/admin/people", undefined, admin)).json();
  assert.equal(people.people[0].expires, "2099-12-31");
  const access = action => api("/api/admin/access", { email, action }, admin);
  assert.equal((await api("/gallery", undefined, user)).status, 200);
  assert.equal((await access("suspend")).status, 200);
  assert.equal((await api("/gallery", undefined, user)).status, 302);
  assert.equal((await api("/api/login", { email, password })).status, 403);
  await access("restore");
  assert.equal((await api("/gallery", undefined, user)).status, 302);
  assert.equal((await api("/api/login", { email, password })).status, 200);
  assert.equal((await api("/api/admin/access", { email, action: "expiry", expires: "2099-02-30" }, admin)).status, 400);
  await api("/api/admin/access", { email, action: "expiry", expires: "" }, admin);
  t.mock.method(Date, "now", () => Date.parse("2100-01-02"));
  assert.equal((await api("/api/login", { email, password })).status, 200);
});

test("expired access blocks sign-in; cancelled invites do not activate", async t => {
  const { api, invite, activate } = beta(t);
  const token = await invite();
  await api("/api/admin/access", { email, action: "cancel" }, admin);
  assert.equal((await api("/api/invite/accept", { token, password })).status, 400);
  await activate();
  t.mock.method(Date, "now", () => Date.parse("2100-01-01"));
  assert.equal((await api("/api/login", { email, password })).status, 403);
});

test("reset requests have uniform replies; changing the password retires prior sessions and reset links", async t => {
  const { api, activate, sent } = beta(t);
  const old = await activate();
  for (const address of ["unknown@example.com", email, email]) {
    assert.deepEqual(await (await api("/api/password/request", { email: address })).json(), { ok: true });
  }
  assert.equal(sent.length, 2);
  const token = sent[1].text.split("#reset=")[1];
  const change = () => api("/api/password/reset", { token, password: "another example" });
  const result = await change();
  assert.equal(result.status, 200);
  assert.equal((await api("/gallery", undefined, { Cookie: result.headers.get("set-cookie").split(";")[0] })).status, 200);
  assert.equal((await api("/gallery", undefined, old)).status, 302);
  assert.equal((await change()).status, 400);
  assert.equal((await api("/api/login", { email, password })).status, 401);
});

test("manual fallback and provider errors preserve an invite link", async t => {
  const { api, env } = beta(t);
  const issue = async () => (await api("/api/admin/invite", { email }, admin)).json();
  globalThis.fetch.mock.mockImplementation(async () => new Response(null, { status: 503 }));
  const failed = await issue();
  assert.equal(failed.delivery, "failed");
  assert.ok(failed.inviteUrl);
  delete env.RESEND_API_KEY;
  assert.equal((await issue()).delivery, "manual");
  assert.equal((await api("/api/password/request", { email })).status, 503);
});

test("tester feedback is private, attributed by the Worker, and unavailable to suspended accounts", async t => {
  const { api, activate } = beta(t);
  const user = await activate();
  const note = { component: "ecommerce-01", message: "Check the type size", email: "other@example.com" };
  assert.equal((await api("/api/feedback", note)).status, 401);
  assert.equal((await api("/api/feedback", note, user)).status, 200);
  assert.equal((await api("/api/admin/feedback", undefined, user)).status, 401);
  const { feedback } = await (await api("/api/admin/feedback", undefined, admin)).json();
  assert.equal(feedback[0].email, email);
  assert.equal(feedback[0].message, note.message);
  await api("/api/admin/access", { action: "suspend", email }, admin);
  assert.equal((await api("/api/feedback", note, user)).status, 401);
});
