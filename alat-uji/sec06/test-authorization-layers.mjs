// Offline contract tests against the unmodified Worker fetch interface.
import assert from "node:assert/strict";
import { F, loadArtifact } from "../mcfitur34/lib.mjs";

const artifact = await loadArtifact();
const owner = F.KOOR;
const member = F.user(21);
const outsider = F.user(22, "Staff", "Media");
const key = "proj:" + F.PID;
const path = "/api/projects/" + F.PID;
const token = "tokawal0123456789";
const seed = () => ({
  [key]: F.project([owner, member], { invite: { on: true, token, uses: 0 } }),
  ["projinv:" + token]: JSON.stringify(F.PID),
});

async function scenario(name, people, { fault, delay } = {}, test) {
  F.resetRuntime("2026-12-07T02:00:00Z");
  globalThis.caches = { default: F.createCaches().default };
  const kv = F.createKV(seed());
  const net = F.createNet();
  net.people = people;
  net.notionFault = fault;
  globalThis.fetch = async (input, init) => {
    const result = await net.fetch(input, init);
    const url = new URL(String(input.url || input));
    if (url.hostname === "api.notion.com" && url.pathname.replaceAll("-", "") ===
        `/v1/data_sources/${F.ACCESS_DS.replaceAll("-", "")}/query`) F.advance(delay || 0);
    return result;
  };
  const worker = await artifact.reload(name);
  const env = F.newEnv(kv);
  const requestWithCookie = (cookie, method, route, body) => F.call(worker, env, method, route, { cookie, body });
  const request = async (user, method, route, body) =>
    requestWithCookie(user && await F.sessionCookie(user), method, route, body);
  const resetInvite = (user) => request(user, "POST", path + "/invite", { reset: true });
  const unchanged = () => {
    assert.deepEqual(kv.json(key), seed()[key]);
    assert.equal(kv.json("projinv:" + token), F.PID);
    assert.equal(kv.stats.ops.put.attempt + kv.stats.ops.delete.attempt, 0);
    assert.equal(Object.entries(net.n).filter(([operation]) => /^notion (PATCH |POST \/pages)/.test(operation))
      .reduce((count, [, attempts]) => count + attempts, 0), 0);
  };
  await test({ request, requestWithCookie, resetInvite, unchanged, kv });
  assert.deepEqual(net.unexpected, []);
  console.log(`PASS ${name}`);
}

await scenario("dispatcher-identity-401", [owner], {}, async ({ resetInvite, unchanged }) => {
  assert.equal((await resetInvite(null)).status, 401);
  assert.equal((await resetInvite(outsider)).status, 401);
  unchanged();
});

for (const [name, options] of [
  ["dispatcher-unavailable-503", { fault: (category) => category === "POST /data_sources/:id/query" ? { status: 503 } : null }],
  ["dispatcher-expired-503", { delay: 30_001 }],
  ["dispatcher-direct-clock-rollback-503", { delay: -1 }],
]) {
  await scenario(name, [owner], options, async ({ resetInvite, unchanged, kv }) => {
    const response = await resetInvite(owner);
    assert.equal(response.status, 503);
    assert.equal(response.headers.get("Retry-After"), "30");
    assert.equal(kv.stats.keyGets.has(key), false);
    unchanged();
  });
}

for (const delay of [29_999, 30_000]) {
  await scenario("dispatcher-fresh-direct-read-" + delay + "-200", [owner], { delay }, async ({ resetInvite, kv }) => {
    const response = await resetInvite(owner);
    assert.equal(response.status, 200);
    assert.equal(response.json.ok, true);
    assert.notEqual(kv.json(key).invite.token, token);
  });
}

let accessUnavailable = true;
await scenario("dispatcher-session-recovers-after-503", [owner], {
  fault: (category) => accessUnavailable && category === "POST /data_sources/:id/query" ? { status: 503 } : null,
}, async ({ requestWithCookie, unchanged, kv }) => {
  const cookie = await F.sessionCookie(owner);
  const reset = () => requestWithCookie(cookie, "POST", path + "/invite", { reset: true });
  const denied = await reset();
  assert.equal(denied.status, 503);
  assert.equal(denied.headers.get("retry-after"), "30");
  assert.equal(denied.headers.get("set-cookie"), null);
  assert.equal(kv.stats.keyGets.has(key), false);
  unchanged();

  accessUnavailable = false;
  const recovered = await reset();
  assert.equal(recovered.status, 200);
  assert.equal(recovered.json.ok, true);
  assert.notEqual(kv.json(key).invite.token, token);
});

await scenario("dispatcher-verified-missing-identity-clears-session-401", [owner], {},
  async ({ requestWithCookie, unchanged, kv }) => {
    const cookie = await F.sessionCookie(outsider);
    const rejected = await requestWithCookie(cookie, "POST", path + "/invite", { reset: true });
    assert.equal(rejected.status, 401);
    assert.match(rejected.headers.get("set-cookie") || "", /mc_session=;[^]*Max-Age=0/i);
    assert.equal(kv.stats.keyGets.has(key), false);
    unchanged();
  });

await scenario("handler-membership-and-permission-403", [owner, member, outsider], {}, async ({ request, resetInvite, unchanged }) => {
  assert.equal((await request(member, "GET", path)).status, 200);
  assert.equal((await request(outsider, "GET", path)).status, 403);
  assert.equal((await resetInvite(member)).status, 403);
  assert.equal((await resetInvite(outsider)).status, 403);
  unchanged();
});

await scenario("end-to-end-authorized-project-write", [owner], {}, async ({ resetInvite, kv }) => {
  const response = await resetInvite(owner);
  assert.equal(response.status, 200);
  assert.equal(response.json.ok, true);
  const replacement = kv.json(key).invite.token;
  assert.notEqual(replacement, token);
  assert.equal(kv.json("projinv:" + replacement), F.PID);
  assert.equal(kv.json("projinv:" + token), null);
});

// Content shapes and roles follow the MCFITUR-58/59 offline fixtures.
const content = "dbc66c05-68f8-829d-b1a6-8728a27584d4";
const contentRow = "59000000-0000-4000-8000-000000000001";
const rowPath = "/api/rows/" + contentRow;
const assignPath = "/api/konten/" + contentRow + "/assign";
const mediaStaff = F.user(31, "Staff", "Media");
const target = F.user(32, "Staff", "Media");
const otherPic = F.user(33, "PIC", "Program");
const volunteer = F.user(34, "Volunteer", "Media");
const people = [owner, mediaStaff, target, otherPic, volunteer];
const idFor = (user) => "bbbbbbbb-0000-4000-8000-" + String(people.indexOf(user) + 1).padStart(12, "0");
const person = (user) => ({ object: "user", id: idFor(user), name: user.name, person: { email: user.email } });
const rich = (value) => [{ type: "text", plain_text: value, text: { content: value } }];
const compact = (value) => value.replaceAll("-", "");

async function contentCase(name, expected, run, { outage = false, update, decisionReads = 0 } = {}) {
  F.resetRuntime("2026-12-07T02:00:00Z");
  globalThis.caches = { default: F.createCaches().default };
  const kv = F.createKV({});
  const env = F.newEnv(kv);
  const net = F.createNet();
  net.people = people;
  const properties = {
    "Content Title": { id: "title", type: "title", title: rich("Synthetic content") },
    Caption: { id: "p_cap", type: "rich_text", rich_text: rich("Original caption") },
    Assignee: { id: "p_assignee", type: "people", people: [person(mediaStaff)] },
    "Dokumen & Link Tugas": { id: "p_docs", type: "rich_text", rich_text: [] },
  };
  const schema = Object.fromEntries(Object.entries(properties).map(([key, value]) =>
    [key, { id: value.id, type: value.type, [value.type]: {} }]));
  const row = { object: "page", id: contentRow, url: "", created_time: "2026-12-01T00:00:00Z",
    last_edited_time: "2026-12-01T00:00:00Z", parent: { type: "data_source_id", data_source_id: content }, properties };
  const before = structuredClone(properties);
  const effects = { reads: 0, writes: 0, otherWrites: [], activityWrites: 0 };
  const json = (body, status = 200) => Response.json(body, { status });
  const list = (results) => json({ object: "list", results, has_more: false, next_cursor: null });
  globalThis.fetch = async (input, init = {}) => {
    const url = new URL(String(input.url || input));
    const method = init.method || "GET";
    if (url.hostname !== "api.notion.com") return net.fetch(input, init);
    const id = compact(url.pathname.split("/")[3] || "");
    if (id === compact(F.ACCESS_DS) && method === "POST") {
      if (outage) return json({ object: "error", message: "Synthetic outage" }, 503);
      const response = await net.fetch(input, init);
      const body = await response.json();
      body.results.forEach((entry, index) => {
        entry.properties["Akun Notion"] = { type: "people", people: [person(people[index])] };
      });
      return json(body);
    }
    if (id === compact(content)) {
      effects.reads++;
      return method === "GET" ? json({ object: "data_source", id: content, title: rich("Content"), properties: schema }) : list([row]);
    }
    if (id === compact(contentRow) && method === "GET") {
      effects.reads++;
      return json(row);
    }
    if (id === compact(contentRow) && method === "PATCH") {
      effects.writes++;
      for (const [property, value] of Object.entries(JSON.parse(init.body).properties)) {
        const name = Object.keys(properties).find((key) => properties[key].id === property) || property;
        assert(properties[name], "Unexpected Content property in write");
        Object.assign(properties[name], value);
      }
      return json(row);
    }
    if (method === "POST" && url.pathname === "/v1/pages") effects.activityWrites++;
    else if (method !== "GET") effects.otherWrites.push(method + " " + url.pathname);
    return net.fetch(input, init);
  };
  const worker = await artifact.reload(name);
  const request = async (user, method, route, body, claims = {}) => F.call(worker, env, method, route,
    { cookie: await F.sessionCookie({ ...user, divKey: user.divisi.toLowerCase(), ...claims }), body });
  const patch = (user, claims) => request(user, "PATCH", rowPath, { values: { Caption: "Updated caption" } }, claims);
  const assign = (user, assignee) => request(user, "POST", assignPath, { emails: [assignee.email], base: [idFor(mediaStaff)] });
  const response = await run({ request, patch, assign });
  assert.equal(response.status, expected, name);
  const kvMutations = kv.stats.ops.put.attempt + kv.stats.ops.delete.attempt;
  const notifications = [...kv.stats.keyPuts].filter(([key]) => key.startsWith("notif:")).map(([key]) => key);
  assert.deepEqual(effects.otherWrites, []);
  assert.deepEqual(net.unexpected, []);
  if (update) {
    assert.equal(response.json?.ok, true);
    assert.equal(effects.writes, 1);
    update(properties, notifications);
  } else {
    assert.equal(effects.writes, 0);
    assert.equal(effects.activityWrites, 0);
    assert.equal(kvMutations, 0);
    assert.deepEqual(notifications, []);
    assert.deepEqual(properties, before);
    if ([401, 403, 503].includes(expected)) {
      assert.equal(effects.reads, decisionReads);
      assert(!response.text.includes("Original caption"), "Rejected response contains protected data");
    }
  }
  console.log(`PASS ${name}: HTTP ${response.status}; protected reads=${effects.reads}, Content writes=${effects.writes}, activity writes=${effects.activityWrites}, KV mutations=${kvMutations}, notification recipients=${notifications.length}`);
}

await contentCase("content-outage", 503, ({ patch }) => patch(mediaStaff), { outage: true });
await contentCase("content-identity-rejected", 401, ({ patch }) => patch(outsider));
await contentCase("content-verified-without-permission", 403, ({ patch }) => patch(otherPic), { decisionReads: 1 });
await contentCase("content-client-claims-rejected", 503, ({ patch }) => patch(mediaStaff,
  { divKey: "media", mcAclOk: true, aclVerified: true }), { outage: true });
await contentCase("content-read-only-fallback", 200, async ({ request }) => {
  const response = await request(mediaStaff, "GET", "/api/db/" + content + "?all=1");
  assert.equal(response.json?.canEdit, false);
  return response;
}, { outage: true });
await contentCase("content-authorized-caption", 200, ({ patch }) => patch(mediaStaff), {
  update: (properties, notifications) => {
    assert.notDeepEqual(properties.Caption.rich_text, rich("Original caption"));
    assert.equal(properties.Caption.rich_text[0].text.content, "Updated caption");
    assert.deepEqual(properties.Assignee.people, [person(mediaStaff)]);
    assert.deepEqual(notifications, []);
  },
});

await contentCase("assignment-outage", 503, ({ assign }) => assign(owner, target), { outage: true });
await contentCase("assignment-staff-denied", 403, ({ assign }) => assign(mediaStaff, target));
await contentCase("assignment-other-division-denied", 403, ({ assign }) => assign(otherPic, target));
await contentCase("assignment-invalid-volunteer-target", 400, ({ assign }) => assign(owner, volunteer));
await contentCase("assignment-authorized-replacement", 200, ({ assign }) => assign(owner, target), {
  update: (properties, notifications) => {
    assert.deepEqual(properties.Assignee.people.map(({ id }) => compact(id)), [compact(idFor(target))]);
    assert.deepEqual(notifications, ["notif:" + target.email]);
  },
});
