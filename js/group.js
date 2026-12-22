"use strict";

/* =========================================
   GROUP SESSIONS (group.html)
   Several people on different computers play one exercise together.
   The facilitator opens a room and gets a code; players join with the
   code and take a seat; MAJ Ellis's player commits each decision.

   Every screen asks the server for updates every few seconds over plain
   HTTPS (no WebSockets, no installs, no CAC). The server code is in
   netlify/lib/room-core.mjs.

   The story, steps, feedback and AAR come from the exercise's own file
   (scenarios/exercise07-who-owns-it.js). Group-only content (seats,
   private notes, hidden facts) is in scenarios/group07-who-owns-it.js.
   ========================================= */

const GroupExercises = {};
function registerGroupExercise(def) { GroupExercises[def.scenarioId] = def; }

const G = {
  API: "/api/room",
  POLL_MS: 3000,
  POLL_HIDDEN_MS: 12000,
  HEARTBEAT_MS: 20000,
  LOCAL_KEY: "gdpLeadershipLab.group.v1",

  mode: "home",          // home | pick | player | facilitator | ended
  code: "",
  facKey: "",
  seat: null,            // { playerId, playerKey }
  snap: null,            // last snapshot from the server
  timer: null,
  beat: null,
  failures: 0,
  inFlight: false,
  drafts: {},            // the Ellis player's answers, by step id
  draftTimer: null,
  feedAll: false,
  pickName: "",
  lastFeedCount: -1,
  posts: [],             // every discussion message so far
  cursor: "",            // the last message the server sent us
  ens: null,             // every-seat exercises: this screen's view from the server
  ensHash: ""            // so an unchanged view isn't sent again
};

// Takes a snapshot from the server and adds its new messages to the ones we have.
function gMerge(snap) {
  if (snap.ensemble) {
    if (snap.ens) { G.ens = snap.ens; G.ensHash = snap.ensHash; }
  } else { G.ens = null; G.ensHash = ""; }
  const seen = new Set(G.posts.map(p => p.key));
  (snap.messages || []).forEach(m => { if (!seen.has(m.key)) G.posts.push(m); });
  G.posts.sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
  // If the counts disagree, start over on the next check.
  G.cursor = G.posts.length === snap.messageCount ? (snap.cursor || "") : "";
  if (G.posts.length > snap.messageCount) G.posts = [];
  snap.posts = G.posts;
  G.snap = snap;
  return snap;
}
async function gRefresh() { gMerge(await gCall("poll", { since: G.cursor, haveView: G.ensHash })); }
function gResetRoom() { G.posts = []; G.cursor = ""; G.snap = null; G.drafts = {}; G.lastFeedCount = -1; G.ens = null; G.ensHash = ""; if (typeof E !== "undefined") E.drafts = {}; }
const gEnsemble = () => Boolean(G.snap && G.snap.ensemble);
// The seats of this room's exercise, whichever kind it is.
function gSeatList() {
  if (gEnsemble()) return G.ens ? G.ens.seats : [];
  const group = gGroup();
  return group ? group.seats : [];
}

/* ---------------- small helpers ---------------- */

const gEsc = (t) => escapeHTML(t);
const gTime = (ms) => { const d = new Date(ms); return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }); };
const gMinutes = (ms) => { const m = Math.max(1, Math.round(ms / 60000)); return m === 1 ? "1 minute" : `${m} minutes`; };

function gLocal() {
  let data = null;
  try { data = JSON.parse(localStorage.getItem(G.LOCAL_KEY)); } catch (e) { data = null; }
  if (!data || typeof data !== "object") data = {};
  data.seats = data.seats || {};
  data.fac = data.fac || {};
  data.reflections = data.reflections || {};
  return data;
}
function gSaveLocal(change) {
  const data = gLocal();
  change(data);
  try { localStorage.setItem(G.LOCAL_KEY, JSON.stringify(data)); } catch (e) { /* storage blocked */ }
}

// Puts HTML into an element only when it changed, so typing isn't interrupted.
function gSet(el, html) {
  if (!el) return false;
  if (el._g === html) return false;
  el._g = html;
  el.innerHTML = html;
  return true;
}

async function gCall(action, data = {}) {
  const body = { action, code: G.code, ...data };
  if (G.facKey && G.mode === "facilitator") body.facKey = G.facKey;
  if (G.seat && G.mode === "player") { body.playerId = G.seat.playerId; body.playerKey = G.seat.playerKey; }
  let response;
  try {
    response = await fetch(G.API, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
      credentials: "same-origin"
    });
  } catch (e) {
    const err = new Error("Can't reach the session server. Check the connection.");
    err.code = "offline";
    throw err;
  }
  let json = null;
  try { json = await response.json(); } catch (e) { json = null; }
  if (!response.ok || !json || json.ok === false) {
    const err = new Error((json && json.message) || `The server answered ${response.status}.`);
    err.code = (json && json.error) || "http_" + response.status;
    err.status = response.status;
    throw err;
  }
  return json;
}

function gScenario() { return scenarioById((G.snap && G.snap.scenario) || "s07-who-owns-it"); }
function gGroup() { const s = gScenario(); return s ? GroupExercises[s.id] : null; }

function gChoiceLabel(scenario, values, stepId, fieldId) {
  const step = scenario.steps.find(s => s.id === stepId);
  const field = step && (step.fields || []).find(f => f.id === fieldId);
  const value = (values[stepId] || {})[fieldId];
  const option = field && field.options && field.options.find(o => o.value === value);
  return option ? option.label : "";
}

/* Rebuilds the exercise's record from the committed answers, running
   each step's own feedback in order, exactly as the solo player does. */
function gBuild(extraValues) {
  const scenario = gScenario();
  const commits = (G.snap && G.snap.commits) || {};
  const values = {};
  Object.keys(commits).forEach(id => { values[id] = commits[id].values || {}; });
  if (extraValues) Object.assign(values, extraValues);
  const ctx = {
    scenario,
    record: scenario.newRecord ? scenario.newRecord() : {},
    values,
    v: (s, f) => ((values[s] || {})[f] || "").toString().trim(),
    label: (s, f) => gChoiceLabel(scenario, values, s, f),
    story: Story
  };
  const feedback = {};
  scenario.steps.forEach(step => {
    if (!values[step.id] || !step.analyze) return;
    try { feedback[step.id] = step.analyze(ctx); } catch (e) { feedback[step.id] = null; }
  });
  return { scenario, ctx, feedback };
}

function gSeatInfo(id) {
  const group = gGroup();
  return (group && group.seats.find(s => s.id === id)) || null;
}
function gSeatName(id) {
  if (id === "facilitator") return "Facilitator";
  if (gEnsemble()) { const s = gSeatList().find(x => x.id === id); return s ? s.title : "Observer"; }
  const seat = gSeatInfo(id);
  return seat ? seat.title : "Observer";
}
function gMe() {
  if (!G.snap || !G.seat) return null;
  return G.snap.players.find(p => p.id === G.seat.playerId) || null;
}
function gMyRole() { const me = gMe(); return me ? me.role : "observer"; }
function gIsDecider() { const g = gGroup(); return Boolean(g) && gMyRole() === g.decider; }

function gStepNote(stepId, seatId, ctx) {
  const group = gGroup();
  const note = group && group.steps[stepId] && group.steps[stepId].notes[seatId];
  if (!note) return "";
  return typeof note === "function" ? note(ctx) : note;
}

/* ---------------- polling ---------------- */

function gStartPolling() {
  gStopPolling();
  const tick = async () => {
    if (!G.inFlight) {
      G.inFlight = true;
      try {
        gMerge(await gCall("poll", { since: G.cursor, haveView: G.ensHash }));
        G.failures = 0;
        gConnection(true);
        gRender();
      } catch (err) {
        gHandleError(err, true);
      } finally {
        G.inFlight = false;
      }
    }
    if (G.mode === "player" || G.mode === "facilitator") {
      const wait = document.hidden ? G.POLL_HIDDEN_MS : (G.failures ? Math.min(15000, G.POLL_MS * (1 + G.failures)) : G.POLL_MS);
      G.timer = setTimeout(tick, wait);
    }
  };
  tick();
  if (G.mode === "player") {
    G.beat = setInterval(() => { gCall("heartbeat").catch(() => {}); }, G.HEARTBEAT_MS);
  }
}
function gStopPolling() {
  clearTimeout(G.timer); G.timer = null;
  clearInterval(G.beat); G.beat = null;
}
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && (G.mode === "player" || G.mode === "facilitator")) gStartPolling();
});

function gConnection(ok, message) {
  const el = $("gConnection");
  if (!el) return;
  el.className = "g-connection " + (ok ? "ok" : "bad");
  el.textContent = ok ? "Connected" : (message || "Reconnecting…");
}

function gHandleError(err, fromPoll) {
  if (err.code === "room_closed" || err.code === "no_room") {
    gForgetRoom();
    gShowEnded(err.message);
    return;
  }
  if (err.code === "bad_key" && G.mode === "player") {
    gSaveLocal(d => { delete d.seats[G.code]; });
    G.seat = null;
    gStopPolling();
    gOpenPick(G.code, "Your seat in this room was reset. Pick a seat to rejoin.");
    return;
  }
  if (fromPoll) {
    G.failures += 1;
    gConnection(false, G.failures > 2 ? "Can't reach the session. Still trying…" : "Reconnecting…");
  } else {
    gToast(err.message);
  }
}

function gForgetRoom() {
  gStopPolling();
  const code = G.code;
  gSaveLocal(d => { delete d.seats[code]; delete d.fac[code]; });
}

function gToast(message) {
  const el = $("gToast");
  if (!el) return;
  el.textContent = message;
  el.classList.remove("hidden");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.add("hidden"), 6000);
}

/* ---------------- home: join or run a session ---------------- */

function gShowHome(message) {
  G.mode = "home";
  gStopPolling();
  const local = gLocal();
  const params = new URLSearchParams(location.search);
  const presetCode = (params.get("code") || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
  const resumeSeats = Object.entries(local.seats);
  const resumeFac = Object.keys(local.fac);
  const offline = location.protocol === "file:";

  $("gApp").innerHTML = `
    ${offline ? `<section class="stage-card g-warning">
      <p class="section-label">GROUP SESSIONS NEED THE WEB ADDRESS</p>
      <p>This copy was opened from a file on this computer, so it can't connect to other players. Open the Leadership Decision Lab from its web address to run a group session. The solo exercises still work here: <a href="index.html">back to headquarters</a>.</p>
    </section>` : ""}
    ${message ? `<section class="stage-card g-notice"><p>${gEsc(message)}</p></section>` : ""}
    <section class="hero-card g-hero">
      <div>
        <p class="section-label">GROUP SESSION · PILOT</p>
        <h2>Play an exercise together, each on your own screen.</h2>
        <p class="lead">One person facilitates. Everyone else joins with the room code and takes a seat in the scenario.</p>
        <p>Each seat sees private notes the others don't. The group talks it through in the discussion box, and the AAR at the end shows what was decided and what information came out along the way.</p>
        <p class="small-text">Four group exercises: The Surge, The Packet That Went Out Wrong and What Kim Saw, where all four seats make and commit their own decisions, and Exercise 7, Who Owns It, where MAJ Ellis decides for the group. Each debrief ends with readings from the <a href="library.html">reading library</a>.</p>
      </div>
      <aside class="principles-card g-join-card">
        <p class="section-label">JOIN A SESSION</p>
        <label for="gCodeInput">Room code</label>
        <input id="gCodeInput" class="g-code-input" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${gEsc(presetCode)}" placeholder="ABC123">
        <button type="button" class="primary-button" id="gJoinBtn">Join →</button>
        <p class="form-error hidden" id="gJoinError" role="alert"></p>
      </aside>
    </section>

    ${resumeSeats.length || resumeFac.length ? `<section class="stage-card">
      <p class="section-label">PICK UP WHERE YOU LEFT OFF</p>
      <div class="g-resume">
        ${resumeFac.map(code => `<button type="button" class="secondary-button" data-resume-fac="${gEsc(code)}">Facilitate room ${gEsc(code)}</button>`).join("")}
        ${resumeSeats.map(([code, s]) => `<button type="button" class="secondary-button" data-resume-seat="${gEsc(code)}">Rejoin room ${gEsc(code)}${s.title || s.role ? " as " + gEsc(s.title || gSeatName(s.role)) : ""}</button>`).join("")}
      </div>
    </section>` : ""}

    <section class="stage-card">
      <p class="section-label">FACILITATORS</p>
      <h3>Run a session</h3>
      <p>Pick the exercise, then share the code and wait for players to take their seats. You open each step, decide when the group sees the feedback, and end the session to show the AAR.</p>
      <div class="e-start-grid">
        <div class="e-start">
          <p class="section-label">GROUP EXERCISE 1 · EVERY SEAT DECIDES</p>
          <h4>The Surge</h4>
          <p>2d Brigade deploys in twelve days. LTC Bell and three BJAs each decide what their teams can really give, and each gets their own feedback and scorecard. Four seats, 60 to 75 minutes.</p>
          <button type="button" class="primary-button" data-create="g01-the-surge">Start The Surge</button>
        </div>
        <div class="e-start">
          <p class="section-label">GROUP EXERCISE 2 · EVERY SEAT DECIDES</p>
          <h4>The Packet That Went Out Wrong</h4>
          <p>A separation packet reached the 2d Brigade commander with another Soldier's records in it. MAJ Nolan, SSG Simmons, CPT Bennett and SGT Torres each answer for their part. Four seats, 60 to 75 minutes.</p>
          <button type="button" class="primary-button" data-create="g02-the-packet">Start The Packet</button>
        </div>
        <div class="e-start">
          <p class="section-label">GROUP EXERCISE 3 · EVERY SEAT DECIDES</p>
          <h4>What Kim Saw</h4>
          <p>SFC Wallace corrects a real mistake the wrong way, in front of the whole section. MAJ Ellis, SFC Wallace, CPT Kim and SGM Carter each decide what to do about it. Four seats, 60 to 75 minutes.</p>
          <button type="button" class="primary-button" data-create="g03-what-kim-saw">Start What Kim Saw</button>
        </div>
        <div class="e-start">
          <p class="section-label">EXERCISE 7 · ONE DECIDER</p>
          <h4>Who Owns It</h4>
          <p>A high-visibility case arrives. The captains each know something; MAJ Ellis's player commits every decision for the group. Four seats, 45 to 60 minutes.</p>
          <button type="button" class="secondary-button" data-create="s07-who-owns-it" id="gCreateBtn">Start Who Owns It</button>
        </div>
      </div>
      <p class="form-error hidden" id="gCreateError" role="alert"></p>
      <p class="small-text">Nothing about players is stored except their seat and an optional display name. Rooms close automatically after 12 hours, and you can close one sooner.</p>
    </section>
    <p class="small-text"><a class="link-button" href="index.html">← Back to headquarters (solo exercises)</a></p>
  `;

  const codeInput = $("gCodeInput");
  codeInput.addEventListener("input", () => { codeInput.value = codeInput.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6); });
  codeInput.addEventListener("keydown", e => { if (e.key === "Enter") $("gJoinBtn").click(); });
  $("gJoinBtn").addEventListener("click", async () => {
    const code = codeInput.value.trim();
    const errorEl = $("gJoinError");
    if (code.length !== 6) { errorEl.textContent = "Room codes have six letters and numbers."; errorEl.classList.remove("hidden"); return; }
    const saved = gLocal().seats[code];
    if (saved) { gResumeSeat(code); return; }
    gOpenPick(code);
  });
  document.querySelectorAll("[data-create]").forEach(button => button.addEventListener("click", async () => {
    document.querySelectorAll("[data-create]").forEach(b => { b.disabled = true; });
    try {
      const result = await gCall("create", { scenario: button.dataset.create });
      gSaveLocal(d => { d.fac[result.code] = result.facKey; });
      gOpenFacilitator(result.code, result.facKey);
    } catch (err) {
      const errorEl = $("gCreateError");
      errorEl.textContent = err.code === "offline" ? "Can't reach the session server. Group sessions need the online address of the Lab." : err.message;
      errorEl.classList.remove("hidden");
      document.querySelectorAll("[data-create]").forEach(b => { b.disabled = false; });
    }
  }));
  document.querySelectorAll("[data-resume-fac]").forEach(b => b.addEventListener("click", () => {
    const code = b.dataset.resumeFac;
    gOpenFacilitator(code, gLocal().fac[code]);
  }));
  document.querySelectorAll("[data-resume-seat]").forEach(b => b.addEventListener("click", () => gResumeSeat(b.dataset.resumeSeat)));
  if (presetCode.length === 6 && !gLocal().seats[presetCode] && !gLocal().fac[presetCode]) setTimeout(() => codeInput.focus(), 50);
}

function gShowEnded(message) {
  G.mode = "ended";
  gStopPolling();
  $("gApp").innerHTML = `
    <section class="stage-card">
      <p class="section-label">SESSION ENDED</p>
      <h3>${gEsc(message || "This session has ended.")}</h3>
      <p><button type="button" class="primary-button" id="gHomeBtn">Back to group sessions</button></p>
    </section>`;
  $("gHomeBtn").addEventListener("click", () => { history.replaceState(null, "", location.pathname); gShowHome(); });
}

/* ---------------- picking a seat ---------------- */

async function gOpenPick(code, message) {
  G.mode = "pick";
  G.code = code;
  gResetRoom();
  gStopPolling();
  $("gApp").innerHTML = `<section class="stage-card"><p>Looking for room ${gEsc(code)}…</p></section>`;
  let snap;
  try { snap = gMerge(await gCall("poll")); }
  catch (err) {
    if (err.code === "room_closed" || err.code === "no_room") { gShowHome(err.code === "no_room" ? `Room ${code} wasn't found. Check the code with your facilitator.` : "That session has ended."); return; }
    gShowHome(err.code === "offline" ? "Can't reach the session server. Check the connection, or open the Lab from its web address." : err.message);
    return;
  }
  if (!gEnsemble() && !gGroup()) { gShowHome("This room uses an exercise this page doesn't have. Reload the page and try again."); return; }
  const seatList = gSeatList();
  const exerciseLabel = gEnsemble() ? `${G.ens.exercise} · ${G.ens.title}` : `${exerciseName(gScenario())} · ${gScenario().title}`;
  const drawPick = (note) => {
    const seats = G.snap.seats;
    $("gApp").innerHTML = `
      <section class="stage-card">
        <p class="section-label">ROOM ${gEsc(code)} · ${gEsc(exerciseLabel.toUpperCase())}</p>
        <h3>Take a seat</h3>
        ${note || message ? `<p class="form-error">${gEsc(note || message)}</p>` : ""}
        <p>Each seat sees its own private notes${gEnsemble() ? " and makes its own decisions" : ""}. Pick one that's open. If all four are taken, join as an observer.</p>
        <label for="gNameInput">Display name (optional, shown to the group)</label>
        <input id="gNameInput" maxlength="30" autocomplete="off" value="${gEsc(G.pickName)}" placeholder="For example: Table 2, or a first name">
        <div class="g-seat-grid">
          ${seatList.map(s => {
            const taken = Boolean(seats[s.id]);
            return `<button type="button" class="g-seat${taken ? " taken" : ""}" data-seat="${s.id}" ${taken ? "disabled" : ""}>
              <span class="g-seat-initials">${gEsc(initials(s.title))}</span>
              <strong>${gEsc(s.title)}</strong>
              <small>${gEsc(s.job)}</small>
              <em>${taken ? "Taken" : "Open"}</em>
            </button>`;
          }).join("")}
          <button type="button" class="g-seat" data-seat="observer">
            <span class="g-seat-initials">OB</span>
            <strong>Observer</strong>
            <small>Watches and takes notes; can join the discussion</small>
            <em>Always open</em>
          </button>
        </div>
        <p class="small-text"><button type="button" class="link-button" id="gPickBack">← Different room code</button></p>
      </section>`;
    $("gNameInput").addEventListener("input", e => { G.pickName = e.target.value; });
    $("gPickBack").addEventListener("click", () => gShowHome());
    document.querySelectorAll("[data-seat]").forEach(b => b.addEventListener("click", async () => {
      document.querySelectorAll("[data-seat]").forEach(x => { x.disabled = true; });
      try {
        const result = await gCall("join", { role: b.dataset.seat, name: G.pickName });
        G.seat = { playerId: result.playerId, playerKey: result.playerKey };
        const taken = seatList.find(s => s.id === result.role);
        gSaveLocal(d => { d.seats[code] = { ...G.seat, role: result.role, title: taken ? taken.title : "Observer" }; });
        gOpenPlayer(code);
      } catch (err) {
        try { gResetRoom(); gMerge(await gCall("poll")); } catch (e) { /* keep the old view */ }
        drawPick(err.message);
      }
    }));
  };
  drawPick();
}

function gResumeSeat(code) {
  const saved = gLocal().seats[code];
  if (!saved) { gOpenPick(code); return; }
  G.seat = { playerId: saved.playerId, playerKey: saved.playerKey };
  gOpenPlayer(code);
}

/* ---------------- shared step rendering ---------------- */

function gStepHTML(step, ctx) {
  const speakers = (step.speakers || []).map(sp => Player.renderSpeaker(sp)).join("");
  const recall = step.recall ? `<div class="recall-grid">${step.recall.map(item =>
    `<div><strong>${item.label}</strong><p>${gEsc(item.value(ctx) || "—")}</p></div>`).join("")}</div>` : "";
  return `
    <p class="section-label">${step.label}</p>
    <h3>${step.title}</h3>
    ${step.inject ? `<div class="inject-banner"><span>INJECT${step.inject.time ? " · " + step.inject.time : ""}</span><p>${step.inject.text}</p></div>` : ""}
    ${speakers}
    ${(step.intro || []).map(p => `<p>${p}</p>`).join("")}
    ${recall}`;
}

function gGroupPromptHTML(step) {
  const group = gGroup();
  const prompt = group && group.steps[step.id] && group.steps[step.id].prompt;
  return prompt ? `<div class="g-prompt"><span>FOR THE GROUP</span><p>${prompt}</p></div>` : "";
}

// Shows an answer (committed or draft) as read-only text.
function gAnswerHTML(step, values, ctx) {
  const parts = (step.fields || []).filter(f => f.id).map(f => {
    const raw = (values || {})[f.id];
    if (f.type === "choice") {
      const opt = f.options.find(o => o.value === raw);
      return `<div class="g-answer-part"><strong>${gEsc(stripTags(f.label || "Choice"))}</strong><p>${opt ? opt.label : "<em>Not chosen yet</em>"}</p></div>`;
    }
    return `<div class="g-answer-part"><strong>${f.label}</strong><p>${raw ? gEsc(raw).replace(/\n/g, "<br>") : "<em>Nothing yet</em>"}</p></div>`;
  });
  return parts.join("");
}

function gResponseHTML(step, ctx) {
  const response = typeof step.response === "function" ? step.response(ctx) : step.response;
  if (!response) return "";
  return `${(response.speakers || []).map(sp => Player.renderSpeaker(sp)).join("")}
    ${response.note ? `<p class="small-text">${response.note}</p>` : ""}`;
}

function gValidate(step, values) {
  const missing = (step.fields || []).some(f => {
    if (!f.id || f.optional) return false;
    const value = (values[f.id] || "").toString().trim();
    return f.type === "choice" ? !value : value.length < (f.min || 1);
  });
  return missing ? (step.errorMessage || "Complete each part before you commit.") : "";
}

function gFieldsHTML(step, values, prefix) {
  return (step.fields || []).map(f => {
    const id = `${prefix}-${step.id}-${f.id || ""}`;
    if (f.type === "heading") return `<h4>${f.text}</h4>`;
    if (f.type === "note") return `<p class="small-text">${f.text}</p>`;
    if (f.type === "choice") {
      return `${f.label ? `<p class="choice-label">${f.label}</p>` : ""}
        <div class="choice-grid" role="group" data-field="${f.id}">
          ${f.options.map(o => `<button type="button" class="history-choice choice-option${values[f.id] === o.value ? " selected" : ""}" data-value="${gEsc(o.value)}" aria-pressed="${values[f.id] === o.value}">${o.label}</button>`).join("")}
        </div>`;
    }
    return `<div class="field-wrap"><label for="${id}">${f.label}</label>
      <textarea id="${id}" rows="${f.rows || 4}" data-field="${f.id}">${gEsc(values[f.id] || "")}</textarea></div>`;
  }).join("");
}

// Wires the inputs inside `box` to `values`; onChange runs after each edit.
function gWireFields(box, values, onChange) {
  box.querySelectorAll(".choice-grid[data-field]").forEach(groupEl => {
    groupEl.querySelectorAll(".choice-option").forEach(b => b.addEventListener("click", () => {
      values[groupEl.dataset.field] = b.dataset.value;
      groupEl.querySelectorAll(".choice-option").forEach(x => {
        const on = x === b;
        x.classList.toggle("selected", on);
        x.setAttribute("aria-pressed", on ? "true" : "false");
      });
      onChange();
    }));
  });
  box.querySelectorAll("textarea[data-field]").forEach(t => t.addEventListener("input", () => {
    values[t.dataset.field] = t.value;
    onChange();
  }));
}

/* ---------------- the discussion ---------------- */

function gFeedHTML(stepIndex) {
  const stepTitles = gEnsemble() ? G.ens.stepList.map(s => s.title) : gScenario().steps.map(s => s.title);
  const posts = (G.snap.posts || []).filter(p => G.feedAll || p.step === stepIndex);
  if (!posts.length) return `<p class="small-text g-feed-empty">${G.feedAll ? "No messages yet." : "No messages on this step yet. Say what you know."}</p>`;
  let lastStep = -1;
  return posts.map(p => {
    const header = G.feedAll && p.step !== lastStep
      ? `<p class="g-feed-step">${gEsc(stripTags(stepTitles[p.step] || ""))}</p>` : "";
    lastStep = p.step;
    const mine = G.seat && p.by === G.seat.playerId;
    return `${header}<div class="g-post${mine ? " mine" : ""}${p.role === "facilitator" ? " fac" : ""}">
      <div class="g-post-who"><strong>${gEsc(gSeatName(p.role))}</strong>${p.name ? ` <span>${gEsc(p.name)}</span>` : ""}<time>${gTime(p.at)}</time></div>
      <p>${gEsc(p.text).replace(/\n/g, "<br>")}</p>
    </div>`;
  }).join("");
}

function gDiscussionShell() {
  return `
    <section class="stage-card g-discussion">
      <div class="g-side-head">
        <p class="section-label">TEAM DISCUSSION</p>
        <label class="g-toggle"><input type="checkbox" id="gFeedAll" ${G.feedAll ? "checked" : ""}> All steps</label>
      </div>
      <div class="g-feed" id="gFeed" aria-live="polite"></div>
      <label for="gPostInput" class="visually-hidden">Message to the team</label>
      <textarea id="gPostInput" rows="3" maxlength="600" placeholder="Message the team. Enter sends; Shift+Enter for a new line."></textarea>
      <button type="button" class="primary-button g-send" id="gSendBtn">Send</button>
    </section>`;
}

function gWireDiscussion(sendAction) {
  const input = $("gPostInput");
  const send = async () => {
    const text = input.value.trim();
    if (!text) return;
    const button = $("gSendBtn");
    button.disabled = true;
    try {
      await sendAction(text);
      input.value = "";
      await gRefresh();
      gRender();
    } catch (err) { gHandleError(err, false); }
    finally { button.disabled = false; input.focus(); }
  };
  $("gSendBtn").addEventListener("click", send);
  input.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } });
  $("gFeedAll").addEventListener("change", e => { G.feedAll = e.target.checked; G.lastFeedCount = -1; gRender(); });
}

function gUpdateFeed(stepIndex) {
  const feed = $("gFeed");
  if (!feed) return;
  const nearBottom = feed.scrollHeight - feed.scrollTop - feed.clientHeight < 60;
  if (gSet(feed, gFeedHTML(stepIndex)) && (nearBottom || G.lastFeedCount < 0)) feed.scrollTop = feed.scrollHeight;
  G.lastFeedCount = (G.snap.posts || []).length;
}

function gRosterHTML() {
  const seats = G.snap.seats;
  const byId = Object.fromEntries(G.snap.players.map(p => [p.id, p]));
  const rows = gSeatList().map(s => {
    const holder = byId[seats[s.id]];
    return `<li><span class="g-dot ${holder ? (holder.online ? "on" : "away") : "empty"}"></span>
      <strong>${gEsc(s.title)}</strong> ${holder ? (holder.name ? `<span>${gEsc(holder.name)}</span>` : "") : `<em>open</em>`}</li>`;
  });
  const observers = G.snap.players.filter(p => p.role === "observer");
  if (observers.length) rows.push(`<li><span class="g-dot on"></span><strong>Observers</strong> <span>${observers.length}</span></li>`);
  return `<ul class="g-roster">${rows.join("")}</ul>`;
}

/* ---------------- the player's screen ---------------- */

function gOpenPlayer(code) {
  G.mode = "player";
  G.code = code;
  gResetRoom();
  history.replaceState(null, "", `${location.pathname}?code=${code}`);
  $("gApp").innerHTML = `
    <div class="g-bar">
      <span class="g-bar-code">Room <strong>${gEsc(code)}</strong></span>
      <span class="role-pill" id="gSeatPill"></span>
      <span class="g-connection" id="gConnection">Connecting…</span>
      <button type="button" class="link-button" id="gLeave">Leave</button>
    </div>
    <div class="exercise-progress" id="gProgress"></div>
    <div class="g-layout">
      <div class="g-main" id="gMain"><section class="stage-card"><p>Loading the room…</p></section></div>
      <aside class="g-side">
        <section class="stage-card g-private" id="gPrivate"></section>
        ${gDiscussionShell()}
        <section class="stage-card"><p class="section-label">WHO'S HERE</p><div id="gRoster"></div>
          <div id="gSeatChange"></div></section>
      </aside>
    </div>
    <div class="g-toast hidden" id="gToast" role="status"></div>`;
  $("gLeave").addEventListener("click", () => {
    if (!confirm("Leave this room? You can rejoin with the code, and your seat stays yours until the facilitator frees it.")) return;
    gStopPolling();
    history.replaceState(null, "", location.pathname);
    gShowHome();
  });
  gWireDiscussion(text => gCall("post", { text, step: G.snap ? G.snap.state.step : 0 }));
  gStartPolling();
}

function gProgressHTML(scenario, state, commits) {
  const total = scenario.steps.length;
  const step = state.step;
  const label = state.phase === "lobby" ? "<strong>Waiting to start.</strong> The facilitator opens the first step."
    : state.phase === "done" ? "<strong>Session complete.</strong> The group AAR is below."
    : `<strong>Step ${step + 1} of ${total}:</strong> ${gEsc(stripTags(scenario.steps[step].title))}`;
  return `<div class="progress-text"><span class="progress-now">${label}</span><span class="progress-left">${gEsc(exerciseName(scenario))} · ${gEsc(scenario.title)}</span></div>
    <div class="progress-track">${scenario.steps.map((s, i) => `<span class="progress-seg${commits[s.id] || state.phase === "done" ? " done" : ""}${state.phase === "play" && i === step ? " current" : ""}"></span>`).join("")}</div>`;
}

function gRenderPlayer() {
  const snap = G.snap;
  const { scenario, ctx, feedback } = gBuild();
  const group = gGroup();
  const state = snap.state;
  const role = gMyRole();
  const me = gMe();

  gSet($("gSeatPill"), `You are ${gEsc(gSeatName(role))}${me && me.name ? " · " + gEsc(me.name) : ""}`);
  gSet($("gProgress"), gProgressHTML(scenario, state, snap.commits));
  gSet($("gRoster"), gRosterHTML());

  // Seat change: to an open seat, or to observer.
  const open = group.seats.filter(s => !snap.seats[s.id]);
  gSet($("gSeatChange"), `<label class="small-text" for="gSeatSelect">Change seat</label>
    <select id="gSeatSelect"><option value="">Keep my seat</option>
      ${open.map(s => `<option value="${s.id}">${gEsc(s.title)}</option>`).join("")}
      ${role !== "observer" ? `<option value="observer">Observer</option>` : ""}
    </select>`) && $("gSeatSelect").addEventListener("change", async e => {
      if (!e.target.value) return;
      try {
        const r = await gCall("seat", { role: e.target.value });
        gSaveLocal(d => { if (d.seats[G.code]) d.seats[G.code].role = r.role; });
        await gRefresh();
        gRender();
      } catch (err) { gHandleError(err, false); G.snap && gRender(); }
    });

  // Private notes: the role card, plus this step's note.
  const step = scenario.steps[state.step];
  const seat = gSeatInfo(role);
  const card = seat ? seat.card : group.observerCard;
  const stepNote = state.phase === "play" && step ? gStepNote(step.id, role, ctx) : "";
  gSet($("gPrivate"), `
    <p class="section-label">ONLY YOU CAN SEE THIS</p>
    <h3>${gEsc(seat ? seat.title : "Observer")}</h3>
    ${seat ? `<p class="character-role">${gEsc(seat.job)}</p>` : ""}
    ${card.map(p => `<p>${p}</p>`).join("")}
    ${stepNote ? `<div class="g-step-note"><span>THIS STEP</span><p>${stepNote}</p></div>` : ""}`);

  gUpdateFeed(state.step);

  const main = $("gMain");
  if (state.phase === "lobby") {
    gSet(main, `
      <section class="stage-card g-wait"><p class="section-label">WAITING TO START</p>
        <h3>You're in. The facilitator will open the first step.</h3>
        <p>While you wait, read the situation below and your private notes. Don't share your notes word for word; say what your character would say.</p></section>
      ${gSituationHTML(scenario, true)}`);
    return;
  }
  if (state.phase === "done") {
    gRenderAAR(main, false);
    return;
  }

  const commit = snap.commits[step.id];
  const decider = gIsDecider();
  const revealed = Boolean(state.revealed && state.revealed[step.id]);
  const isFinal = Boolean(step.final);
  const key = JSON.stringify([state.step, Boolean(commit), revealed, decider, isFinal, commit && commit.at]);

  if (main._key !== key) {
    main._key = key;
    let body = "";
    if (isFinal) {
      const mine = gLocal().reflections[G.code] || {};
      body = `
        ${gGroupPromptHTML(step)}
        <div id="gReflectBox">${gFieldsHTML(step, mine, "r")}</div>
        <button type="button" class="primary-button" id="gReflectSave">Save on this screen</button>
        <p class="small-text" id="gReflectNote">Your journal is saved only in this browser. The facilitator ends the session to show the group AAR.</p>`;
    } else if (commit) {
      body = `
        <div class="g-committed"><span>COMMITTED BY MAJ ELLIS · ${gTime(commit.at)}</span>${gAnswerHTML(step, commit.values, ctx)}</div>
        <div class="g-response">${gResponseHTML(step, ctx)}</div>
        ${revealed && feedback[step.id] ? `<div class="feedback">${feedbackHTML(feedback[step.id])}</div>`
          : `<p class="small-text g-hold">The facilitator will show the feedback when the group is ready to talk about it.</p>`}
        <p class="small-text g-hold">Waiting for the facilitator to open the next step.</p>`;
    } else if (decider) {
      const values = G.drafts[step.id] = G.drafts[step.id] || {};
      body = `
        ${gGroupPromptHTML(step)}
        <p class="g-decider-note">You're MAJ Ellis. Hear the team out, then commit the decision. Everyone sees your draft as you type.</p>
        <div id="gDeciderBox">${gFieldsHTML(step, values, "d")}</div>
        <button type="button" class="primary-button" id="gCommitBtn">${gEsc(step.submitLabel || "Commit")} for the group</button>
        <p class="form-error hidden" role="alert" id="gCommitError"></p>`;
    } else {
      body = `
        ${gGroupPromptHTML(step)}
        <div class="g-draft"><span>MAJ ELLIS'S DRAFT <em id="gDraftWhen"></em></span><div id="gDraftBody"></div></div>`;
    }
    main.innerHTML = `
      <section class="stage-card g-step">${gStepHTML(step, ctx)}${body}</section>
      ${gEarlierHTML(scenario, ctx, feedback, state.step)}
      ${gSituationHTML(scenario, false)}`;
    main._g = null;

    if (isFinal) {
      const mine = { ...(gLocal().reflections[G.code] || {}) };
      gWireFields($("gReflectBox"), mine, () => {});
      $("gReflectSave").addEventListener("click", () => {
        gSaveLocal(d => { d.reflections[G.code] = mine; });
        $("gReflectNote").textContent = "Saved on this screen. Only you can see it.";
      });
    } else if (!commit && decider) {
      const values = G.drafts[step.id];
      gWireFields($("gDeciderBox"), values, () => gQueueDraft(state.step, values));
      $("gCommitBtn").addEventListener("click", async () => {
        const problem = gValidate(step, values);
        const errorEl = $("gCommitError");
        if (problem) { errorEl.textContent = problem; errorEl.classList.remove("hidden"); return; }
        if (!confirm("Commit this decision for the whole group? Once it's committed, only the facilitator can reopen it.")) return;
        $("gCommitBtn").disabled = true;
        try {
          await gCall("commit", { step: state.step, stepId: step.id, values });
          await gRefresh();
          gRender();
        } catch (err) {
          errorEl.textContent = err.message;
          errorEl.classList.remove("hidden");
          $("gCommitBtn").disabled = false;
        }
      });
    }
  }

  // The live draft, for everyone except the Ellis player.
  if (!commit && !decider && !isFinal) {
    const draft = snap.draft && snap.draft.step === state.step ? snap.draft : null;
    gSet($("gDraftBody"), draft ? gAnswerHTML(step, draft.values, ctx) : `<p class="small-text">${snap.seats[group.decider] ? "MAJ Ellis hasn't started typing." : "Nobody has the MAJ Ellis seat yet."}</p>`);
    const when = $("gDraftWhen");
    if (when) when.textContent = draft ? (snap.now - draft.at < 8000 ? "· typing…" : `· updated ${gTime(draft.at)}`) : "";
  }
}

function gQueueDraft(stepIndex, values) {
  clearTimeout(G.draftTimer);
  G.draftTimer = setTimeout(() => { gCall("draft", { step: stepIndex, values }).catch(() => {}); }, 900);
}

function gEarlierHTML(scenario, ctx, feedback, currentIndex) {
  const done = scenario.steps.filter((s, i) => i < currentIndex && G.snap.commits[s.id]);
  if (!done.length) return "";
  return `<details class="stage-card g-earlier"><summary>Earlier decisions (${done.length})</summary>
    ${done.map(s => `<div class="g-earlier-step"><p class="section-label">${s.label}</p><h4>${s.title}</h4>
      ${gAnswerHTML(s, G.snap.commits[s.id].values, ctx)}
      ${G.snap.state.revealed && G.snap.state.revealed[s.id] && feedback[s.id] ? `<div class="feedback">${feedbackHTML(feedback[s.id])}</div>` : ""}
    </div>`).join("")}
  </details>`;
}

function gSituationHTML(scenario, open) {
  return `<details class="stage-card g-situation"${open ? " open" : ""}><summary>The situation</summary>
    <p class="section-label">SITUATION</p>
    ${scenario.situation.map(p => `<p>${p}</p>`).join("")}
    ${(scenario.context || []).map(block => Player.renderContext(block)).join("")}
  </details>`;
}

/* ---------------- the facilitator's screen ---------------- */

function gOpenFacilitator(code, facKey) {
  G.mode = "facilitator";
  G.code = code;
  G.facKey = facKey;
  gResetRoom();
  history.replaceState(null, "", location.pathname);
  const joinUrl = `${location.origin}${location.pathname}?code=${code}`;
  $("gApp").innerHTML = `
    <section class="stage-card g-fac-head">
      <div>
        <p class="section-label">FACILITATOR · ROOM CODE</p>
        <div class="g-code-big">${gEsc(code)}</div>
        <p class="small-text">Players open <strong>${gEsc(joinUrl.replace(/^https?:\/\//, "").replace(/\?.*$/, ""))}</strong> and enter the code, or use the join link.</p>
      </div>
      <div class="g-fac-share">
        <input id="gJoinUrl" readonly value="${gEsc(joinUrl)}" aria-label="Join link">
        <button type="button" class="secondary-button" id="gCopyLink">Copy join link</button>
        <span class="g-connection" id="gConnection">Connecting…</span>
      </div>
    </section>
    <div class="exercise-progress" id="gProgress"></div>
    <section class="stage-card g-controls" id="gControls"></section>
    <div class="g-layout">
      <div class="g-main" id="gMain"></div>
      <aside class="g-side">
        <section class="stage-card"><p class="section-label">SEATS</p><div id="gSeats"></div></section>
        ${gDiscussionShell()}
      </aside>
    </div>
    <section class="stage-card g-danger">
      <p class="section-label">WHEN YOU'RE DONE</p>
      <p>Closing the room erases its messages and answers from the server and ends it for everyone. Show the AAR first if you want it.</p>
      <button type="button" class="secondary-button" id="gCloseRoom">Close the room</button>
      <button type="button" class="link-button" id="gFacHome">Leave this screen (the room stays open)</button>
    </section>
    <div class="g-toast hidden" id="gToast" role="status"></div>`;
  $("gCopyLink").addEventListener("click", async () => {
    const input = $("gJoinUrl");
    try { await navigator.clipboard.writeText(input.value); gToast("Join link copied."); }
    catch (e) { input.select(); document.execCommand && document.execCommand("copy"); gToast("Join link selected. Copy it with Ctrl+C."); }
  });
  $("gCloseRoom").addEventListener("click", async () => {
    if (!confirm("Close the room for everyone and erase its messages and answers? This can't be undone.")) return;
    try { await gCall("control", { type: "close" }); } catch (err) { /* already closed */ }
    gForgetRoom();
    gShowEnded("You closed the room. Its messages and answers were erased.");
  });
  $("gFacHome").addEventListener("click", () => { gStopPolling(); gShowHome(); });
  gWireDiscussion(text => gCall("control", { type: "post", text, step: G.snap ? G.snap.state.step : 0 }));
  gStartPolling();
}

async function gControl(type, extra = {}) {
  const stepCount = gEnsemble() ? G.ens.stepList.length : gScenario().steps.length;
  try {
    gMerge(await gCall("control", { type, stepCount, since: G.cursor, haveView: G.ensHash, ...extra }));
    gRender();
  } catch (err) { gHandleError(err, false); }
}

function gRenderFacilitator() {
  const snap = G.snap;
  const { scenario, ctx, feedback } = gBuild();
  const group = gGroup();
  const state = snap.state;
  const step = scenario.steps[state.step];
  const commit = step && snap.commits[step.id];
  const revealed = Boolean(step && state.revealed && state.revealed[step.id]);
  const last = state.step >= scenario.steps.length - 1;

  gSet($("gProgress"), gProgressHTML(scenario, state, snap.commits));

  // Seats and who holds them.
  const byId = Object.fromEntries(snap.players.map(p => [p.id, p]));
  gSet($("gSeats"), `<ul class="g-roster">${group.seats.map(s => {
      const holder = byId[snap.seats[s.id]];
      return `<li><span class="g-dot ${holder ? (holder.online ? "on" : "away") : "empty"}"></span>
        <strong>${gEsc(s.title)}</strong> ${holder ? `${holder.name ? `<span>${gEsc(holder.name)}</span>` : ""}${holder.online ? "" : " <em>away</em>"}
        <button type="button" class="link-button g-free" data-free="${s.id}">Free seat</button>` : "<em>open</em>"}</li>`;
    }).join("")}
    <li><span class="g-dot on"></span><strong>Observers</strong> <span>${snap.players.filter(p => p.role === "observer").length}</span></li></ul>
    <p class="small-text">"Free seat" lets someone else take it, for example if a player's computer restarts and they rejoin.</p>`)
    && document.querySelectorAll("[data-free]").forEach(b => b.addEventListener("click", () => {
      if (confirm(`Free the ${gSeatName(b.dataset.free)} seat? Whoever has it becomes an observer.`)) gControl("free", { role: b.dataset.free });
    }));

  gUpdateFeed(state.step);

  // Controls.
  let controls;
  const seated = group.seats.filter(s => snap.seats[s.id]).length;
  if (state.phase === "lobby") {
    controls = `<p><strong>${snap.players.length} joined, ${seated} of 4 seats taken.</strong> ${snap.seats[group.decider] ? "" : "Someone needs the MAJ Ellis seat to commit decisions."}</p>
      <button type="button" class="primary-button" data-ctl="start">Start: open the first step</button>
      <p class="small-text">Open seats are fine: their private notes show on your screen, so you can read them aloud when they matter.</p>`;
  } else if (state.phase === "done") {
    controls = `<p><strong>The group AAR is showing on every screen.</strong></p>
      <button type="button" class="secondary-button" data-ctl="reopen">Go back to the last step</button>`;
  } else {
    const nextLabel = last ? "End and show the AAR" : `Open step ${state.step + 2}: ${stripTags(scenario.steps[state.step + 1].title)}`;
    controls = `
      <div class="g-ctl-row">
        <button type="button" class="secondary-button" data-ctl="prev" ${state.step === 0 ? "disabled" : ""}>← Back a step</button>
        ${step.final ? "" : `<button type="button" class="secondary-button" data-ctl="reveal" ${!commit || revealed ? "disabled" : ""}>${revealed ? "Feedback is showing" : "Show the feedback to everyone"}</button>
        <button type="button" class="secondary-button" data-ctl="unlock" ${!commit ? "disabled" : ""}>Let Ellis change the answer</button>`}
        <button type="button" class="primary-button" data-ctl="next">${gEsc(nextLabel)} →</button>
      </div>
      <p class="small-text">${step.final ? "Everyone writes their own journal on their own screen. End the session when they're done."
        : commit ? (revealed ? "Talk through the feedback, then open the next step." : "Ellis has committed. Talk it through, then show the feedback.")
        : "The team is discussing. Ellis commits when ready."}</p>`;
  }
  const ctlKey = controls;
  if (gSet($("gControls"), controls)) {
    $("gControls").querySelectorAll("[data-ctl]").forEach(b => b.addEventListener("click", () => {
      const t = b.dataset.ctl;
      if (t === "start") gControl("start");
      else if (t === "reopen") gControl("reopen");
      else if (t === "prev") gControl("goto", { step: state.step - 1 });
      else if (t === "reveal") gControl("reveal", { stepId: step.id });
      else if (t === "unlock") { if (confirm("Reopen this decision so Ellis can change it? The feedback is hidden again until you show it.")) gControl("unlock", { stepId: step.id }); }
      else if (t === "next") {
        if (last) { if (confirm("End the session and show the group AAR on every screen?")) gControl("end"); return; }
        if (!commit && !step.final && !confirm("Ellis hasn't committed this decision yet. Move on anyway? The AAR will show it as skipped.")) return;
        gControl("goto", { step: state.step + 1 });
      }
    }));
  }
  void ctlKey;

  const main = $("gMain");
  if (state.phase === "lobby") {
    gSet(main, `<section class="stage-card"><p class="section-label">BEFORE YOU START</p>
        <h3>Waiting for players</h3>
        <p>Share the code. Each player picks a seat; extra people can join as observers. When the seats you need are filled, start the session.</p>
        <p><strong>How each step runs:</strong> you open the step, the team talks it through in the discussion box (or out loud, if you're in one room), MAJ Ellis's player commits the decision, you show the feedback, and then you open the next step.</p>
      </section>
      ${gAllNotesHTML(null, ctx)}
      ${gSituationHTML(scenario, false)}`);
    return;
  }
  if (state.phase === "done") { gRenderAAR(main, true); return; }

  const draft = snap.draft && snap.draft.step === state.step ? snap.draft : null;
  const answer = commit
    ? `<div class="g-committed"><span>COMMITTED BY MAJ ELLIS · ${gTime(commit.at)}</span>${gAnswerHTML(step, commit.values, ctx)}</div>
       <div class="g-response">${gResponseHTML(step, ctx)}</div>
       ${feedback[step.id] ? `<div class="feedback${revealed ? "" : " g-fac-only"}">${revealed ? "" : `<p class="g-fac-flag">Only you see this until you show it.</p>`}${feedbackHTML(feedback[step.id])}</div>` : ""}`
    : step.final ? `<p>Each player is writing a private journal entry on their own screen.</p>`
    : `<div class="g-draft"><span>MAJ ELLIS'S DRAFT ${draft ? (snap.now - draft.at < 8000 ? "· typing…" : "· updated " + gTime(draft.at)) : ""}</span>
        ${draft ? gAnswerHTML(step, draft.values, ctx) : `<p class="small-text">${snap.seats[group.decider] ? "Nothing typed yet." : "Nobody has the MAJ Ellis seat."}</p>`}</div>`;
  gSet(main, `
    <section class="stage-card g-step">${gStepHTML(step, ctx)}${gGroupPromptHTML(step)}${answer}</section>
    ${gFactTrackerHTML(step, ctx)}
    ${gAllNotesHTML(step, ctx)}
    ${gEarlierHTML(scenario, ctx, feedback, state.step)}
    ${gSituationHTML(scenario, false)}`);
}

// Every seat's private notes, for the facilitator.
function gAllNotesHTML(step, ctx) {
  const group = gGroup();
  const snap = G.snap;
  return `<section class="stage-card"><p class="section-label">${step ? "PRIVATE NOTES FOR THIS STEP" : "THE SEATS' ROLE CARDS"}</p>
    <p class="small-text">Each player sees only their own. ${step ? "Open seats are marked: read their lines aloud if the team needs them." : ""}</p>
    <div class="g-notes">${group.seats.map(s => {
      const note = step ? gStepNote(step.id, s.id, ctx) : s.card.map(p => `<p>${p}</p>`).join("");
      if (!note) return "";
      return `<div class="g-note${snap.seats[s.id] ? "" : " open-seat"}"><strong>${gEsc(s.title)}${snap.seats[s.id] ? "" : " · open seat"}</strong>${step ? `<p>${note}</p>` : note}</div>`;
    }).join("")}</div></section>`;
}

/* ---------------- what came out in discussion ---------------- */

function gFactStatus(fact, ctx) {
  const group = gGroup();
  const scenario = gScenario();
  const stepIndex = scenario.steps.findIndex(s => s.id === fact.step);
  const holder = group.factHolder(fact, ctx);
  const commit = G.snap.commits[fact.step];
  const posts = (G.snap.posts || []).filter(p => p.step === stepIndex && has(p.text, fact.words));
  const before = posts.filter(p => !commit || p.at <= commit.at);
  const fromHolder = before.some(p => p.role === holder);
  return { holder, seated: Boolean(G.snap.seats[holder]), surfaced: before.length > 0, fromHolder, afterOnly: !before.length && posts.length > 0 };
}

function gFactTrackerHTML(step, ctx) {
  const group = gGroup();
  const facts = group.facts.filter(f => f.step === step.id);
  if (!facts.length) return "";
  return `<section class="stage-card"><p class="section-label">WHAT ONLY ONE SEAT KNOWS ON THIS STEP</p>
    <ul class="checklist">${facts.map(f => {
      const s = gFactStatus(f, ctx);
      return `<li class="${s.surfaced ? "yes" : "no"}"><strong>${s.surfaced ? "Came out" : "Not yet"}</strong> ${gEsc(f.label)}${s.seated ? "" : " <em>(open seat: read it aloud if you want it in play)</em>"}</li>`;
    }).join("")}</ul>
    <p class="small-text">Checked by keywords in the discussion box, so a point made out loud won't show here.</p></section>`;
}

/* ---------------- the group AAR ---------------- */

function gRenderAAR(main, facilitator) {
  const mine = facilitator ? {} : (gLocal().reflections[G.code] || {});
  const { scenario, ctx } = gBuild({ reflection: { holdOn: mine.holdOn || "", trust: mine.trust || "" } });
  const group = gGroup();
  const snap = G.snap;
  const key = JSON.stringify([snap.state.phase, Object.keys(snap.commits).length, (snap.posts || []).length, facilitator, mine.holdOn || ""]);
  if (main._aar === key) return;
  main._aar = key;
  main._g = null; main._key = null;

  let aar = "";
  try { aar = scenario.aar(ctx); } catch (e) { aar = `<p>The decision summary couldn't be built because some decisions were skipped.</p>`; }

  // Who spoke on each step, and whether Ellis heard from the team first.
  const seatIds = group.seats.map(s => s.id);
  const decisionSteps = scenario.steps.filter(s => !s.final);
  const rows = decisionSteps.map(s => {
    const index = scenario.steps.indexOf(s);
    const commit = snap.commits[s.id];
    const posts = (snap.posts || []).filter(p => p.step === index);
    const counts = seatIds.map(id => posts.filter(p => p.role === id).length);
    const heard = new Set(posts.filter(p => p.role !== group.decider && seatIds.includes(p.role) && (!commit || p.at <= commit.at)).map(p => p.role));
    const opened = (snap.state.stepOpenedAt || {})[index];
    const time = commit && opened ? gMinutes(commit.at - opened) : "";
    return `<tr><td>${s.title}</td>${counts.map(c => `<td>${c || "–"}</td>`).join("")}
      <td>${commit ? `${heard.size} of ${seatIds.filter(id => id !== group.decider && snap.seats[id]).length}${time ? ` · ${time}` : ""}` : "Skipped"}</td></tr>`;
  }).join("");

  const facts = group.facts.map(f => {
    const st = gFactStatus(f, ctx);
    const committed = Boolean(snap.commits[f.step]);
    const label = !committed ? "Step skipped" : st.surfaced ? (st.fromHolder ? "Came out before Ellis decided" : "Came out before Ellis decided (not from the holder)") : st.afterOnly ? "Came out after Ellis decided" : "Didn't come out in the discussion box";
    return `<li class="${st.surfaced ? "yes" : "no"}"><strong>${gEsc(label)}</strong> ${gEsc(f.label)}</li>`;
  }).join("");

  const groupPanel = `
    <section class="stage-card g-aar-group">
      <p class="section-label">HOW THE GROUP WORKED</p>
      <p>Messages in the discussion box at each decision, by seat, and how many seated captains MAJ Ellis heard from before committing.</p>
      <div class="table-wrap"><table class="ref-table">
        <thead><tr><th>Decision</th>${group.seats.map(s => `<th>${gEsc(s.title.replace(/^(MAJ|CPT) \w+ /, "$1 "))}</th>`).join("")}<th>Heard before deciding</th></tr></thead>
        <tbody>${rows}</tbody></table></div>
      <p class="section-label">WHAT ONLY ONE SEAT KNEW</p>
      <ul class="checklist">${facts}</ul>
      <p class="small-text">Checked by keywords in typed messages. If your group talked out loud, use these as questions: did this come out, and when?</p>
      <div class="feedback-principle"><strong>For the debrief</strong>
        <p>Which piece of information would have changed a decision if Ellis had heard it sooner? Whose job was it to ask, and whose to say it?</p></div>
    </section>`;

  const notes = `
    <details class="stage-card g-earlier"><summary>What each seat knew (all private notes)</summary>
      ${group.seats.map(s => `<div class="g-earlier-step"><h4>${gEsc(s.title)}</h4>${s.card.map(p => `<p>${p}</p>`).join("")}
        ${scenario.steps.filter(st => !st.final).map(st => { const n = gStepNote(st.id, s.id, ctx); return n ? `<p><strong>${stripTags(st.title)}:</strong> ${n}</p>` : ""; }).join("")}</div>`).join("")}
    </details>`;

  main.innerHTML = `
    <section class="stage-card summary-card">
      <p class="section-label">GROUP AAR · ${gEsc(exerciseName(scenario).toUpperCase())} · ${gEsc(scenario.title.toUpperCase())}</p>
      <p class="small-text">The decision summary below reads as if one person played MAJ Ellis: it's built from what Ellis's player committed for the group.</p>
      <div class="g-aar-body">${aar}</div>
    </section>
    ${groupPanel}
    ${notes}
    ${typeof labReadingsHTML === "function" ? labReadingsHTML("group:" + (snap.scenario || "s07-who-owns-it"), { className: "stage-card" }) : ""}
    ${facilitator ? `<p class="small-text">Players' journal entries stay on their own screens and aren't shown here.</p>` : ""}`;

  // The solo AAR has a reflection card; in a group it shows only this player's own.
  const card = main.querySelector(".g-aar-body .reflection-card");
  if (card && (facilitator || !mine.holdOn)) card.remove();
}

/* ---------------- render dispatcher ---------------- */

function gRender() {
  if (!G.snap) return;
  if (gEnsemble()) {
    if (!G.ens) return;
    if (G.mode === "player") eRenderPlayer();
    else if (G.mode === "facilitator") eRenderFacilitator();
    return;
  }
  if (!gScenario() || !gGroup()) { gShowEnded("This room uses an exercise this page doesn't have."); return; }
  if (G.mode === "player") gRenderPlayer();
  else if (G.mode === "facilitator") gRenderFacilitator();
}

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(location.search);
  const code = (params.get("code") || "").toUpperCase();
  const local = gLocal();
  if (code && local.seats[code]) gResumeSeat(code);
  else gShowHome();
});
