/* Simulated group session against the local test server.
   Start the server first (npm run local), then: node dev/simulate.mjs
   Checks: one seat per person even when several grab it at once,
   messages from many players at once all arrive, only the Ellis player
   can commit, a decision can be committed once, keys are checked,
   the facilitator's controls work, and closing erases the room. */

const BASE = process.env.BASE || "http://localhost:8888";
let failures = 0;
const ok = (cond, label) => { console.log(`${cond ? "PASS" : "FAIL"}  ${label}`); if (!cond) failures++; };

async function call(body) {
  const r = await fetch(`${BASE}/api/room`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const json = await r.json();
  return { status: r.status, ...json };
}

const STEPS = ["intent", "who", "talk", "handoff", "call", "review", "reflection"];

const room = await call({ action: "create" });
ok(room.ok && /^[A-Z0-9]{6}$/.test(room.code), `facilitator opens room ${room.code}`);
const code = room.code;
const fac = body => call({ ...body, code, facKey: room.facKey });

// Five people try to take the Ellis seat at the same moment.
const race = await Promise.all([1, 2, 3, 4, 5].map(i => call({ action: "join", code, role: "ellis", name: `Racer ${i}` })));
const winners = race.filter(r => r.ok);
ok(winners.length === 1, `five people grab the Ellis seat at once: ${winners.length} gets it, ${race.filter(r => r.error === "seat_taken").length} are told it's taken`);
const ellis = winners[0];

// The others join the remaining seats, plus two observers, all at once.
const [reed, martinez, kim, obs1, obs2] = await Promise.all([
  call({ action: "join", code, role: "reed", name: "Table 1" }),
  call({ action: "join", code, role: "martinez" }),
  call({ action: "join", code, role: "kim", name: "Sam" }),
  call({ action: "join", code, role: "observer" }),
  call({ action: "join", code, role: "observer", name: "Observer 2" })
]);
ok([reed, martinez, kim, obs1, obs2].every(p => p.ok), "Reed, Martinez, Kim and two observers join at the same time");
const as = (p, body) => call({ ...body, code, playerId: p.playerId, playerKey: p.playerKey });

let snap = await as(obs1, { action: "poll" });
ok(snap.players.length === 6, `the room shows 6 people (${snap.players.length})`);
ok(snap.seats.ellis === ellis.playerId && snap.seats.reed === reed.playerId && snap.seats.kim === kim.playerId, "each seat shows the right person");
ok(snap.players.filter(p => p.role === "observer").length === 2, "the four losers of the Ellis race never joined; two observers listed");

// Keys are checked.
const bad = await call({ action: "post", code, playerId: reed.playerId, playerKey: "wrong", text: "hi" });
ok(bad.status === 403, "a wrong player key is refused");
const badFac = await call({ action: "control", code, facKey: "wrong", type: "start" });
ok(badFac.status === 403, "a wrong facilitator key is refused");
const noRoom = await call({ action: "poll", code: "ZZZZZZ" });
ok(noRoom.status === 404, "an unknown room code is refused");

// Commit before start is refused.
const early = await as(ellis, { action: "commit", step: 0, stepId: "intent", values: { questions: "x" } });
ok(early.status === 409, "Ellis can't commit before the facilitator starts");

await fac({ action: "control", type: "start", stepCount: STEPS.length });

// Everyone talks at once: 4 players x 8 messages, fired together.
const burst = [];
for (const p of [reed, martinez, kim, obs2]) for (let i = 0; i < 8; i++) burst.push(as(p, { action: "post", step: 0, text: `message ${i} from ${p.playerId.slice(0, 4)}` }));
burst.push(as(kim, { action: "post", step: 0, text: "Hart means: hear about it before the CG, the defense or the press." }));
burst.push(fac({ action: "control", type: "post", step: 0, text: "Two minutes, then Ellis commits." }));
const burstResults = await Promise.all(burst);
ok(burstResults.every(r => r.ok), `${burst.length} messages sent at the same moment all succeed`);
snap = await as(reed, { action: "poll" });
ok(snap.messages.length === burst.length, `all ${burst.length} messages are in the feed (${snap.messages.length})`);
ok(snap.messages.some(p => p.role === "facilitator"), "the facilitator's message is in the feed");
ok(snap.messages.find(p => p.text.startsWith("Hart means")).role === "kim", "messages are credited to the seat that sent them");

// Drafts and commits.
const notEllis = await as(reed, { action: "commit", step: 0, stepId: "intent", values: {} });
ok(notEllis.status === 403, "CPT Reed can't commit a decision");
const reedDraft = await as(reed, { action: "draft", step: 0, values: { intent: "x" } });
ok(reedDraft.status === 403, "CPT Reed can't write Ellis's draft");
await as(ellis, { action: "draft", step: 0, values: { questions: "Sir, what does informed mean?", intent: "Purpose ..." } });
snap = await as(martinez, { action: "poll" });
ok(snap.draft && snap.draft.values.questions.startsWith("Sir"), "Ellis's draft shows on CPT Martinez's screen");

const values = {
  intent: { questions: "Sir, what does right look like, and by when do you want to hear?", intent: "Purpose: the CG can trust the result. Done: a charging recommendation in 14 days. Limits: nothing goes to the press or the CG without me." },
  who: { choice: "pair", why: "Martinez has handled records cases before and has the capacity; Reed gets experience as second chair." },
  talk: { text: "Because this one needs someone who has done a records case before. I want you as second chair so you can lead the next one." },
  handoff: { text: "You decide the witness order and the motions response. Anything that reaches the CG comes to me first.", checkins: "Monday and Thursday, 15 minutes. Call me the same day if defense counsel contacts the command." },
  call: { choice: "own", hart: "Sir, that's on me; I'll have an answer within the hour. CPT Martinez is the lead and is on it." },
  review: { choice: "back", text: "Good work. Walk me through it, then you brief COL Hart and I'll back you." }
};
for (let i = 0; i < 6; i++) {
  const id = STEPS[i];
  if (i > 0) await fac({ action: "control", type: "goto", step: i, stepCount: STEPS.length });
  const [a, b] = await Promise.all([
    as(ellis, { action: "commit", step: i, stepId: id, values: values[id] }),
    as(ellis, { action: "commit", step: i, stepId: id, values: values[id] })
  ]);
  ok([a, b].filter(r => r.ok).length === 1, `step ${i + 1} (${id}): a double-click commits once`);
  await fac({ action: "control", type: "reveal", stepId: id });
}
const wrongStep = await as(ellis, { action: "commit", step: 0, stepId: "intent", values: {} });
ok(wrongStep.status === 409, "Ellis can't commit to a step the facilitator has moved past");

// The facilitator reopens a decision; Ellis changes it.
await fac({ action: "control", type: "unlock", stepId: "review" });
snap = await as(kim, { action: "poll" });
ok(!snap.commits.review && !snap.state.revealed.review, "after 'Let Ellis change the answer', the decision is open again and its feedback hidden");
const recommit = await as(ellis, { action: "commit", step: 5, stepId: "review", values: { choice: "questions", text: "Walk me through the two dropped counts?" } });
ok(recommit.ok, "Ellis commits a new answer");

// Seat changes and freeing seats.
const steal = await as(obs1, { action: "seat", role: "kim" });
ok(steal.status === 409, "an observer can't take a seat someone holds");
await fac({ action: "control", type: "free", role: "kim" });
const take = await as(obs1, { action: "seat", role: "kim" });
ok(take.ok && take.role === "kim", "after the facilitator frees CPT Kim's seat, an observer takes it");
snap = await fac({ action: "poll" });
ok(snap.players.find(p => p.id === kim.playerId).role === "observer", "the earlier Kim player is now an observer");
ok(snap.messages.find(p => p.text.startsWith("Hart means")).role === "kim", "their earlier message is still credited to CPT Kim");

await fac({ action: "control", type: "goto", step: 6, stepCount: STEPS.length });
await fac({ action: "control", type: "end" });
snap = await as(reed, { action: "poll" });
ok(snap.state.phase === "done" && Object.keys(snap.commits).length === 6, "the facilitator ends the session; six decisions are on record");

// Load: 6 screens checking for updates every 3 seconds, for 30 seconds.
const t0 = Date.now(); let polls = 0, slow = 0;
await Promise.all([ellis, reed, martinez, obs1, obs2, null].map(async p => {
  for (let i = 0; i < 10; i++) {
    const s = Date.now();
    const r = p ? await as(p, { action: "poll" }) : await fac({ action: "poll" });
    if (!r.ok) failures++;
    if (Date.now() - s > 1000) slow++;
    polls++;
    await new Promise(res => setTimeout(res, 300));
  }
}));
ok(slow === 0, `${polls} update checks from 6 screens, none slower than a second (${Date.now() - t0} ms total)`);

// Closing erases the room.
await fac({ action: "control", type: "close" });
const after = await as(reed, { action: "poll" });
ok(after.status === 410, "after the facilitator closes the room, it's gone for everyone");

console.log(failures ? `\n${failures} check(s) failed` : "\nAll checks passed");
process.exit(failures ? 1 : 0);
