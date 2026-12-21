/* Simulated session of The Surge (every seat decides) against the local
   test server. Start the server first (npm run local), then:
     node dev/simulate-surge.mjs
   Checks: seats, private notes stay private, each seat commits its own
   answer, answers stay hidden until the facilitator shows them, the
   facilitator sees live drafts, feedback goes only to its own seat,
   one seat can be reopened, the AAR scorecards, and closing. */

const BASE = process.env.BASE || "http://localhost:8888";
let failures = 0;
const ok = (cond, label) => { console.log(`${cond ? "PASS" : "FAIL"}  ${label}`); if (!cond) failures++; };

async function call(body) {
  const r = await fetch(`${BASE}/api/room`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const json = await r.json();
  return { status: r.status, ...json };
}

const room = await call({ action: "create", scenario: "g01-the-surge" });
ok(room.ok && room.scenario === "g01-the-surge", `facilitator opens a Surge room ${room.code}`);
const code = room.code;
const fac = body => call({ ...body, code, facKey: room.facKey });
const as = (p, body) => call({ ...body, code, playerId: p.playerId, playerKey: p.playerKey });

const wrongSeat = await call({ action: "join", code, role: "ellis" });
ok(wrongSeat.ok && wrongSeat.role === "observer", "a seat from another exercise becomes an observer");
const [bell, whitaker, nolan, chen, obs] = await Promise.all(["bell", "whitaker", "nolan", "chen", "observer"].map(role => call({ action: "join", code, role, name: role })));
ok([bell, whitaker, nolan, chen, obs].every(p => p.ok), "four seats and an observer join at once");

let v = (await as(nolan, { action: "poll" })).ens;
ok(v && v.title === "The Surge" && v.seats.length === 4, "the player's view names the exercise and its four seats");
ok(v.you === "nolan" && v.card.join(" ").includes("deploying"), "MAJ Nolan sees the Nolan role card");
ok(!JSON.stringify(v).includes("two weekends") && !JSON.stringify(v).includes("hallway"), "MAJ Nolan's view has no one else's private notes in the lobby");

await fac({ action: "control", type: "start" });
v = (await as(nolan, { action: "poll" })).ens;
ok(v.steps.length === 1 && v.steps[0].seats.nolan.note.includes("31"), "step 1: MAJ Nolan sees the private note about 31 actions");
ok(!v.steps[0].seats.whitaker.note && !v.steps[0].seats.bell.note, "step 1: MAJ Nolan can't see LTC Bell's or MAJ Whitaker's notes");
const fv = (await fac({ action: "poll" })).ens;
ok(fv.steps[0].seats.whitaker.note.includes("weekends") && fv.steps[0].seats.bell.note.includes("must-have"), "the facilitator sees every seat's note");
const ov = (await as(obs, { action: "poll" })).ens;
ok(Object.values(ov.steps[0].seats).every(s => !s.note), "an observer sees no private notes");

// Same view isn't sent twice.
const first = await as(chen, { action: "poll" });
const again = await as(chen, { action: "poll", haveView: first.ensHash });
ok(first.ens && again.ens === null && again.ensHash === first.ensHash, "an unchanged view isn't sent again");

// Drafts and commits.
await as(whitaker, { action: "draft", stepId: "call", values: { offer: "two_days", tell: "We worked two weekends and have two reviews due Wednesday." } });
const fd = (await fac({ action: "poll" })).ens.steps[0].seats.whitaker;
ok(fd.draft && fd.draft.values.some(p => (p.text || "").includes("Wednesday")), "the facilitator sees MAJ Whitaker's draft as it's typed");
const nd = (await as(nolan, { action: "poll" })).ens.steps[0].seats.whitaker;
ok(!nd.draft && !nd.answer, "MAJ Nolan can't see MAJ Whitaker's draft");
const wd = (await as(whitaker, { action: "poll" })).ens.steps[0].seats.whitaker;
ok(wd.draft && wd.draft.offer === "two_days", "MAJ Whitaker gets the draft back after a reload");

const incomplete = await as(nolan, { action: "commit", stepId: "call", values: { ask: "both" } });
ok(incomplete.status === 400, "a commit with an empty box is refused");
const badChoice = await as(nolan, { action: "commit", stepId: "call", values: { ask: "everything", tell: "We have 31 actions, not 18." } });
ok(badChoice.status === 400, "a commit with a made-up choice is refused");
const obsCommit = await as(obs, { action: "commit", stepId: "call", values: {} });
ok(obsCommit.status === 403, "an observer can't commit");

const commits = await Promise.all([
  as(bell, { action: "commit", stepId: "call", values: { ask: "What can each of you give, and what would it cost your team?", tell: "The separations are the priority. You'll have the plan by 0730 tomorrow." } }),
  as(whitaker, { action: "commit", stepId: "call", values: { offer: "two_days", tell: "We worked two weekends and have two reviews due Wednesday." } }),
  as(nolan, { action: "commit", stepId: "call", values: { ask: "both", tell: "Honestly we're at 31 pending actions, not 18. We need help with both." } }),
  as(chen, { action: "commit", stepId: "call", values: { offer: "two_week", tell: "Dawson and Flores can do it. I'll confirm with SSG McKenzie by 0730; the training holiday stays." } })
]);
ok(commits.every(c => c.ok), "all four seats commit at the same moment");
const twice = await as(nolan, { action: "commit", stepId: "call", values: { ask: "none", tell: "Changed my mind entirely." } });
ok(twice.status === 409, "a seat can't commit twice");

v = (await as(nolan, { action: "poll" })).ens.steps[0];
ok(v.seats.nolan.answer && !v.seats.whitaker.answer && v.seats.whitaker.committed, "before the feedback, MAJ Nolan sees who committed but not their answers");
ok(!v.seats.nolan.feedback, "before the feedback, MAJ Nolan's own feedback is held back too");
const fs1 = (await fac({ action: "poll" })).ens.steps[0].seats;
ok(fs1.nolan.feedback && fs1.bell.feedback, "the facilitator sees every seat's feedback before showing it");

await fac({ action: "control", type: "reveal", stepId: "call" });
v = (await as(nolan, { action: "poll" })).ens.steps[0];
ok(v.seats.whitaker.answer && v.seats.whitaker.answer.some(p => p.option === "Two people for two days"), "after the feedback, MAJ Nolan sees MAJ Whitaker's answer");
ok(v.seats.nolan.feedback && v.seats.nolan.feedback.items.some(i => i.label === "THE REAL NUMBER" && i.type === "strength"), "MAJ Nolan's feedback credits telling the real number");
ok(!v.seats.whitaker.feedback, "MAJ Nolan doesn't see MAJ Whitaker's feedback");

// Reopen one seat.
await fac({ action: "control", type: "unlock", stepId: "call", role: "chen" });
v = (await as(chen, { action: "poll" })).ens.steps[0];
ok(!v.seats.chen.committed && v.seats.nolan.committed, "the facilitator reopens MAJ Chen's answer only");
const recommit = await as(chen, { action: "commit", stepId: "call", values: { offer: "two_week", tell: "SGT Dawson and SPC Flores; I'll check with my team and confirm by 0730. We promised the training holiday." } });
ok(recommit.ok, "MAJ Chen commits again");

// Step 2: the shared inject is built from step 1.
await fac({ action: "control", type: "goto", step: 1 });
v = (await as(whitaker, { action: "poll" })).ens;
ok(v.steps[1].inject.text.includes("Two people for two days") && v.steps[1].inject.text.includes("Help with both"), "step 2's opening shows what each BJA committed on the call");
ok(v.steps[1].seats.whitaker.inject && v.steps[1].seats.whitaker.inject.text.includes("brigade commander"), "MAJ Whitaker gets a private inject on step 2");
ok(!v.steps[1].seats.nolan.inject, "MAJ Whitaker can't see MAJ Nolan's private inject");
const late = await as(nolan, { action: "commit", stepId: "call", values: { ask: "none", tell: "Too late for this one." } });
ok(late.status === 409, "nobody can commit to a step the room has left");

await Promise.all([
  as(bell, { action: "commit", stepId: "plan", values: { station: "borrow", actions: "split", slide: "yes", message: "Separations come first because the CG needs them closed; station starts Wednesday." } }),
  as(whitaker, { action: "commit", stepId: "plan", values: { commander: "Sir, if we send two people for two days, one review moves to Thursday. Which comes first?", team: "Here's what I know: two people for two days, and you'll hear more by Monday. Thank you for the last two weekends." } }),
  as(nolan, { action: "commit", stepId: "plan", values: { station: "simmons_full", simmons: "It's yours. You decide who works when; call me if anything touches the commander." } }),
  as(chen, { action: "commit", stepId: "plan", values: { send: "volunteers", team: "The training holiday stays. I'm asking for two volunteers for the station." } })
]);
await fac({ action: "control", type: "goto", step: 2 });
v = (await as(bell, { action: "poll" })).ens;
ok(v.steps[2].inject.text.includes("opens tomorrow") && v.steps[2].inject.text.includes("31 pending actions, the number MAJ Nolan gave"), "step 3's opening follows the plan and what MAJ Nolan said");
ok(v.steps[1].seats.nolan.answer, "once the room moves on, last step's answers are visible to all");

await Promise.all([
  as(bell, { action: "commit", stepId: "behind", values: { hart: "Ma'am, we're at 21 of 31 closed and the station opens tomorrow. I need you to approve the two-day slide.", change: "slide" } }),
  as(whitaker, { action: "commit", stepId: "behind", values: { grant: "I don't know yet. I'll tell you by Thursday, and I'm fighting for it.", more: "trade" } }),
  as(nolan, { action: "commit", stepId: "behind", values: { commander: "Sir, those errors are on me. I signed them after midnight.", change: "CPT Bennett takes the separation packets and SSG Simmons gives each one a second look." } }),
  as(chen, { action: "commit", stepId: "behind", values: { friday: "ask", tell: "Thank you; I'll pass that on. Team, they say you're the best out there, and the choice about Friday is yours." } })
]);
await fac({ action: "control", type: "goto", step: 3 });
await Promise.all([bell, whitaker, nolan, chen].map(p => as(p, { action: "commit", stepId: "aar", values: { sustain: "Saying the real number.", improve: "Ask sooner for help.", sooner: "The holiday promise." } })));
await fac({ action: "control", type: "end" });

v = (await as(whitaker, { action: "poll" })).ens;
ok(v.scorecards && Object.keys(v.scorecards).join() === "whitaker", "at the end, MAJ Whitaker sees only the Whitaker scorecard");
ok(v.scorecards.whitaker.every(([, seen]) => seen), "MAJ Whitaker's scorecard shows every behavior seen for these answers");
ok(v.steps[0].seats.nolan.note && v.groupSummary.includes("of 31"), "at the end, everyone sees all private notes and the group summary");
ok(v.steps[3].seats.chen.answer, "at the end, every seat's AAR answers are visible");
const fe = (await fac({ action: "poll" })).ens;
ok(Object.keys(fe.scorecards).length === 4, "the facilitator sees all four scorecards");

const closed = await fac({ action: "control", type: "close" });
ok(closed.closed, "the facilitator closes the room");
ok((await as(nolan, { action: "poll" })).status === 410, "after closing, the room is gone");

console.log(failures ? `\n${failures} check(s) failed.` : "\nAll checks passed.");
process.exit(failures ? 1 : 0);
