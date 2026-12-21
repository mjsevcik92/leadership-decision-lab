/* Simulated session of The Packet That Went Out Wrong against the local
   test server. Start the server first (npm run local), then:
     node dev/simulate-packet.mjs
   Checks: seats, private notes stay private, every seat commits its
   own answer, the next step's opening follows what was committed,
   feedback goes only to its own seat, scorecards and closing. */

const BASE = process.env.BASE || "http://localhost:8888";
let failures = 0;
const ok = (cond, label) => { console.log(`${cond ? "PASS" : "FAIL"}  ${label}`); if (!cond) failures++; };

async function call(body) {
  const r = await fetch(`${BASE}/api/room`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  return { status: r.status, ...(await r.json()) };
}

const room = await call({ action: "create", scenario: "g02-the-packet" });
ok(room.ok && room.scenario === "g02-the-packet", `facilitator opens a Packet room ${room.code}`);
const code = room.code;
const fac = body => call({ ...body, code, facKey: room.facKey });
const as = (p, body) => call({ ...body, code, playerId: p.playerId, playerKey: p.playerKey });

const [nolan, simmons, bennett, torres] = await Promise.all(["nolan", "simmons", "bennett", "torres"].map(role => call({ action: "join", code, role })));
ok([nolan, simmons, bennett, torres].every(p => p.ok && p.role), "four seats join at once");
const bell = await call({ action: "join", code, role: "bell" });
ok(bell.role === "observer", "a seat from The Surge becomes an observer here");

await fac({ action: "control", type: "start" });
let v = (await as(torres, { action: "poll" })).ens;
ok(v.title === "The Packet That Went Out Wrong" && v.steps[0].seats.torres.note.includes("tracker"), "SGT Torres sees the note about the tracker");
ok(!v.steps[0].seats.nolan.note && !v.steps[0].seats.bennett.note, "SGT Torres can't see MAJ Nolan's or CPT Bennett's notes");
ok(!JSON.stringify(v).includes("push it out tonight"), "nothing of MAJ Nolan's note is in SGT Torres's view");

await Promise.all([
  as(nolan, { action: "commit", stepId: "call", values: { open: "self", say: "Before anything else: I told SGT Torres to push it out Thursday, and I signed it without reading the enclosures. Walk me through what happened." } }),
  as(simmons, { action: "commit", stepId: "call", values: { first: "pull", say: "The packet never came through my quality check; I was at training Thursday afternoon." } }),
  as(bennett, { action: "commit", stepId: "call", values: { tell: "say", say: "I noticed the dates looked off at the legal review and assumed QC would catch it. That's on me too." } }),
  as(torres, { action: "commit", stepId: "call", values: { speak: "own", say: "It was my packet. I flagged the folder in the tracker and sent it anyway." } })
]);
const fs = (await fac({ action: "poll" })).ens.steps[0].seats;
ok(["nolan", "simmons", "bennett", "torres"].every(s => fs[s].committed && fs[s].feedback), "all four commit and the facilitator sees each seat's feedback");
ok(fs.nolan.feedback.items.some(i => i.label === "OWNING YOUR PART FIRST" && i.type === "strength"), "MAJ Nolan's feedback credits owning first");
ok(fs.torres.feedback.items.some(i => i.label === "OWNING YOUR PART"), "SGT Torres's feedback credits owning the packet");

await fac({ action: "control", type: "reveal", stepId: "call" });
v = (await as(bennett, { action: "poll" })).ens.steps[0].seats;
ok(v.torres.answer && !v.torres.feedback && v.bennett.feedback, "after the reveal CPT Bennett sees SGT Torres's answer but only CPT Bennett's own feedback");

await fac({ action: "control", type: "goto", step: 1 });
v = (await as(simmons, { action: "poll" })).ens.steps[1];
ok(v.inject.text.includes("opened the meeting with what MAJ Nolan had done") && v.inject.text.includes("tracker") && v.inject.text.includes("dates had looked off"), "step 2's opening follows what each seat did on Monday");
ok(v.seats.simmons.inject && v.seats.simmons.inject.text.includes("counseling statements"), "SSG Simmons gets the private inject about the records");
ok(!v.seats.torres.inject, "SSG Simmons can't see SGT Torres's inject");

await Promise.all([
  as(nolan, { action: "commit", stepId: "fix", values: { process: "both", commander: "Sir, my office sent you that packet and that's on me. Every packet now gets SSG Simmons' quality check and a checklist two people sign." } }),
  as(simmons, { action: "commit", stepId: "fix", values: { records: "report", nolan: "Sir, I propose a ten-minute sync each morning so taskings come through me." } }),
  as(bennett, { action: "commit", stepId: "fix", values: { own: "own", change: "When the dates don't match I'll stop and verify the enclosures against the Soldier's name." } }),
  as(torres, { action: "commit", stepId: "fix", values: { packet: "push", reply: "Sir, I can't do it right by 1500 without the QC; I propose tomorrow 0900 and I'll route it through SSG Simmons." } })
]);
await fac({ action: "control", type: "goto", step: 2 });
v = (await as(nolan, { action: "poll" })).ens.steps[2];
ok(v.inject.text.includes("signed checklist") && v.inject.text.includes("went out Tuesday morning"), "step 3's opening follows the fix and SGT Torres's choice");

await Promise.all([
  as(nolan, { action: "commit", stepId: "talk", values: { rule: "exceptions", say: "You were right about the direct taskings. Everything comes through you unless the commander needs it in an hour, and then I'll tell you." } }),
  as(simmons, { action: "commit", stepId: "talk", values: { ask: "sync", say: "Could we do a ten-minute sync each morning?" } }),
  as(bennett, { action: "commit", stepId: "talk", values: { answer: "honest", say: "I don't know; talk to SSG Simmons. I initialed it too, so it's not on you alone." } }),
  as(torres, { action: "commit", stepId: "talk", values: { input: "specific", say: "An open flag in the tracker should stop a packet before it leaves." } })
]);
await fac({ action: "control", type: "goto", step: 3 });
await Promise.all([nolan, simmons, bennett, torres].map(p => as(p, { action: "commit", stepId: "aar", values: { sustain: "Owning it early.", improve: "Use the NCO channel.", sooner: "The flag in the tracker." } })));
await fac({ action: "control", type: "end" });

v = (await as(torres, { action: "poll" })).ens;
ok(Object.keys(v.scorecards).join() === "torres" && v.scorecards.torres.every(([, seen]) => seen), "SGT Torres sees only the Torres scorecard, every line seen");
ok(v.groupSummary.includes("Said it in the room") && v.summaryTitle === "How the section answered", "the group summary shows who said their piece on Monday");
const fe = (await fac({ action: "poll" })).ens;
ok(Object.keys(fe.scorecards).length === 4 && fe.scorecards.nolan.every(([, s]) => s) && fe.scorecards.simmons.every(([, s]) => s) && fe.scorecards.bennett.every(([, s]) => s), "the facilitator sees four scorecards, all seen for these answers");

ok((await fac({ action: "control", type: "close" })).closed, "the facilitator closes the room");
console.log(failures ? `\n${failures} check(s) failed.` : "\nAll checks passed.");
process.exit(failures ? 1 : 0);
