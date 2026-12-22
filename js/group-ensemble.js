"use strict";

/* =========================================
   GROUP SESSIONS WHERE EVERY SEAT DECIDES (group.html)
   Used for exercises like The Surge. Each seat commits its own answers
   at every step and gets its own feedback and scorecard.

   The story, private notes and feedback come from the session server
   (netlify/lib/scenarios/), which sends each screen only what that seat
   may see. This file only draws it. group.js handles rooms, seats,
   polling and the discussion box.
   ========================================= */

const E = { drafts: {}, draftTimer: null };

const eSeats = () => (G.ens ? G.ens.seats : []);
function eSeat(id) { return eSeats().find(s => s.id === id) || null; }
// "LTC Marcus Bell" -> "LTC Bell"
function eShort(id) {
  const s = eSeat(id);
  if (!s) return id === "facilitator" ? "Facilitator" : "Observer";
  const w = s.title.replace(/[“”"].*?[“”"]\s*/g, "").split(/\s+/);
  return w.length > 2 ? `${w[0]} ${w[w.length - 1]}` : s.title;
}
function eHolder(id) {
  const pid = G.snap.seats[id];
  return pid ? G.snap.players.find(p => p.id === pid) || null : null;
}

/* ---------------- pieces ---------------- */

function eProgressHTML(view, state) {
  const total = view.stepList.length;
  const label = state.phase === "lobby" ? "<strong>Waiting to start.</strong> The facilitator opens the first step."
    : state.phase === "done" ? "<strong>Session complete.</strong> The group AAR is below."
    : `<strong>Step ${state.step + 1} of ${total}:</strong> ${gEsc(view.stepList[state.step].title)}`;
  return `<div class="progress-text"><span class="progress-now">${label}</span><span class="progress-left">${gEsc(view.exercise)} · ${gEsc(view.title)}</span></div>
    <div class="progress-track">${view.stepList.map((s, i) => `<span class="progress-seg${state.phase === "done" || (state.phase === "play" && i < state.step) ? " done" : ""}${state.phase === "play" && i === state.step ? " current" : ""}"></span>`).join("")}</div>`;
}

function eInjectHTML(inj, privateTo) {
  if (!inj) return "";
  return `<div class="inject-banner${privateTo ? " e-private-inject" : ""}"><span>${privateTo ? "ONLY YOU SEE THIS · " : ""}INJECT${inj.time ? " · " + gEsc(inj.time) : ""}</span><p>${inj.text}</p></div>`;
}

function eStepHTML(step) {
  return `<p class="section-label">${step.label}</p>
    <h3>${step.title}</h3>
    ${eInjectHTML(step.inject)}
    ${(step.intro || []).map(p => `<p>${p}</p>`).join("")}
    ${step.prompt ? `<div class="g-prompt"><span>FOR THE GROUP</span><p>${step.prompt}</p></div>` : ""}`;
}

function eAnswerHTML(parts) {
  return (parts || []).map(p => `<div class="g-answer-part"><strong>${gEsc(stripTags(p.label))}</strong>
    <p>${"option" in p ? (p.option || "<em>Not chosen</em>") : (p.text ? gEsc(p.text).replace(/\n/g, "<br>") : "<em>Left blank</em>")}</p></div>`).join("");
}

// Who has committed on this step. Never shows the answers themselves.
function eStatusHTML(step) {
  return `<ul class="e-status">${eSeats().map(s => {
    const entry = step.seats[s.id];
    if (!entry) return "";
    const holder = eHolder(s.id);
    const state = entry.committed ? "done" : holder ? "deciding" : "open";
    const text = entry.committed ? `Committed ${gTime(entry.at)}` : holder ? "Deciding" : "Open seat";
    return `<li class="e-chip ${state}"><strong>${gEsc(eShort(s.id))}</strong><span>${text}</span></li>`;
  }).join("")}</ul>`;
}

// Other seats' answers once they may be seen.
function eOthersHTML(step, exceptRole) {
  const shown = eSeats().filter(s => s.id !== exceptRole && step.seats[s.id] && step.seats[s.id].answer);
  if (!shown.length) return "";
  return `<div class="e-others">${shown.map(s => `<div class="e-other"><p class="section-label">${gEsc(s.title.toUpperCase())}</p>${eAnswerHTML(step.seats[s.id].answer)}</div>`).join("")}</div>`;
}

function eSituationHTML(view, open) {
  return `<details class="stage-card g-situation"${open ? " open" : ""}><summary>The situation</summary>
    <p class="section-label">SITUATION</p>
    ${view.situation.map(p => `<p>${p}</p>`).join("")}
    ${(view.context || []).map(block => Player.renderContext(block)).join("")}
  </details>`;
}

function eEarlierHTML(view, current, role, facilitator) {
  const past = view.steps.filter(s => s.index < current);
  if (!past.length) return "";
  return `<details class="stage-card g-earlier"><summary>Earlier steps (${past.length})</summary>
    ${past.map(step => {
      const mine = step.seats[role];
      return `<div class="g-earlier-step"><p class="section-label">${step.label}</p><h4>${step.title}</h4>
        ${mine && mine.answer ? `<div class="g-committed"><span>YOUR ANSWER</span>${eAnswerHTML(mine.answer)}</div>` : ""}
        ${mine && mine.feedback ? `<div class="feedback">${feedbackHTML(mine.feedback)}</div>` : ""}
        ${facilitator ? eSeats().map(s => {
          const e = step.seats[s.id];
          return e && e.answer ? `<div class="e-other"><p class="section-label">${gEsc(s.title.toUpperCase())}</p>${eAnswerHTML(e.answer)}${e.feedback ? `<div class="feedback">${feedbackHTML(e.feedback)}</div>` : ""}</div>` : "";
        }).join("") : eOthersHTML(step, role)}
      </div>`;
    }).join("")}
  </details>`;
}

function eQueueDraft(stepId, values) {
  clearTimeout(E.draftTimer);
  E.draftTimer = setTimeout(() => { gCall("draft", { stepId, values }).catch(() => {}); }, 900);
}

/* ---------------- the player's screen ---------------- */

function eRenderPlayer() {
  const snap = G.snap, view = G.ens, state = snap.state;
  const role = gMyRole();
  const me = gMe();
  const seat = eSeat(role);

  gSet($("gSeatPill"), `You are ${gEsc(seat ? seat.title : "an observer")}${me && me.name ? " · " + gEsc(me.name) : ""}`);
  gSet($("gProgress"), eProgressHTML(view, state));
  gSet($("gRoster"), gRosterHTML());
  eSeatChange(role);

  const step = state.phase === "play" ? view.steps[state.step] : null;
  const mine = step && step.seats[role];
  gSet($("gPrivate"), `
    <p class="section-label">ONLY YOU CAN SEE THIS</p>
    <h3>${gEsc(seat ? seat.title : "Observer")}</h3>
    ${seat ? `<p class="character-role">${gEsc(seat.job)}</p>` : ""}
    ${(view.card || []).map(p => `<p>${p}</p>`).join("")}
    ${mine && mine.note ? `<div class="g-step-note"><span>THIS STEP</span><p>${mine.note}</p></div>` : ""}`);

  gUpdateFeed(state.step);

  const main = $("gMain");
  if (state.phase === "lobby") {
    gSet(main, `
      <section class="stage-card g-wait"><p class="section-label">WAITING TO START</p>
        <h3>You're in. The facilitator will open the first step.</h3>
        <p>In this exercise every seat makes its own decisions and gets its own feedback. Read the situation and your private notes while you wait. Share what your character would share; don't paste your notes word for word.</p></section>
      ${eSituationHTML(view, true)}`);
    return;
  }
  if (state.phase === "done") { eRenderAAR(main, false); return; }

  const committed = Boolean(mine && mine.committed);
  const key = JSON.stringify([step.id, role, committed, step.revealed, mine && mine.at, Boolean(mine && mine.feedback)]);
  if (main._key !== key) {
    main._key = key;
    main._g = null;
    let body;
    if (!mine) {
      body = `<p class="g-hold">You're observing. Watch who says what, and when.</p>`;
    } else if (!committed) {
      const values = E.drafts[step.id] = E.drafts[step.id] || { ...(mine.draft || {}) };
      body = `
        ${eInjectHTML(mine.inject, true)}
        <p class="g-decider-note">Your decision as ${gEsc(eShort(role))}. Nobody sees it until the facilitator shows the feedback.</p>
        <div id="eBox">${gFieldsHTML({ id: step.id, fields: mine.fields }, values, "e")}</div>
        <button type="button" class="primary-button" id="eCommitBtn">${gEsc(mine.submitLabel || "Commit")}</button>
        <p class="form-error hidden" role="alert" id="eCommitError"></p>`;
    } else {
      body = `
        ${eInjectHTML(mine.inject, true)}
        <div class="g-committed"><span>YOUR ANSWER · COMMITTED ${gTime(mine.at)}</span>${eAnswerHTML(mine.answer)}</div>
        ${mine.feedback ? `<div class="feedback">${feedbackHTML(mine.feedback)}</div>`
          : step.final ? `<p class="small-text g-hold">Everyone's AAR answers show at the end.</p>`
          : `<p class="small-text g-hold">The facilitator will show everyone's answers and feedback when the group is ready.</p>`}`;
    }
    main.innerHTML = `
      <section class="stage-card g-step">${eStepHTML(step)}${body}</section>
      <section class="stage-card"><p class="section-label">WHERE EVERYONE IS</p><div id="eStatus"></div><div id="eOthers"></div></section>
      ${eEarlierHTML(view, state.step, role, false)}
      ${eSituationHTML(view, false)}`;

    if (mine && !committed) {
      const values = E.drafts[step.id];
      gWireFields($("eBox"), values, () => eQueueDraft(step.id, values));
      $("eCommitBtn").addEventListener("click", async () => {
        const errorEl = $("eCommitError");
        const problem = gValidate({ fields: mine.fields }, values);
        if (problem) { errorEl.textContent = problem; errorEl.classList.remove("hidden"); return; }
        if (!confirm("Commit your answer? Once it's committed, only the facilitator can reopen it.")) return;
        $("eCommitBtn").disabled = true;
        clearTimeout(E.draftTimer);
        try {
          await gCall("commit", { stepId: step.id, values });
          delete E.drafts[step.id];
          await gRefresh();
          gRender();
        } catch (err) {
          errorEl.textContent = err.message;
          errorEl.classList.remove("hidden");
          $("eCommitBtn").disabled = false;
        }
      });
    }
  }
  gSet($("eStatus"), eStatusHTML(step));
  gSet($("eOthers"), step.revealed ? eOthersHTML(step, role) : "");
}

function eSeatChange(role) {
  const open = eSeats().filter(s => !G.snap.seats[s.id]);
  gSet($("gSeatChange"), `<label class="small-text" for="gSeatSelect">Change seat</label>
    <select id="gSeatSelect"><option value="">Keep my seat</option>
      ${open.map(s => `<option value="${s.id}">${gEsc(s.title)}</option>`).join("")}
      ${role !== "observer" ? `<option value="observer">Observer</option>` : ""}
    </select>`) && $("gSeatSelect").addEventListener("change", async e => {
      if (!e.target.value) return;
      try {
        const r = await gCall("seat", { role: e.target.value });
        gSaveLocal(d => { if (d.seats[G.code]) { d.seats[G.code].role = r.role; d.seats[G.code].title = eSeat(r.role) ? eSeat(r.role).title : "Observer"; } });
        $("gMain")._key = null;
        await gRefresh();
        gRender();
      } catch (err) { gHandleError(err, false); G.snap && gRender(); }
    });
}

/* ---------------- the facilitator's screen ---------------- */

function eRenderFacilitator() {
  const snap = G.snap, view = G.ens, state = snap.state;
  const step = state.phase === "play" ? view.steps[state.step] : null;
  const last = state.step >= view.stepList.length - 1;

  gSet($("gProgress"), eProgressHTML(view, state));
  gSet($("gSeats"), `<ul class="g-roster">${eSeats().map(s => {
      const holder = eHolder(s.id);
      return `<li><span class="g-dot ${holder ? (holder.online ? "on" : "away") : "empty"}"></span>
        <strong>${gEsc(s.title)}</strong> ${holder ? `${holder.name ? `<span>${gEsc(holder.name)}</span>` : ""}${holder.online ? "" : " <em>away</em>"}
        <button type="button" class="link-button g-free" data-free="${s.id}">Free seat</button>` : "<em>open</em>"}</li>`;
    }).join("")}
    <li><span class="g-dot on"></span><strong>Observers</strong> <span>${snap.players.filter(p => p.role === "observer").length}</span></li></ul>
    <p class="small-text">"Free seat" lets someone else take it, for example if a player's computer restarts and they rejoin.</p>`)
    && document.querySelectorAll("[data-free]").forEach(b => b.addEventListener("click", () => {
      if (confirm(`Free the ${eSeat(b.dataset.free).title} seat? Whoever has it becomes an observer.`)) gControl("free", { role: b.dataset.free });
    }));

  gUpdateFeed(state.step);

  // Controls.
  let controls;
  const seated = eSeats().filter(s => snap.seats[s.id]).length;
  if (state.phase === "lobby") {
    controls = `<p><strong>${snap.players.length} joined, ${seated} of ${eSeats().length} seats taken.</strong></p>
      <button type="button" class="primary-button" data-ctl="start">Start: open the first step</button>
      <p class="small-text">Every seat decides in this exercise, so it works best with all four seats filled. An open seat simply has no answers; its notes show on your screen if you want to read them aloud.</p>`;
  } else if (state.phase === "done") {
    controls = `<p><strong>The group AAR is showing on every screen.</strong></p>
      <button type="button" class="secondary-button" data-ctl="reopen">Go back to the last step</button>`;
  } else {
    const entries = eSeats().filter(s => step.seats[s.id] && snap.seats[s.id]);
    const waiting = entries.filter(s => !step.seats[s.id].committed).length;
    const anyCommitted = eSeats().some(s => step.seats[s.id] && step.seats[s.id].committed);
    const nextLabel = last ? "End and show the AAR" : `Open step ${state.step + 2}: ${view.stepList[state.step + 1].title}`;
    controls = `
      <div class="g-ctl-row">
        <button type="button" class="secondary-button" data-ctl="prev" ${state.step === 0 ? "disabled" : ""}>← Back a step</button>
        ${step.final ? "" : `<button type="button" class="secondary-button" data-ctl="reveal" ${!anyCommitted || step.revealed ? "disabled" : ""}>${step.revealed ? "Answers and feedback are showing" : "Show everyone's answers and feedback"}</button>`}
        <button type="button" class="primary-button" data-ctl="next">${gEsc(nextLabel)} →</button>
      </div>
      <p class="small-text">${waiting ? `Waiting on ${waiting} of ${entries.length} seated players.` : entries.length ? "Every seated player has committed." : "No seats are filled."}
        ${step.final ? " Each seat writes its own AAR; everyone sees all of them at the end." : step.revealed ? " Talk through the answers, then open the next step." : " Each player sees only their own feedback; you see all of it below."}</p>`;
  }
  if (gSet($("gControls"), controls)) {
    $("gControls").querySelectorAll("[data-ctl]").forEach(b => b.addEventListener("click", () => {
      const t = b.dataset.ctl;
      if (t === "start") gControl("start");
      else if (t === "reopen") gControl("reopen");
      else if (t === "prev") gControl("goto", { step: state.step - 1 });
      else if (t === "reveal") {
        const waiting = eSeats().filter(s => step.seats[s.id] && snap.seats[s.id] && !step.seats[s.id].committed).length;
        if (waiting && !confirm(`${waiting} seated player${waiting === 1 ? " hasn't" : "s haven't"} committed. Show the answers anyway? They can still commit afterward, but they'll have seen the others.`)) return;
        gControl("reveal", { stepId: step.id });
      }
      else if (t === "next") {
        if (last) { if (confirm("End the session and show the group AAR on every screen?")) gControl("end"); return; }
        const waiting = eSeats().filter(s => step.seats[s.id] && snap.seats[s.id] && !step.seats[s.id].committed).length;
        if (waiting && !confirm(`${waiting} seated player${waiting === 1 ? " hasn't" : "s haven't"} committed. Move on anyway? Their answer for this step will be skipped.`)) return;
        gControl("goto", { step: state.step + 1 });
      }
    }));
  }

  const main = $("gMain");
  if (state.phase === "lobby") {
    gSet(main, `<section class="stage-card"><p class="section-label">BEFORE YOU START</p>
        <h3>Waiting for players</h3>
        <p>Share the code. Each player picks a seat; extra people can join as observers.</p>
        <p><strong>How each step runs:</strong> you open the step, the group talks in the discussion box (or out loud, if you're in one room), and every seated player commits their own answer. Nobody sees the others' answers until you show them. Then you open the next step.</p>
      </section>
      <section class="stage-card"><p class="section-label">THE SEATS' ROLE CARDS</p>
        <p class="small-text">Each player sees only their own.</p>
        <div class="g-notes">${eSeats().map(s => `<div class="g-note${snap.seats[s.id] ? "" : " open-seat"}"><strong>${gEsc(s.title)}${snap.seats[s.id] ? "" : " · open seat"}</strong>${(view.cards[s.id] || []).map(p => `<p>${p}</p>`).join("")}</div>`).join("")}</div>
      </section>
      ${eSituationHTML(view, false)}`);
    return;
  }
  if (state.phase === "done") { eRenderAAR(main, true); return; }

  const seatCards = eSeats().map(s => {
    const e = step.seats[s.id];
    if (!e) return "";
    const holder = eHolder(s.id);
    let answer;
    if (e.committed) {
      answer = `<div class="g-committed"><span>COMMITTED ${gTime(e.at)}</span>${eAnswerHTML(e.answer)}</div>
        ${e.feedback ? `<div class="feedback${step.revealed ? "" : " g-fac-only"}">${step.revealed ? "" : `<p class="g-fac-flag">Only you see this until you show it.</p>`}${feedbackHTML(e.feedback)}</div>` : ""}
        <button type="button" class="link-button" data-unlock="${s.id}">Let ${gEsc(eShort(s.id))} change this answer</button>`;
    } else if (e.draft) {
      answer = `<div class="g-draft"><span>DRAFT ${snap.now - e.draft.at < 8000 ? "· typing…" : "· updated " + gTime(e.draft.at)}</span>${eAnswerHTML(e.draft.values)}</div>`;
    } else {
      answer = `<p class="small-text">${holder ? "Nothing typed yet." : "Open seat: no one will answer for it."}</p>`;
    }
    return `<section class="stage-card e-seat-card${holder ? "" : " open"}">
      <p class="section-label">${gEsc(s.title.toUpperCase())}${holder ? (holder.name ? " · " + gEsc(holder.name) : "") : " · OPEN SEAT"}</p>
      ${e.note ? `<div class="g-step-note"><span>PRIVATE NOTE</span><p>${e.note}</p></div>` : ""}
      ${eInjectHTML(e.inject, true)}
      ${answer}
    </section>`;
  }).join("");

  gSet(main, `
    <section class="stage-card g-step">${eStepHTML(step)}<p class="section-label">WHERE EVERYONE IS</p>${eStatusHTML(step)}</section>
    ${eFactsHTML(step)}
    ${seatCards}
    ${eEarlierHTML(view, state.step, "", true)}
    ${eSituationHTML(view, false)}`) && main.querySelectorAll("[data-unlock]").forEach(b => b.addEventListener("click", () => {
      if (confirm(`Reopen ${eShort(b.dataset.unlock)}'s answer so they can change it?`)) gControl("unlock", { stepId: step.id, role: b.dataset.unlock });
    }));
}

/* ---------------- what came out in discussion ---------------- */

function eFactStatus(fact) {
  const step = G.ens.steps.find(s => s.id === fact.step);
  if (!step) return null;
  const entry = step.seats[fact.seat] || {};
  const posts = (G.snap.posts || []).filter(p => p.step === step.index && has(p.text, fact.words));
  const before = posts.filter(p => !entry.committed || p.at <= entry.at);
  return { surfaced: before.length > 0, fromHolder: before.some(p => p.role === fact.seat), seated: Boolean(G.snap.seats[fact.seat]), afterOnly: !before.length && posts.length > 0 };
}

function eFactsHTML(step) {
  const facts = (G.ens.facts || []).filter(f => f.step === step.id);
  if (!facts.length) return "";
  return `<section class="stage-card"><p class="section-label">WHAT ONLY ONE SEAT KNOWS ON THIS STEP</p>
    <ul class="checklist">${facts.map(f => {
      const s = eFactStatus(f);
      return `<li class="${s.surfaced ? "yes" : "no"}"><strong>${s.surfaced ? "Came out" : "Not yet"}</strong> ${gEsc(f.label)}${s.seated ? "" : " <em>(open seat: read it aloud if you want it in play)</em>"}</li>`;
    }).join("")}</ul>
    <p class="small-text">Checked by keywords in the discussion box, so a point made out loud won't show here.</p></section>`;
}

/* ---------------- the group AAR ---------------- */

function eRenderAAR(main, facilitator) {
  const view = G.ens, snap = G.snap;
  const key = JSON.stringify([G.ensHash, (snap.posts || []).length, facilitator]);
  if (main._aar === key) return;
  main._aar = key;
  main._g = null; main._key = null;
  const role = facilitator ? "" : gMyRole();
  const finalStep = view.steps.find(s => s.final);
  const decisionSteps = view.steps.filter(s => !s.final);

  const cards = Object.entries(view.scorecards || {}).map(([seatId, list]) => {
    const answered = view.steps.some(s => s.seats[seatId] && s.seats[seatId].committed);
    return `<div class="e-scorecard"><p class="section-label">${gEsc(eSeat(seatId).title.toUpperCase())}${facilitator ? "" : " · YOUR SCORECARD"}</p>
      ${answered ? `<ul class="checklist">${list.map(([item, seen]) => `<li class="${seen ? "yes" : "no"}"><strong>${seen ? "Seen" : "Not detected"}</strong> ${gEsc(item)}</li>`).join("")}</ul>`
        : `<p class="small-text">This seat was open, so there's nothing to score.</p>`}
    </div>`;
  }).join("");

  const aars = finalStep ? eSeats().map(s => {
    const e = finalStep.seats[s.id];
    return e && e.answer ? `<div class="e-other"><p class="section-label">${gEsc(s.title.toUpperCase())}</p>${eAnswerHTML(e.answer)}</div>` : "";
  }).join("") : "";

  const rows = decisionSteps.map(step => {
    const posts = (snap.posts || []).filter(p => p.step === step.index);
    return `<tr><td>${gEsc(stripTags(step.title))}</td>${eSeats().map(s => `<td>${posts.filter(p => p.role === s.id).length || "–"}</td>`).join("")}</tr>`;
  }).join("");
  const facts = (view.facts || []).map(f => {
    const st = eFactStatus(f);
    if (!st) return "";
    const label = st.surfaced ? (st.fromHolder ? "Came out before that seat committed" : "Came out, but not from the seat that knew it") : st.afterOnly ? "Came out after that seat committed" : "Didn't come out in the discussion box";
    return `<li class="${st.surfaced ? "yes" : "no"}"><strong>${gEsc(label)}</strong> ${gEsc(f.label)}</li>`;
  }).join("");

  const byStep = decisionSteps.map(step => `<div class="g-earlier-step"><p class="section-label">${step.label}</p><h4>${step.title}</h4>
    ${eSeats().map(s => {
      const e = step.seats[s.id];
      if (!e) return "";
      return `<div class="e-other"><p class="section-label">${gEsc(s.title.toUpperCase())}</p>
        ${e.answer ? eAnswerHTML(e.answer) : `<p class="small-text">No answer committed.</p>`}
        ${e.feedback && (facilitator || s.id === role) ? `<div class="feedback">${feedbackHTML(e.feedback)}</div>` : ""}</div>`;
    }).join("")}</div>`).join("");

  const knew = eSeats().map(s => `<div class="g-earlier-step"><h4>${gEsc(s.title)}</h4>${((view.allCards || {})[s.id] || []).map(p => `<p>${p}</p>`).join("")}
    ${decisionSteps.map(step => {
      const e = step.seats[s.id] || {};
      const bits = [e.inject ? e.inject.text : "", e.note || ""].filter(Boolean).join(" ");
      return bits ? `<p><strong>${gEsc(stripTags(step.title))}:</strong> ${bits}</p>` : "";
    }).join("")}</div>`).join("");

  main.innerHTML = `
    <section class="stage-card summary-card">
      <p class="section-label">GROUP AAR · ${gEsc(view.exercise.toUpperCase())} · ${gEsc(view.title.toUpperCase())}</p>
      <h3>${gEsc(view.summaryTitle || "How the group did")}</h3>
      ${view.groupSummary || ""}
    </section>
    <section class="stage-card">
      <p class="section-label">${facilitator ? "EVERY SEAT'S SCORECARD" : "WHAT AN OBSERVER WOULD LOOK FOR"}</p>
      <p class="small-text">${facilitator ? "Each player sees only their own." : "Only you and the facilitator see this."} Checked by keywords and choices, so treat each line as a question for the debrief, not a grade.</p>
      <div class="e-scorecards">${cards}</div>
    </section>
    ${aars ? `<section class="stage-card"><p class="section-label">EACH SEAT'S AAR</p><div class="e-others">${aars}</div></section>` : ""}
    <section class="stage-card g-aar-group">
      <p class="section-label">HOW THE GROUP TALKED</p>
      <p>Messages in the discussion box at each step, by seat.</p>
      <div class="table-wrap"><table class="ref-table">
        <thead><tr><th>Step</th>${eSeats().map(s => `<th>${gEsc(eShort(s.id))}</th>`).join("")}</tr></thead>
        <tbody>${rows}</tbody></table></div>
      <p class="section-label">WHAT ONLY ONE SEAT KNEW</p>
      <ul class="checklist">${facts}</ul>
      <p class="small-text">Checked by keywords in typed messages. If your group talked out loud, use these as questions: did this come out, and when?</p>
      <div class="feedback-principle"><strong>For the debrief</strong>${(view.debrief || []).map(q => `<p>${q}</p>`).join("")}</div>
    </section>
    <details class="stage-card g-earlier"><summary>Every decision, step by step</summary>${byStep}</details>
    <details class="stage-card g-earlier"><summary>What each seat knew (all private notes)</summary>${knew}</details>
    ${typeof labReadingsHTML === "function" ? labReadingsHTML("group:" + (snap.scenario || ""), { className: "stage-card" }) : ""}`;
}
