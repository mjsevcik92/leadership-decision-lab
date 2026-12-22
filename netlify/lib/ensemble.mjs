/* =========================================
   GROUP EXERCISES WHERE EVERY SEAT DECIDES
   The room server (room-core.mjs) uses this for scenarios listed in
   ENSEMBLES. Each seat commits its own answers at each step, and each
   screen gets a "view" built here for that viewer only:
     - a player sees the shared story, their own private notes, their
       own answers and feedback, and other seats' answers only once the
       facilitator shows the feedback or moves past the step;
     - the facilitator sees everything, live;
     - at the end everyone sees the group AAR, every seat's AAR answers
       and all private notes, plus their own scorecard (the facilitator
       sees all four).
   Answers typed by players are sent as plain text and escaped by the
   page; the scenario's own wording is trusted HTML.
   ========================================= */

import { createHash } from "node:crypto";
import surge from "./scenarios/g01-the-surge.mjs";
import packet from "./scenarios/g02-the-packet.mjs";
import kimSaw from "./scenarios/g03-what-kim-saw.mjs";
import { stripTags } from "./ensemble-kit.mjs";

export const ENSEMBLES = { [surge.id]: surge, [packet.id]: packet, [kimSaw.id]: kimSaw };
export const isEnsemble = (id) => Object.prototype.hasOwnProperty.call(ENSEMBLES, id);
export const seatIds = (id) => ENSEMBLES[id].seats.map(s => s.id);
export const commitId = (stepId, seat) => `${stepId}__${seat}`;

function makeCtx(def, commits, holders) {
  const values = (step, seat) => ((commits[commitId(step, seat)] || {}).values) || {};
  const fieldOf = (step, seat, field) => {
    const st = def.steps.find(s => s.id === step);
    const sd = st && st.seats[seat];
    return sd && (sd.fields || []).find(f => f.id === field);
  };
  return {
    def,
    v: (step, seat, field) => String(values(step, seat)[field] || "").trim(),
    committed: (step, seat) => Boolean(commits[commitId(step, seat)]),
    label: (step, seat, field) => {
      const f = fieldOf(step, seat, field);
      const value = values(step, seat)[field];
      const o = f && (f.options || []).find(x => x.value === value);
      return o ? o.label : "";
    },
    seated: (seat) => Boolean(holders[seat])
  };
}

const resolve = (x, ctx) => (typeof x === "function" ? x(ctx) : x);
function safely(fn, fallback) { try { return fn(); } catch (e) { console.error(e); return fallback; } }

function publicFields(fields) {
  return (fields || []).map(f => ({
    id: f.id, type: f.type, label: f.label || "", rows: f.rows, min: f.min, optional: Boolean(f.optional),
    options: f.options ? f.options.map(o => ({ value: o.value, label: o.label })) : undefined
  }));
}

// A committed answer as label/value pairs. `text` is the player's own words.
function answerParts(fields, values) {
  return (fields || []).filter(f => f.id).map(f => {
    const raw = (values || {})[f.id];
    if (f.type === "choice") {
      const o = (f.options || []).find(x => x.value === raw);
      return { label: f.label || "Choice", option: o ? o.label : "" };
    }
    return { label: f.label, text: raw ? String(raw) : "" };
  });
}

/* Checks a seat's answer before it's stored. Returns an error message or "". */
export function validateCommit(def, stepId, seat, values) {
  const step = def.steps.find(s => s.id === stepId);
  const sd = step && step.seats[seat];
  if (!sd) return "This seat has no decision on this step.";
  const clean = {};
  for (const f of sd.fields || []) {
    if (!f.id) continue;
    const raw = String((values || {})[f.id] == null ? "" : values[f.id]).trim();
    if (f.type === "choice") {
      if (raw && !(f.options || []).some(o => o.value === raw)) return "Pick one of the choices.";
      if (!raw && !f.optional) return "Complete each part before you commit.";
    } else if (!f.optional && raw.length < (f.min || 1)) return "Complete each part before you commit.";
    clean[f.id] = raw;
  }
  return { values: clean };
}

/* Everything one screen needs about the exercise right now. */
export function buildView(def, state, commits, drafts, holders, viewer) {
  const ctx = makeCtx(def, commits, holders);
  const fac = viewer.kind === "facilitator";
  const role = viewer.role || "guest";
  const phase = state.phase || "lobby";
  const done = phase === "done";
  const current = phase === "play" ? state.step : done ? def.steps.length - 1 : -1;
  const revealedMap = state.revealed || {};
  const mySeat = def.seats.find(s => s.id === role);

  const view = {
    id: def.id, exercise: def.exercise, title: def.title, topics: def.topics, minutes: def.minutes, blurb: def.blurb, summaryTitle: def.summaryTitle || "How the group did",
    situation: def.situation, context: def.context,
    seats: def.seats.map(s => ({ id: s.id, person: s.person, title: s.title, job: s.job })),
    stepList: def.steps.map(s => ({ id: s.id, title: stripTags(s.title), final: Boolean(s.final) })),
    you: role,
    card: mySeat ? mySeat.card : def.observerCard,
    steps: []
  };
  if (fac) view.cards = Object.fromEntries(def.seats.map(s => [s.id, s.card]));

  for (let j = 0; j <= current && j < def.steps.length; j++) {
    const step = def.steps[j];
    const revealed = Boolean(revealedMap[step.id]);
    const past = done || j < current;
    const out = {
      id: step.id, index: j, label: step.label, title: step.title, final: Boolean(step.final), revealed,
      inject: safely(() => resolve(step.inject, ctx), null), intro: step.intro || [], prompt: step.prompt || "",
      seats: {}
    };
    for (const seat of def.seats) {
      const sd = step.seats[seat.id];
      if (!sd) continue;
      const mine = seat.id === role;
      const commit = commits[commitId(step.id, seat.id)];
      const entry = { committed: Boolean(commit), at: commit ? commit.at : null };
      if (fac || mine || done) {
        entry.note = safely(() => resolve(sd.note, ctx), "") || "";
        entry.inject = safely(() => resolve(sd.inject, ctx), null);
        entry.fields = publicFields(sd.fields);
        entry.submitLabel = sd.submitLabel || "Commit";
      }
      if (commit && (fac || mine || revealed || past || step.final && done)) {
        entry.answer = answerParts(sd.fields, commit.values);
      }
      if (mine && !commit && j === current && phase === "play") {
        const d = drafts[seat.id];
        entry.draft = d && d.stepId === step.id ? d.values : null;
      }
      if (fac && !commit) {
        const d = drafts[seat.id];
        if (d && d.stepId === step.id) entry.draft = { values: answerParts(sd.fields, d.values), at: d.at };
      }
      if (commit && sd.analyze && (fac || (mine && revealed) || (done && mine))) {
        entry.feedback = safely(() => sd.analyze(ctx), null);
      }
      out.seats[seat.id] = entry;
    }
    view.steps.push(out);
  }

  if (fac || done) view.facts = def.facts.map(f => ({ step: f.step, seat: f.seat, label: f.label, words: f.words }));
  if (done) {
    view.groupSummary = safely(() => def.groupSummary(ctx), "");
    view.debrief = def.debrief || [];
    view.allCards = Object.fromEntries(def.seats.map(s => [s.id, s.card]));
    const cards = {};
    def.seats.forEach(s => {
      if (fac || s.id === role) cards[s.id] = safely(() => def.scorecard(ctx, s.id), []);
    });
    view.scorecards = cards;
  }
  return view;
}

export function viewHash(view) {
  return createHash("sha1").update(JSON.stringify(view)).digest("base64url");
}
