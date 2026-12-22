/* Simulated session of What Kim Saw against the local test server.
   Start the server first (npm run local), then: node dev/simulate-kim.mjs
   Checks: private notes stay private, every seat commits its own answer,
   the next step's opening follows what was committed, feedback goes only
   to its own seat, scorecards and closing. */

const BASE = process.env.BASE || "http://localhost:8888";
let failures = 0;
const ok = (cond, label) => { console.log(`${cond ? "PASS" : "FAIL"}  ${label}`); if (!cond) failures++; };
async function call(body) {
  const r = await fetch(`${BASE}/api/room`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  return { status: r.status, ...(await r.json()) };
}

const room = await call({ action: "create", scenario: "g03-what-kim-saw" });
ok(room.ok && room.scenario === "g03-what-kim-saw", `facilitator opens a What Kim Saw room ${room.code}`);
const code = room.code;
const fac = body => call({ ...body, code, facKey: room.facKey });
const as = (p, body) => call({ ...body, code, playerId: p.playerId, playerKey: p.playerKey });
const [ellis, wallace, kim, carter] = await Promise.all(["ellis", "wallace", "kim", "carter"].map(role => call({ action: "join", code, role })));
ok([ellis, wallace, kim, carter].every(p => p.ok && p.role !== "observer"), "four seats join at once");

await fac({ action: "control", type: "start" });
let v = (await as(wallace, { action: "poll" })).ens;
ok(v.steps[0].seats.wallace.note.includes("clerk"), "SFC Wallace sees the note about the clerk's call");
ok(!v.steps[0].seats.kim.note && !JSON.stringify(v).includes("move sections"), "SFC Wallace can't see what PFC Lane told CPT Kim");
v = (await as(carter, { action: "poll" })).ens;
ok(v.steps[0].seats.carter.inject && v.steps[0].seats.carter.inject.text.includes("Administrative Law"), "SGM Carter gets the private inject about the rumor");

await Promise.all([
  as(ellis, { action: "commit", stepId: "thursday", values: { first: "ask", say: "I heard it and didn't come out; that's on me. I'll talk to CPT Kim, make sure someone checks on PFC Lane, then see SFC Wallace." } }),
  as(wallace, { action: "commit", stepId: "thursday", values: { first: "lane", say: "PFC Lane, the date had to be right, but I was wrong to say it that way in front of everyone. I'm sorry." } }),
  as(kim, { action: "commit", stepId: "thursday", values: { first: "ellis", say: "Sir, I saw SFC Wallace correct PFC Lane in front of the bullpen at 1615. PFC Lane was crying in the stairwell and is thinking about asking to move sections." } }),
  as(carter, { action: "commit", stepId: "thursday", values: { first: "ellis", say: "MAJ Ellis, word's already in Admin Law. It's your lead and I'll back you. Make sure someone checks on PFC Lane." } })
]);
const fs = (await fac({ action: "poll" })).ens.steps[0].seats;
ok(["ellis", "wallace", "kim", "carter"].every(s => fs[s].committed && fs[s].feedback), "all four commit and the facilitator sees each seat's feedback");
ok(fs.wallace.feedback.items.some(i => i.label === "BOTH CONVERSATIONS"), "SFC Wallace's feedback credits keeping the standard and owning the tone");

await fac({ action: "control", type: "reveal", stepId: "thursday" });
v = (await as(kim, { action: "poll" })).ens.steps[0].seats;
ok(v.wallace.answer && !v.wallace.feedback && v.kim.feedback, "after the reveal CPT Kim sees SFC Wallace's answer but only CPT Kim's own feedback");

await fac({ action: "control", type: "goto", step: 1 });
v = (await as(ellis, { action: "poll" })).ens.steps[1];
ok(v.inject.text.includes("found PFC Lane") && v.inject.text.includes("CPT Kim told MAJ Ellis"), "step 2's opening follows what each seat did on Thursday");
ok(v.seats.ellis.note.includes("review"), "MAJ Ellis learns about the removed review step privately");
await Promise.all([
  as(ellis, { action: "commit", stepId: "friday", values: { outcome: "informal", say: "The standard was right: that date had to be correct. Yelling in front of the bullpen was not; PFC Lane left the room and is thinking of leaving. I removed your review step, and that's on me. We'll follow up in two weeks." } }),
  as(wallace, { action: "commit", stepId: "friday", values: { process: "both", say: "Sir, I lost my temper and I'm sorry. I'd like the review step back, and I'll train PFC Lane on the docket." } }),
  as(kim, { action: "commit", stepId: "friday", values: { advice: "listen", say: "What do you want? Before you decide, talk to MAJ Ellis or SFC Wallace; it's your call." } }),
  as(carter, { action: "commit", stepId: "friday", values: { stance: "support", say: "SFC Wallace, straight talk: you've done well here since the move, and this can't happen again. I back MAJ Ellis." } })
]);
await fac({ action: "control", type: "goto", step: 2 });
v = (await as(kim, { action: "poll" })).ens.steps[2];
ok(v.inject.text.includes("PFC Lane stayed") && v.inject.text.includes("review of docket notices is back"), "step 3's opening follows Friday's decisions");
await Promise.all([
  as(wallace, { action: "commit", stepId: "later", values: { how: "private", say: "PFC Lane, quick fix: next time compare every name against the charge sheet before it goes out." } }),
  as(ellis, { action: "commit", stepId: "later", values: { follow: "both", say: "SFC Wallace, I saw how you handled the witness list: privately, with a fix. That's the change. Well done." } }),
  as(kim, { action: "commit", stepId: "later", values: { answer: "honest", say: "Honest answer: you're calmer and people notice. PFC Lane still goes quiet when you walk in." } }),
  as(carter, { action: "commit", stepId: "later", values: { close: "recognize", say: "I've noticed the change, SFC Wallace. Keep it up; that's what I expect." } })
]);
await fac({ action: "control", type: "goto", step: 3 });
await Promise.all([ellis, wallace, kim, carter].map(p => as(p, { action: "commit", stepId: "aar", values: { sustain: "Talking privately.", improve: "Come out of the office.", sooner: "That PFC Lane wanted to move." } })));
await fac({ action: "control", type: "end" });

const fe = (await fac({ action: "poll" })).ens;
ok(Object.keys(fe.scorecards).length === 4 && Object.values(fe.scorecards).every(list => list.every(([, seen]) => seen)), "the facilitator sees four scorecards, all seen for these answers");
ok(fe.summaryTitle === "How the section handled it" && fe.groupSummary.includes("SFC Wallace, CPT Kim, SGM Carter, MAJ Ellis"), "the group summary shows who looked after PFC Lane");
v = (await as(kim, { action: "poll" })).ens;
ok(Object.keys(v.scorecards).join() === "kim", "CPT Kim sees only the Kim scorecard");
ok((await fac({ action: "control", type: "close" })).closed, "the facilitator closes the room");
console.log(failures ? `\n${failures} check(s) failed.` : "\nAll checks passed.");
process.exit(failures ? 1 : 0);
