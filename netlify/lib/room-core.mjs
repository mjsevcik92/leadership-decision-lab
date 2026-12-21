/* =========================================
   GROUP SESSIONS: the shared room store
   One room = one group playing one exercise together.

   The page calls POST /api/room with a JSON body { action, ... }.
   Every screen checks for updates every few seconds (action "poll").
   No WebSockets, no logins: the facilitator gets a room code and a
   private facilitator key; each player gets a private player key.

   Storage is Netlify Blobs. Every write goes to its own small entry,
   so two people acting at the same moment never overwrite each other:
     r/CODE/meta                    the room (created once)
     r/CODE/state                   what the facilitator controls
     r/CODE/p/ID                    one player: display name, key check
     r/CODE/seen/ID/TIME            when that player's screen last checked in
     r/CODE/seat/ROLE/TIME-ID       a claim on a seat; the earliest claim holds it
     r/CODE/m/TIME-RANDOM           one discussion message
     r/CODE/draft                   the Ellis player's answer as it's typed
     r/CODE/c/STEP/TIME-ID          a committed decision; the earliest one counts
   Exercises where every seat decides (see ensemble.mjs) also use:
     r/CODE/d/SEAT                  that seat's answer as it's typed
     r/CODE/c/STEP__SEAT/TIME-ID    that seat's committed answer for a step

   Nothing here stores a real name: a seat and an optional display name
   the player types. Rooms close 12 hours after they're created, and the
   facilitator can close one sooner, which erases its contents.
   ========================================= */

import { randomBytes, createHash, timingSafeEqual } from "node:crypto";
import { ENSEMBLES, isEnsemble, seatIds, commitId, validateCommit, buildView, viewHash } from "./ensemble.mjs";

export const SEATS = ["ellis", "reed", "martinez", "kim"];
const seatsFor = (scenario) => (isEnsemble(scenario) ? seatIds(scenario) : SEATS);
const rolesFor = (scenario) => [...seatsFor(scenario), "observer"];
const CODE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const ROOM_HOURS = 12;
const ONLINE_MS = 45 * 1000;
const SETTLE_MS = 300;            // wait before checking who won a claim
const MAX_PLAYERS = 16;
const MAX_MESSAGES = 800;
const MAX_POST = 600;
const MAX_FIELD = 4000;
const MAX_NAME = 30;
const MAX_STEPS = 30;
const SCENARIOS = ["s07-who-owns-it", ...Object.keys(ENSEMBLES)];

class HttpError extends Error {
  constructor(status, code, message) { super(message); this.status = status; this.code = code; }
}
const fail = (status, code, message) => { throw new HttpError(status, code, message); };
const sleep = ms => new Promise(r => setTimeout(r, ms));

const newKey = () => randomBytes(24).toString("base64url");
const newId = () => randomBytes(8).toString("hex");
const stamp = (ms = Date.now()) => String(ms).padStart(14, "0");
const hash = (key) => createHash("sha256").update(String(key)).digest("hex");
function sameHash(key, stored) {
  if (typeof key !== "string" || !stored) return false;
  const a = Buffer.from(hash(key)), b = Buffer.from(stored);
  return a.length === b.length && timingSafeEqual(a, b);
}
function newCode() {
  return Array.from(randomBytes(6), b => CODE_CHARS[b % CODE_CHARS.length]).join("");
}
const cleanCode = (code) => String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
const cleanText = (text, max) => String(text == null ? "" : text).replace(/\u0000/g, "").slice(0, max);
const cleanName = (name) => cleanText(name, MAX_NAME).replace(/[\r\n\t]/g, " ").trim();
const validStepId = (id) => typeof id === "string" && /^[a-z0-9_-]{1,40}$/i.test(id);

// The step the room is on now (0 in the lobby).
async function currentStep(store, code) {
  const state = await store.get(K.state(code), { type: "json" });
  return state && validStep(state.step) ? state.step : 0;
}
const validStep = (n) => Number.isInteger(n) && n >= 0 && n < MAX_STEPS;

function cleanValues(values) {
  const out = {};
  if (!values || typeof values !== "object") return out;
  Object.keys(values).slice(0, 12).forEach(key => {
    if (/^[a-z0-9_-]{1,40}$/i.test(key)) out[key] = cleanText(values[key], MAX_FIELD);
  });
  return out;
}

const K = {
  room: c => `r/${c}/`,
  meta: c => `r/${c}/meta`,
  state: c => `r/${c}/state`,
  draft: c => `r/${c}/draft`,
  player: (c, id) => `r/${c}/p/${id}`,
  seen: (c, id, ms) => `r/${c}/seen/${id}/${stamp(ms)}`,
  seenPrefix: (c, id) => `r/${c}/seen/${id}/`,
  seat: (c, role, ms, id) => `r/${c}/seat/${role}/${stamp(ms)}-${id}`,
  seatPrefix: (c, role) => `r/${c}/seat/${role}/`,
  message: (c, ms, id) => `r/${c}/m/${stamp(ms)}-${id}`,
  commit: (c, step, ms, id) => `r/${c}/c/${step}/${stamp(ms)}-${id}`,
  commitPrefix: (c, step) => `r/${c}/c/${step}/`,
  seatDraft: (c, seat) => `r/${c}/d/${seat}`
};

async function listKeys(store, prefix) {
  const { blobs } = await store.list({ prefix });
  return blobs.map(b => b.key).sort();
}

// "…/TIME-ID" -> { at, id }
function claimOf(key) {
  const last = key.slice(key.lastIndexOf("/") + 1);
  const [at, id] = last.split("-");
  return { key, at: Number(at), id };
}

/* ---------------- rooms, players, seats ---------------- */

async function loadRoom(store, code) {
  if (code.length !== 6) fail(404, "no_room", "That room code wasn't found.");
  const meta = await store.get(K.meta(code), { type: "json" });
  if (!meta) fail(404, "no_room", "That room code wasn't found.");
  if (meta.closed || Date.now() - meta.createdAt > ROOM_HOURS * 3600 * 1000) fail(410, "room_closed", "This session has ended.");
  return meta;
}

async function requirePlayer(store, code, body) {
  const id = String(body.playerId || "");
  if (!/^[a-f0-9]{16}$/.test(id)) fail(403, "bad_key", "Your seat wasn't recognized. Join again.");
  const player = await store.get(K.player(code, id), { type: "json" });
  if (!player || !sameHash(body.playerKey, player.keyHash)) fail(403, "bad_key", "Your seat wasn't recognized. Join again.");
  return player;
}

function requireFacilitator(meta, body) {
  if (!sameHash(body.facKey, meta.facHash)) fail(403, "bad_key", "Only the facilitator can do that.");
}

// Who holds each seat: the earliest claim. Takes a list of all seat keys.
function holdersFrom(seatKeys, code, playerIds, seats) {
  const holders = {};
  for (const role of seats) {
    const prefix = K.seatPrefix(code, role);
    const claims = seatKeys.filter(k => k.startsWith(prefix)).map(claimOf)
      .filter(c => !playerIds || playerIds.has(c.id))
      .sort((a, b) => a.at - b.at || a.id.localeCompare(b.id));
    holders[role] = claims.length ? claims[0].id : null;
  }
  return holders;
}

async function seatHolders(store, code, meta) {
  return holdersFrom(await listKeys(store, `r/${code}/seat/`), code, null, seatsFor(meta.scenario));
}

function roleOf(holders, id) { return Object.keys(holders).find(s => holders[s] === id) || "observer"; }

/* Claims a seat. Writes a claim, waits a moment, then checks whether it is
   the earliest. If not, it withdraws. Safe when several people try at once. */
async function claimSeat(store, code, playerId, role) {
  if (role === "observer") return true;
  const prefix = K.seatPrefix(code, role);
  const existing = (await listKeys(store, prefix)).map(claimOf);
  if (existing.some(c => c.id === playerId)) return true;
  if (existing.length) return false;
  const key = K.seat(code, role, Date.now(), playerId);
  await store.setJSON(key, { at: Date.now() });
  await sleep(SETTLE_MS);
  const claims = (await listKeys(store, prefix)).map(claimOf).sort((a, b) => a.at - b.at || a.id.localeCompare(b.id));
  if (claims.length && claims[0].id === playerId) return true;
  await store.delete(key);
  return false;
}

async function releaseSeats(store, code, playerId, keep) {
  const keys = await listKeys(store, `r/${code}/seat/`);
  await Promise.all(keys.filter(k => claimOf(k).id === playerId && !k.startsWith(K.seatPrefix(code, keep))).map(k => store.delete(k)));
}

async function markSeen(store, code, playerId) {
  const old = await listKeys(store, K.seenPrefix(code, playerId));
  await store.setJSON(K.seen(code, playerId, Date.now()), {});
  await Promise.all(old.map(k => store.delete(k)));
}

async function requireEllis(store, code, body, meta) {
  const player = await requirePlayer(store, code, body);
  const holders = await seatHolders(store, code, meta);
  if (holders.ellis !== player.id) fail(403, "not_ellis", "Only the MAJ Ellis player commits decisions.");
  return player;
}

async function deleteAll(store, prefix, keepMeta) {
  const keys = await listKeys(store, prefix);
  await Promise.all(keys.filter(k => !(keepMeta && k.endsWith("/meta"))).map(k => store.delete(k)));
}

/* Clear out rooms older than two days, a few at a time. */
async function sweep(store) {
  try {
    const { directories } = await store.list({ prefix: "r/", directories: true });
    for (const dir of (directories || []).slice(0, 25)) {
      const code = dir.replace(/^r\//, "").replace(/\/$/, "");
      const meta = await store.get(K.meta(code), { type: "json" });
      if (meta && Date.now() - meta.createdAt < 48 * 3600 * 1000) continue;
      await deleteAll(store, `r/${code}/`, false);
    }
  } catch (e) { /* cleanup is best effort */ }
}

/* ---------------- what a screen sees ---------------- */

/* Everything a screen needs in one answer. `since` is the last message
   key the screen already has, so each check fetches only new messages. */
async function snapshot(store, code, meta, viewer, since, haveView) {
  const prefix = K.room(code);
  const keys = await listKeys(store, prefix);
  const rest = keys.map(k => k.slice(prefix.length));
  const ensemble = isEnsemble(meta.scenario);

  const playerIds = rest.filter(k => k.startsWith("p/")).map(k => k.slice(2));
  const players = await Promise.all(playerIds.map(id => store.get(K.player(code, id), { type: "json" })));
  const known = new Set(playerIds);
  const holders = holdersFrom(keys.filter(k => k.startsWith(`${prefix}seat/`)), code, known, seatsFor(meta.scenario));

  const lastSeen = {};
  rest.filter(k => k.startsWith("seen/")).forEach(k => {
    const [, id, at] = k.split("/");
    lastSeen[id] = Math.max(lastSeen[id] || 0, Number(at));
  });

  // The earliest commit for each step counts.
  const commitKeys = {};
  rest.filter(k => k.startsWith("c/")).forEach(k => {
    const step = k.split("/")[1];
    if (!commitKeys[step] || k < commitKeys[step]) commitKeys[step] = k;
  });
  const commits = {};
  await Promise.all(Object.entries(commitKeys).map(async ([step, k]) => {
    const data = await store.get(prefix + k, { type: "json" });
    if (data) commits[step] = data;
  }));

  const messageKeys = rest.filter(k => k.startsWith("m/"));
  const cursor = typeof since === "string" && /^m\/\d{14}-[a-f0-9]{16}$/.test(since) ? since : "";
  const fresh = messageKeys.filter(k => k > cursor);
  const messages = (await Promise.all(fresh.map(async k => {
    const data = await store.get(prefix + k, { type: "json" });
    return data ? { ...data, key: k } : null;
  }))).filter(Boolean);

  const [state, draft] = await Promise.all([
    store.get(K.state(code), { type: "json" }),
    ensemble ? null : store.get(K.draft(code), { type: "json" })
  ]);
  const st = state || { phase: "lobby", step: 0, revealed: {} };
  const now = Date.now();

  // Every-seat exercises: each screen gets its own view, and never the
  // raw answers of other seats. Unchanged views aren't sent again.
  let ens = null, ensHash = "";
  if (ensemble) {
    const drafts = {};
    await Promise.all(rest.filter(k => k.startsWith("d/")).map(async k => {
      const data = await store.get(prefix + k, { type: "json" });
      if (data) drafts[k.slice(2)] = data;
    }));
    const role = viewer.kind === "player" ? roleOf(holders, viewer.id) : viewer.kind;
    const view = buildView(ENSEMBLES[meta.scenario], st, commits, drafts, holders, { kind: viewer.kind, role });
    ensHash = viewHash(view);
    if (haveView !== ensHash) ens = view;
  }
  return {
    ok: true,
    code,
    scenario: meta.scenario,
    now,
    createdAt: meta.createdAt,
    state: st,
    seats: holders,
    players: players.filter(Boolean)
      .sort((a, b) => a.joinedAt - b.joinedAt)
      .map(p => ({ id: p.id, name: p.name, role: roleOf(holders, p.id), online: now - (lastSeen[p.id] || 0) < ONLINE_MS, joinedAt: p.joinedAt })),
    messages,
    messageCount: messageKeys.length,
    cursor: messageKeys.length ? messageKeys[messageKeys.length - 1] : "",
    draft: draft && draft.step === st.step ? draft : null,
    commits: ensemble ? {} : commits,
    ensemble,
    ens,
    ensHash,
    you: viewer
  };
}

/* ---------------- every seat decides ---------------- */

async function requireSeat(store, code, body, meta) {
  const player = await requirePlayer(store, code, body);
  const seat = roleOf(await seatHolders(store, code, meta), player.id);
  if (seat === "observer") fail(403, "not_seated", "Observers don't commit decisions. Take an open seat to decide.");
  return { player, seat };
}

/* One seat's answer for the step the room is on. The earliest commit
   for that seat counts; the facilitator can reopen it. */
async function commitSeat(store, body, code, meta) {
  const { player, seat } = await requireSeat(store, code, body, meta);
  const def = ENSEMBLES[meta.scenario];
  const state = await store.get(K.state(code), { type: "json" });
  if (!state || state.phase !== "play") fail(409, "not_playing", "The facilitator hasn't opened a step.");
  const step = def.steps[state.step];
  if (!step || body.stepId !== step.id) fail(409, "old_step", "The facilitator has moved to another step.");
  const checked = validateCommit(def, step.id, seat, body.values);
  if (typeof checked === "string") fail(400, "incomplete", checked);
  const prefix = K.commitPrefix(code, commitId(step.id, seat));
  if ((await listKeys(store, prefix)).length) fail(409, "already_committed", "Your answer for this step is already committed.");
  const at = Date.now();
  const key = K.commit(code, commitId(step.id, seat), at, newId());
  await store.setJSON(key, { step: state.step, values: cleanValues(checked.values), at, by: player.id });
  await sleep(SETTLE_MS);
  const first = (await listKeys(store, prefix))[0];
  if (first !== key) { await store.delete(key); fail(409, "already_committed", "Your answer for this step is already committed."); }
  await store.delete(K.seatDraft(code, seat));
  await markSeen(store, code, player.id);
  return { ok: true };
}

/* ---------------- the actions ---------------- */

const actions = {
  async create(store, body) {
    const scenario = SCENARIOS.includes(body.scenario) ? body.scenario : SCENARIOS[0];
    const facKey = newKey();
    for (let i = 0; i < 8; i++) {
      const code = newCode();
      if (await store.get(K.meta(code), { type: "json" })) continue;
      const meta = { code, scenario, createdAt: Date.now(), facHash: hash(facKey), closed: false };
      const result = await store.setJSON(K.meta(code), meta, { onlyIfNew: true });
      if (!result.modified) continue;
      await store.setJSON(K.state(code), { phase: "lobby", step: 0, revealed: {}, updatedAt: Date.now() });
      if (Math.random() < 0.25) await sweep(store);
      return { ok: true, code, facKey, scenario };
    }
    fail(503, "busy", "Couldn't make a room code. Try again.");
  },

  async join(store, body, code, meta) {
    const role = rolesFor(meta.scenario).includes(body.role) ? body.role : "observer";
    if ((await listKeys(store, `r/${code}/p/`)).length >= MAX_PLAYERS) fail(409, "room_full", "This room is full.");
    if (role !== "observer" && (await seatHolders(store, code, meta))[role]) fail(409, "seat_taken", "Someone already has that seat. Pick another.");
    const id = newId(), key = newKey();
    await store.setJSON(K.player(code, id), { id, keyHash: hash(key), name: cleanName(body.name), joinedAt: Date.now() });
    if (!(await claimSeat(store, code, id, role))) {
      await store.delete(K.player(code, id));
      fail(409, "seat_taken", "Someone took that seat a moment before you. Pick another.");
    }
    await markSeen(store, code, id);
    return { ok: true, playerId: id, playerKey: key, role, scenario: meta.scenario };
  },

  async seat(store, body, code, meta) {
    const player = await requirePlayer(store, code, body);
    const role = rolesFor(meta.scenario).includes(body.role) ? body.role : "observer";
    if (!(await claimSeat(store, code, player.id, role))) fail(409, "seat_taken", "Someone already has that seat. Pick another.");
    await releaseSeats(store, code, player.id, role);
    await markSeen(store, code, player.id);
    return { ok: true, role };
  },

  async heartbeat(store, body, code) {
    const player = await requirePlayer(store, code, body);
    await markSeen(store, code, player.id);
    return { ok: true };
  },

  async post(store, body, code, meta) {
    const player = await requirePlayer(store, code, body);
    const text = cleanText(body.text, MAX_POST).trim();
    if (!text) fail(400, "empty", "Write something first.");
    if ((await listKeys(store, `r/${code}/m/`)).length >= MAX_MESSAGES) fail(429, "too_many", "This room has reached its message limit.");
    const holders = await seatHolders(store, code, meta);
    const step = await currentStep(store, code);
    const at = Date.now();
    // The seat and step at the moment of posting, so the AAR credits the right
    // role and decision even if this screen hadn't caught up with the facilitator.
    await store.setJSON(K.message(code, at, newId()), {
      by: player.id, name: player.name, role: roleOf(holders, player.id), step, text, at
    });
    await markSeen(store, code, player.id);
    return { ok: true };
  },

  async draft(store, body, code, meta) {
    if (isEnsemble(meta.scenario)) {
      const { player, seat } = await requireSeat(store, code, body, meta);
      if (!validStepId(body.stepId)) fail(400, "bad_step", "Unknown step.");
      await store.setJSON(K.seatDraft(code, seat), { stepId: body.stepId, values: cleanValues(body.values), at: Date.now(), by: player.id });
      return { ok: true };
    }
    const player = await requireEllis(store, code, body, meta);
    await store.setJSON(K.draft(code), { step: validStep(body.step) ? body.step : -1, values: cleanValues(body.values), at: Date.now(), by: player.id });
    return { ok: true };
  },

  async commit(store, body, code, meta) {
    if (isEnsemble(meta.scenario)) return commitSeat(store, body, code, meta);
    const player = await requireEllis(store, code, body, meta);
    const state = await store.get(K.state(code), { type: "json" });
    if (!state || state.phase !== "play") fail(409, "not_playing", "The facilitator hasn't opened a step.");
    if (!validStepId(body.stepId)) fail(400, "bad_step", "Unknown step.");
    if (body.step !== state.step) fail(409, "old_step", "The facilitator has moved to another step.");
    const prefix = K.commitPrefix(code, body.stepId);
    if ((await listKeys(store, prefix)).length) fail(409, "already_committed", "This decision is already committed.");
    const at = Date.now(), mine = newId();
    const key = K.commit(code, body.stepId, at, mine);
    await store.setJSON(key, { step: state.step, values: cleanValues(body.values), at, by: player.id });
    await sleep(SETTLE_MS);
    const first = (await listKeys(store, prefix))[0];
    if (first !== key) { await store.delete(key); fail(409, "already_committed", "This decision is already committed."); }
    await markSeen(store, code, player.id);
    return { ok: true };
  },

  async poll(store, body, code, meta) {
    let viewer = { kind: "guest" };
    if (body.facKey) { requireFacilitator(meta, body); viewer = { kind: "facilitator" }; }
    else if (body.playerId) { const p = await requirePlayer(store, code, body); viewer = { kind: "player", id: p.id }; }
    return snapshot(store, code, meta, viewer, body.since, body.haveView);
  },

  /* ---- the facilitator's controls ---- */
  async control(store, body, code, meta) {
    requireFacilitator(meta, body);
    const type = String(body.type || "");
    const stepCount = isEnsemble(meta.scenario) ? ENSEMBLES[meta.scenario].steps.length
      : Math.min(MAX_STEPS, Math.max(1, Number(body.stepCount) || MAX_STEPS));
    const setState = async change => {
      const s = (await store.get(K.state(code), { type: "json" })) || { phase: "lobby", step: 0, revealed: {} };
      const next = change({ ...s, revealed: { ...(s.revealed || {}) }, stepOpenedAt: { ...(s.stepOpenedAt || {}) } }) || s;
      next.updatedAt = Date.now();
      await store.setJSON(K.state(code), next);
    };

    if (type === "start") await setState(s => { s.phase = "play"; s.step = 0; s.revealed = {}; s.startedAt = Date.now(); s.stepOpenedAt = { 0: Date.now() }; return s; });
    else if (type === "goto") {
      const step = Number(body.step);
      if (!Number.isInteger(step) || step < 0 || step >= stepCount) fail(400, "bad_step", "Unknown step.");
      await setState(s => { s.phase = "play"; s.step = step; s.stepOpenedAt[step] = s.stepOpenedAt[step] || Date.now(); return s; });
    }
    else if (type === "reveal") {
      if (!validStepId(body.stepId)) fail(400, "bad_step", "Unknown step.");
      await setState(s => { s.revealed[body.stepId] = true; return s; });
    }
    else if (type === "unlock") {
      if (!validStepId(body.stepId)) fail(400, "bad_step", "Unknown step.");
      if (isEnsemble(meta.scenario)) {
        // Reopens one seat's answer; the others stand.
        const seat = String(body.role || "");
        if (!seatsFor(meta.scenario).includes(seat)) fail(400, "bad_role", "Unknown seat.");
        const prefix = K.commitPrefix(code, commitId(body.stepId, seat));
        const first = (await listKeys(store, prefix))[0];
        const old = first ? await store.get(first, { type: "json" }) : null;
        await deleteAll(store, prefix, false);
        // The old answer comes back as a draft, so the player edits instead of retyping.
        if (old) await store.setJSON(K.seatDraft(code, seat), { stepId: body.stepId, values: old.values || {}, at: Date.now(), by: old.by });
      } else {
        await deleteAll(store, K.commitPrefix(code, body.stepId), false);
        await setState(s => { delete s.revealed[body.stepId]; return s; });
      }
    }
    else if (type === "end") await setState(s => { s.phase = "done"; s.endedAt = Date.now(); return s; });
    else if (type === "reopen") await setState(s => { s.phase = "play"; return s; });
    else if (type === "free") {
      const role = String(body.role || "");
      if (!seatsFor(meta.scenario).includes(role)) fail(400, "bad_role", "Unknown seat.");
      await deleteAll(store, K.seatPrefix(code, role), false);
    }
    else if (type === "post") {
      const text = cleanText(body.text, MAX_POST).trim();
      if (!text) fail(400, "empty", "Write something first.");
      const at = Date.now();
      await store.setJSON(K.message(code, at, newId()), { by: "facilitator", name: "", role: "facilitator", step: await currentStep(store, code), text, at });
    }
    else if (type === "close") {
      await store.setJSON(K.meta(code), { ...meta, closed: true, closedAt: Date.now() });
      await deleteAll(store, K.room(code), true);
      return { ok: true, closed: true };
    }
    else fail(400, "bad_control", "Unknown control.");
    return snapshot(store, code, meta, { kind: "facilitator" }, body.since, body.haveView);
  }
};

/* The one entry point. `store` is a Netlify Blobs store. */
export async function handleRoomRequest(request, store) {
  const headers = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };
  try {
    if (request.method !== "POST") fail(405, "post_only", "Use POST.");
    const text = await request.text();
    if (text.length > 40000) fail(413, "too_big", "That's too much text.");
    let body;
    try { body = JSON.parse(text || "{}"); } catch (e) { fail(400, "bad_json", "Bad request."); }
    if (!body || typeof body !== "object") fail(400, "bad_json", "Bad request.");
    const action = String(body.action || "");
    const run = Object.prototype.hasOwnProperty.call(actions, action) ? actions[action] : null;
    if (!run) fail(400, "bad_action", "Unknown action.");
    let result;
    if (action === "create") result = await run(store, body);
    else {
      const code = cleanCode(body.code);
      const meta = await loadRoom(store, code);
      result = await run(store, body, code, meta);
    }
    return new Response(JSON.stringify(result), { status: 200, headers });
  } catch (err) {
    const status = err instanceof HttpError ? err.status : 500;
    const code = err instanceof HttpError ? err.code : "server_error";
    const message = err instanceof HttpError ? err.message : "Something went wrong on the server.";
    if (!(err instanceof HttpError)) console.error(err);
    return new Response(JSON.stringify({ ok: false, error: code, message }), { status, headers });
  }
}
